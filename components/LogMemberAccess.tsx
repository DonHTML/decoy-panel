"use client";

import { useEffect } from "react";

interface LogMemberAccessProps {
  memberId: string;
}

/**
 * Invisible client component that logs when someone views a member detail page.
 * Fires once on mount — sends memberId + timestamp to /api/log-access.
 * IP is captured server-side from request headers.
 */
export function LogMemberAccess({ memberId }: LogMemberAccessProps) {
  useEffect(() => {
    // Fire-and-forget: we don't block the UI if logging fails
    fetch("/api/log-access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        memberId,
        timestamp: new Date().toISOString(),
      }),
    }).catch(() => {
      // Silently ignore — the decoy page should still render normally
    });
  }, [memberId]);

  return null;
}
