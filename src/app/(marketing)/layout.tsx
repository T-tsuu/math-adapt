import { SiteHeader } from "@/components/SiteHeader";

/** Marketing surface: uses the floating top navigation bar. */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}
