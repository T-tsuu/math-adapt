import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";

/** Minimal portal shell used to verify directional page transitions. */
export function PortalShell() {
  return (
    <PageTransition>
      <main className="grain relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-cream-1 px-5 pt-28 pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,161,90,0.2),transparent_50%)]"
        />
        <div className="glass floating-shadow relative w-full max-w-xl rounded-[32px] p-10 text-center sm:p-14">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/12 text-terracotta">
            <Sparkles className="h-5 w-5" />
          </span>
          <p className="mt-6 font-mono text-[10px] tracking-[0.22em] text-terracotta">
            PORTAL · ANALYSE 1
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.02] text-ink">
            Votre espace <span className="italic text-terracotta">d’apprentissage</span>
          </h1>
          <p className="mt-5 text-[14px] leading-relaxed text-ink-soft">
            Les exercices interactifs et le tuteur IA arrivent ici.
          </p>
          <Link
            href="/"
            transitionTypes={["nav-back"]}
            data-cursor="Retour"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[12px] font-semibold text-cream-0 hover:bg-terracotta-deep"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour à l’accueil
          </Link>
        </div>
      </main>
    </PageTransition>
  );
}
