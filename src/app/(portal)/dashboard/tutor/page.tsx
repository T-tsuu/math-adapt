import type { Metadata } from "next";
import { TutorStandalone } from "@/features/portal/components/TutorStandalone";

export const metadata: Metadata = {
  title: "Tuteur IA — MathAdapt",
};

export default function TutorPage() {
  return <TutorStandalone />;
}
