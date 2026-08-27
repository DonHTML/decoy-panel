import Link from "next/link";
import type { MemberRecord } from "@/lib/types";

interface MemberDetailViewProps {
  member: MemberRecord;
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
 * Fake member profile detail view — displays bait "sensitive" information.
 * Shown on /dashboard/members/[id] after access is logged.
 */
export function MemberDetailView({ member }: MemberDetailViewProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 shadow-xl shadow-black/20">
      <div className="border-b border-zinc-800 px-6 py-5">
        <Link
          href="/dashboard/members"
          className="text-sm text-violet-400 transition-colors hover:text-violet-300"
        >
          ← Back to Members
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold text-white">{member.name}</h1>
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${tierBadgeClass(member.tier)}`}
          >
            {member.tier}
          </span>
        </div>
        <p className="mt-1 text-sm text-zinc-500">Member ID: {member.id}</p>
      </div>

      <div className="grid gap-6 px-6 py-6 md:grid-cols-2">
        {/* Standard contact info */}
        <section>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Contact Information
          </h2>
          <dl className="space-y-3 text-sm">
            <DetailRow label="Phone" value={member.phone} />
            <DetailRow label="Email" value={member.email} />
            <DetailRow label="Last Visit" value={member.lastVisit} />
          </dl>
        </section>

        {/* Fake billing info — bait for attackers */}
        <section>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Billing &amp; Payment
          </h2>
          <dl className="space-y-3 text-sm">
            <DetailRow label="Payment Method" value={member.paymentMethod} mono />
          </dl>
        </section>

        {/* Fake sensitive PII — intentionally tempting for honeypot */}
        <section className="md:col-span-2">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-red-400/80">
            Confidential — Staff Only
          </h2>
          <dl className="space-y-3 text-sm">
            <DetailRow label="Government ID" value={member.idNumber} mono />
            <DetailRow label="Home Address" value={member.homeAddress} />
            <DetailRow label="Internal Notes" value={member.notes} />
          </dl>
        </section>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
      <dt className="w-36 shrink-0 text-zinc-500">{label}</dt>
      <dd className={`text-zinc-200 ${mono ? "font-mono" : ""}`}>{value}</dd>
    </div>
  );
}
