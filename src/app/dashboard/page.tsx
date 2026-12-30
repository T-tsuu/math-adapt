import type { Metadata } from "next";
import { PortalShell } from "@/features/portal/components/PortalShell";

export const metadata: Metadata = {
  title: "Portail — MathAdapt",
  description: "Espace d'apprentissage MathAdapt (prototype).",
};

export default function DashboardPage() {
  return <PortalShell />;
}
