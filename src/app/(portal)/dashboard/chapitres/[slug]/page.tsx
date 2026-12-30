import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterView } from "@/features/portal/components/ChapterView";
import { CHAPTER_BY_SLUG, CHAPTERS } from "@/features/portal/constants/exercises";
import type { ChapterSlug } from "@/features/portal/types/exercise";

export function generateStaticParams() {
  return CHAPTERS.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chapter = CHAPTER_BY_SLUG[slug as ChapterSlug];
  return { title: chapter ? `${chapter.name.fr} — MathAdapt` : "Chapitre — MathAdapt" };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = CHAPTER_BY_SLUG[slug as ChapterSlug];
  if (!chapter) notFound();

  return <ChapterView chapter={chapter} />;
}
