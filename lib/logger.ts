import { appendFile, mkdir } from "fs/promises";
import path from "path";
import type { LogEvent, LogEventInput } from "@/lib/types";

/** Unified honeypot log file — one JSON object per line (JSONL format). */
const LOG_DIR = path.join(process.cwd(), "logs");
const LOG_FILE = path.join(LOG_DIR, "events.json");

/**
 * Turns event-specific details into a short, human-readable string for alerts.
 */
function formatDetailsForAlert(
  type: LogEventInput["type"],
  details: Record<string, string>,
): string {
  if (type === "login_attempt") {
    return `username="${details.username ?? ""}", password="${details.password ?? ""}"`;
  }

  if (type === "member_access") {
    return `memberId="${details.memberId ?? "unknown"}"`;
  }

  // Fallback for any future event types
  return Object.entries(details)
    .map(([key, value]) => `${key}="${value}"`)
    .join(", ");
}

/**
 * Sends a real-time alert to Discord via webhook.
 * Failures are logged to the console only — never thrown.
 */
async function sendDiscordAlert(event: LogEvent): Promise<void> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  // Skip silently when no webhook is configured (e.g. local dev without .env.local)
  if (!webhookUrl) {
    return;
  }

  const detailsText = formatDetailsForAlert(event.type, event.details);
  const content = `⚠️ Decoy Alert: ${event.type} detected from IP ${event.ip} at ${event.timestamp}. Details: ${detailsText}`;

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    if (!response.ok) {
      console.error(
        `[logger] Discord webhook failed with status ${response.status}`,
      );
    }
  } catch (error) {
    // Webhook errors must not break honeypot logging or the main app
    console.error("[logger] Discord webhook request failed:", error);
  }
}

/**
 * Appends a single event to logs/events.json.
 *
 * All honeypot activity (login attempts, member views, etc.) goes through
 * this function so logging stays in one place.
 *
 * Also sends a Discord alert when DISCORD_WEBHOOK_URL is set (non-blocking
 * for the caller — webhook failures do not affect the return value).
 *
 * @returns true if the file write succeeded, false if it failed (app keeps running)
 */
export async function logEvent({
  type,
  details,
  ip,
  timestamp,
}: LogEventInput): Promise<boolean> {
  const event: LogEvent = {
    type,
    details,
    ip,
    timestamp,
  };

  try {
    // Create logs/ if missing; appendFile creates events.json on first write
    await mkdir(LOG_DIR, { recursive: true });
    await appendFile(LOG_FILE, `${JSON.stringify(event)}\n`, "utf-8");

    // Fire Discord alert after a successful file write; failures stay in sendDiscordAlert
    await sendDiscordAlert(event);

    return true;
  } catch (error) {
    // Log to console but don't crash — caller decides how to respond to the client
    console.error("[logger] Failed to write event:", error);
    return false;
  }
}
