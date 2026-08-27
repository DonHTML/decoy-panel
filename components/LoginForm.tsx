"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Decoy login form — never validates credentials.
 *
 * Flow:
 * 1. User clicks Login
 * 2. We send username, password, and timestamp to /api/log-attempt
 * 3. The API captures their IP from request headers (server-side)
 * 4. We always redirect to /dashboard so it looks like a real login
 */
export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Stop the browser from doing a normal page reload
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // POST the captured credentials to our honeypot logging API.
      // No validation happens here — every attempt is logged and accepted.
      const response = await fetch("/api/log-attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Log request failed");
      }

      // Redirect no matter what was typed — intentional decoy behavior
      router.push("/dashboard");
    } catch {
      // Show a generic error without revealing this is a honeypot
      setError("Unable to sign in. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      <div>
        <label
          htmlFor="username"
          className="mb-1.5 block text-sm font-medium text-zinc-300"
        >
          Username
        </label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          required
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900/80 px-4 py-2.5 text-white placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
          placeholder="staff.username"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block text-sm font-medium text-zinc-300"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900/80 px-4 py-2.5 text-white placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
          placeholder="••••••••"
        />
      </div>

      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing in…" : "Login"}
      </button>
    </form>
  );
}
