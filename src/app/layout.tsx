import type { Metadata } from "next";
import {
  Instrument_Serif,
  Manrope,
  JetBrains_Mono,
} from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MathAdapt — Les maths, enfin comprises",
  description:
    "Tuteur intelligent en Analyse 1 pour les étudiants de première année : analyse des erreurs, indices progressifs et explications personnalisées.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${instrument.variable} ${manrope.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        {/* Vendored local KaTeX stylesheet (avoids Turbopack CSS loader conflicts). */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/katex/katex.min.css" />
      </head>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <Preloader />
          <CustomCursor />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
