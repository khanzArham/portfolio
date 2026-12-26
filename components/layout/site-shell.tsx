import type { ReactNode } from "react";
import { CircuitBackground } from "@/components/layout/circuit-background";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getDossiers } from "@/lib/content/dossiers";

/** Skip link, header, main landmark and footer around every site page. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-medium focus:text-on-accent"
      >
        Skip to content
      </a>
      <Header
        dossiers={getDossiers().map(({ slug, caseNumber, title, tags }) => ({
          slug,
          caseNumber,
          title,
          tags,
        }))}
      />
      {/* tabIndex lets the skip link move focus here in every browser. */}
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 outline-none"
      >
        {children}
      </main>
      <Footer />
      <CircuitBackground />
    </>
  );
}
