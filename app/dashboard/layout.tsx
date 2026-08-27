import { DashboardHeader } from "@/components/DashboardHeader";

/**
 * Shared layout for all dashboard pages.
 * Keeps the Noir Velvet header/navigation consistent.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-full flex-1 bg-zinc-950">
      <DashboardHeader />
      {children}
    </div>
  );
}
