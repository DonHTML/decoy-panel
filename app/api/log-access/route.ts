import { getClientIp } from "@/lib/get-client-ip";
import { logEvent } from "@/lib/logger";

/** Fields sent when someone opens a member detail page */
interface LogAccessBody {
  memberId?: string;
  timestamp?: string;
}

/**
 * POST /api/log-access
 *
 * Honeypot endpoint — records member profile views via the unified logger.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LogAccessBody;
    const ip = getClientIp(request);
    const timestamp = body.timestamp ?? new Date().toISOString();

    const success = await logEvent({
      type: "member_access",
      details: {
        memberId: body.memberId ?? "unknown",
      },
      ip,
      timestamp,
    });

    if (!success) {
      return Response.json(
        { success: false, error: "Failed to log access" },
        { status: 500 },
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("[log-access] Failed to process request:", error);
    return Response.json(
      { success: false, error: "Failed to log access" },
      { status: 500 },
    );
  }
}
