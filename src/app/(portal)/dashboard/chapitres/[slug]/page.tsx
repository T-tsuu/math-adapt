import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterView } from "@/features/portal/components/ChapterView";
import { PortalPage } from "@/features/portal/components/PortalPage";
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

async function ChapterContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = CHAPTER_BY_SLUG[slug as ChapterSlug];
  if (!chapter) notFound();

  return <ChapterView chapter={chapter} />;
}

export default function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <PortalPage>
          <div className="h-48 animate-pulse rounded-[26px] bg-cream-0/70" />
        </PortalPage>
      }
    >
      <ChapterContent params={params} />
    </Suspense>
  );
}
