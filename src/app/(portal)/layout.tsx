import { Suspense } from "react";
import { PortalCursor } from "@/components/PortalCursor";
import { PortalSidebar } from "@/features/portal/components/PortalSidebar";
import { ProgressProvider } from "@/features/portal/components/ProgressProvider";

/** Portal surface: sidebar navigation only, no landing-page top header. */
export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProgressProvider>
      <PortalCursor />
      <Suspense fallback={<div className="hidden lg:block lg:w-[280px]" />}>
        <PortalSidebar />
      </Suspense>
      <div className="min-h-[100svh] bg-cream-1 pt-20 lg:pl-[292px] lg:pt-0">
        {children}
      </div>
    </ProgressProvider>
  );
}
