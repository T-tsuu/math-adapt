import type { Metadata } from "next";
import { ExerciseCatalog } from "@/features/portal/components/ExerciseCatalog";

export const metadata: Metadata = {
  title: "Exercices — MathAdapt",
};

export default function ExercisesPage() {
  return <ExerciseCatalog />;
}
