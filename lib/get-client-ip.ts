/**
 * Reads the visitor's IP address from common proxy/load-balancer headers.
 * Called on the server inside the API route — the browser cannot reliably
 * provide its own public IP.
 */
export function getClientIp(request: Request): string {
  // x-forwarded-for may contain multiple IPs; the first one is the client
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }

  // Some proxies use x-real-ip instead
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }

  return "unknown";
}
