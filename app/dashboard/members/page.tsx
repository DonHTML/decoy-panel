import { MembersTable } from "@/components/MembersTable";
import { MEMBER_RECORDS } from "@/lib/members-data";

/**
 * Fake member directory — full table with clickable rows.
 * All data is static; no database or real API behind this page.
 */
export default function MembersPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">Members</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Full member directory — select a record to view confidential profile
          details.
        </p>
      </div>

      <MembersTable members={MEMBER_RECORDS} />
    </main>
  );
}
