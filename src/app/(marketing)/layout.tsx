import { CustomCursor } from "@/components/CustomCursor";
import { SiteHeader } from "@/components/SiteHeader";

/** Marketing surface: floating top navigation bar and custom cursor. */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CustomCursor />
      <SiteHeader />
      {children}
    </>
  );
}
