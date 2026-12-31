import { PageTransition } from "@/components/PageTransition";
import { cn } from "@/utils/cn";

export function PortalPage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <PageTransition>
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 lg:py-10 max-sm:px-4 max-sm:pb-6 max-sm:pt-20",
          className,
        )}
      >
        {children}
      </div>
    </PageTransition>
  );
}
