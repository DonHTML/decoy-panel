import { notFound } from "next/navigation";
import { LogMemberAccess } from "@/components/LogMemberAccess";
import { MemberDetailView } from "@/components/MemberDetailView";
import { getMemberById } from "@/lib/members-data";

interface MemberDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Fake member profile detail page at /dashboard/members/[id].
 * Logs every view to /api/log-access (honeypot bait tracking).
 */
export default async function MemberDetailPage({ params }: MemberDetailPageProps) {
  const { id } = await params;
  const member = getMemberById(id);

  if (!member) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-8">
      {/* Client component logs this page view on mount */}
      <LogMemberAccess memberId={member.id} />

      <MemberDetailView member={member} />
    </main>
  );
}
