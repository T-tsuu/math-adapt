import { Suspense } from "react";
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

async function ExerciseContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const exercise = EXERCISE_BY_ID[id];
  if (!exercise) notFound();

  return (
    <PortalPage>
      <ExerciseWorkspace exercise={exercise} />
    </PortalPage>
  );
}

export default function ExercisePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <PortalPage>
          <div className="h-64 animate-pulse rounded-[26px] bg-cream-0/70" />
        </PortalPage>
      }
    >
      <ExerciseContent params={params} />
    </Suspense>
  );
}
