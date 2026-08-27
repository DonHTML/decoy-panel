import { LoginForm } from "@/components/LoginForm";
import { VenueLogo } from "@/components/VenueLogo";

/**
 * Decoy login page — styled like a real venue admin portal.
 * Submissions are logged, never validated.
 */
export default function LoginPage() {
  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-violet-950 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <VenueLogo />
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-8 shadow-2xl shadow-black/40 backdrop-blur">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white">Staff Sign In</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Authorized personnel only. All access is monitored.
            </p>
          </div>

          <LoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-zinc-600">
          © 2026 Noir Velvet Entertainment Group · Internal Use Only
        </p>
      </div>
    </div>
  );
}
