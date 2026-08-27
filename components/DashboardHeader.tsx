import Link from "next/link";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/members", label: "Members" },
];

/**
 * Top navigation bar for the fake admin dashboard.
 * Shared across all /dashboard/* pages via the dashboard layout.
 */
export function DashboardHeader() {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/30 bg-violet-950/50"
              aria-hidden="true"
            >
              <span className="text-sm font-bold text-violet-300">NV</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Noir Velvet</p>
              <p className="text-xs text-zinc-500">Member Management</p>
            </div>
          </div>

          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-zinc-800/60 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4 text-sm text-zinc-400">
          <span>
            Signed in as{" "}
            <span className="text-zinc-200">staff.admin</span>
          </span>
          <span
            className="hidden h-4 w-px bg-zinc-700 sm:inline"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">Session active</span>
        </div>
      </div>
    </header>
  );
}
