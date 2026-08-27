import type { Member } from "@/lib/types";

interface MemberTableProps {
  members: Member[];
}

/**
 * Fake member directory table — purely cosmetic decoy data.
 */
export function MemberTable({ members }: MemberTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 shadow-xl shadow-black/20">
      <div className="border-b border-zinc-800 px-6 py-4">
        <h2 className="text-lg font-semibold text-white">Active Members</h2>
        <p className="mt-1 text-sm text-zinc-500">
          {members.length} records · Last synced just now
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950/50 text-xs uppercase tracking-wider text-zinc-500">
              <th className="px-6 py-3 font-medium">Name</th>
              <th className="px-6 py-3 font-medium">Membership Tier</th>
              <th className="px-6 py-3 font-medium">Phone</th>
              <th className="px-6 py-3 font-medium">Last Visit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {members.map((member) => (
              <tr
                key={member.id}
                className="transition-colors hover:bg-zinc-800/40"
              >
                <td className="px-6 py-4 font-medium text-zinc-100">
                  {member.name}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      member.tier === "VIP"
                        ? "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30"
                        : member.tier === "Gold"
                          ? "bg-yellow-500/15 text-yellow-200 ring-1 ring-yellow-500/30"
                          : "bg-zinc-700/50 text-zinc-300 ring-1 ring-zinc-600/50"
                    }`}
                  >
                    {member.tier}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400">{member.phone}</td>
                <td className="px-6 py-4 text-zinc-400">{member.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
