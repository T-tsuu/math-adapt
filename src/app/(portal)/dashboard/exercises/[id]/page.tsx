import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExerciseWorkspace } from "@/features/portal/components/ExerciseWorkspace";
import { PortalPage } from "@/features/portal/components/PortalPage";
import { EXERCISES, EXERCISE_BY_ID } from "@/features/portal/constants/exercises";

export function generateStaticParams() {
  return EXERCISES.map((exercise) => ({ id: exercise.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const exercise = EXERCISE_BY_ID[id];
  return { title: exercise ? `${exercise.topic.fr} — MathAdapt` : "Exercice — MathAdapt" };
}

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exercise = EXERCISE_BY_ID[id];
  if (!exercise) notFound();

  return (
    <PortalPage>
      <ExerciseWorkspace exercise={exercise} />
    </PortalPage>
  );
}
