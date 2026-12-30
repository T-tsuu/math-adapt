import { ViewTransition } from "react";

const DIRECTIONAL = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
} as const;

/** Directional page transition driven by React ViewTransition (Next.js 16). */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={DIRECTIONAL}
      exit={DIRECTIONAL}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
