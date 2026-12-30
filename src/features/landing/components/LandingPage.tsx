import { PageTransition } from "@/components/PageTransition";
import { ChaptersSection } from "./ChaptersSection";
import { FinalCtaSection } from "./FinalCtaSection";
import { HeroSection } from "./HeroSection";
import { LoopSection } from "./LoopSection";
import { ScrollProgressRail } from "./ScrollProgressRail";
import { ShowcaseSection } from "./ShowcaseSection";

export function LandingPage() {
  return (
    <>
      <ScrollProgressRail />
      <PageTransition>
        <main id="top">
          <HeroSection />
          <LoopSection />
          <ShowcaseSection />
          <ChaptersSection />
          <FinalCtaSection />
        </main>
      </PageTransition>
    </>
  );
}
