import type { Metadata } from "next";
import { DashboardOverview } from "@/features/portal/components/DashboardOverview";

export const metadata: Metadata = {
  title: "Tableau de bord — MathAdapt",
};

export default function DashboardPage() {
  return <DashboardOverview />;
}
