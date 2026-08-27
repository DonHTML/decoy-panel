import { getClientIp } from "@/lib/get-client-ip";
import { logEvent } from "@/lib/logger";

/** Fields sent from the login form in the POST body */
interface LogAttemptBody {
  username?: string;
  password?: string;
  timestamp?: string;
}

/**
 * POST /api/log-attempt
 *
 * Honeypot endpoint — records login attempts via the unified logger.
 * Does NOT authenticate anyone; it only saves what was submitted.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LogAttemptBody;
    const ip = getClientIp(request);
    const timestamp = body.timestamp ?? new Date().toISOString();

    const success = await logEvent({
      type: "login_attempt",
      details: {
        username: body.username ?? "",
        password: body.password ?? "",
      },
      ip,
      timestamp,
    });

    if (!success) {
      return Response.json(
        { success: false, error: "Failed to log attempt" },
        { status: 500 },
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("[log-attempt] Failed to process request:", error);
    return Response.json(
      { success: false, error: "Failed to log attempt" },
      { status: 500 },
    );
  }
}
