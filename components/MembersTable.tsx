"use client";

import { useRouter } from "next/navigation";
import type { MemberRecord } from "@/lib/types";

interface MembersTableProps {
  members: MemberRecord[];
}

/** Returns Tailwind classes for each membership tier badge. */
function tierBadgeClass(tier: MemberRecord["tier"]): string {
  switch (tier) {
    case "VIP":
      return "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30";
    case "Gold":
      return "bg-yellow-500/15 text-yellow-200 ring-1 ring-yellow-500/30";
    case "Regular":
      return "bg-zinc-700/50 text-zinc-300 ring-1 ring-zinc-600/50";
  }
}

/**
 * Full member directory table on /dashboard/members.
 * Each row is clickable and navigates to the detail page, which triggers access logging.
 */
export function MembersTable({ members }: MembersTableProps) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 shadow-xl shadow-black/20">
      <div className="border-b border-zinc-800 px-6 py-4">
        <h2 className="text-lg font-semibold text-white">Member Directory</h2>
        <p className="mt-1 text-sm text-zinc-500">
          {members.length} records · Click a row to view full profile
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950/50 text-xs uppercase tracking-wider text-zinc-500">
              <th className="px-6 py-3 font-medium">Full Name</th>
              <th className="px-6 py-3 font-medium">Membership Tier</th>
              <th className="px-6 py-3 font-medium">Phone Number</th>
              <th className="px-6 py-3 font-medium">Email</th>
              <th className="px-6 py-3 font-medium">Payment Method</th>
              <th className="px-6 py-3 font-medium">Last Visit Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {members.map((member) => (
              <tr
                key={member.id}
                onClick={() => router.push(`/dashboard/members/${member.id}`)}
                className="cursor-pointer transition-colors hover:bg-zinc-800/40"
              >
                <td className="px-6 py-4 font-medium text-zinc-100">
                  {member.name}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${tierBadgeClass(member.tier)}`}
                  >
                    {member.tier}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400">{member.phone}</td>
                <td className="px-6 py-4 text-zinc-400">{member.email}</td>
                <td className="px-6 py-4 font-mono text-zinc-400">
                  {member.paymentMethod}
                </td>
                <td className="px-6 py-4 text-zinc-400">{member.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
