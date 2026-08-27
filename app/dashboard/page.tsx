import Link from "next/link";
import { MemberTable } from "@/components/MemberTable";
import { SAMPLE_MEMBERS } from "@/lib/sample-members";

/**
 * Fake admin dashboard shown after any "successful" login.
 * Contains no real data or backend connections.
 */
export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Overview of member activity and venue access records.
        </p>
      </div>

      {/* Summary cards — decorative only */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Members", value: "10" },
          { label: "VIP This Week", value: "4" },
          { label: "Check-ins Today", value: "12" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-5 py-4"
          >
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              {stat.label}
            </p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Recent Members</h2>
        <Link
          href="/dashboard/members"
          className="text-sm text-violet-400 transition-colors hover:text-violet-300"
        >
          View all members →
        </Link>
      </div>

      <MemberTable members={SAMPLE_MEMBERS} />
    </main>
  );
}
