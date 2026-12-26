import { Suspense } from "react";
import {
  DossierGrid,
  ProjectFilter,
} from "@/components/dossier/project-filter";
import { SiteSearch } from "@/components/search/site-search";
import { getDossiers, toSummary } from "@/lib/content/dossiers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Project dossiers: the problem, method, evaluation and failure log behind each ML, AI and web project.",
  path: "/projects",
});

export default function ProjectsPage() {
  const dossiers = getDossiers().map(toSummary);

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight">
        Work
      </h1>
      <SiteSearch />
      {dossiers.length === 0 ? (
        <p className="text-muted">Project dossiers are being prepared.</p>
      ) : (
        // The filter reads the query in the browser; until then (and without
        // JavaScript) the full list renders from the static HTML.
        <Suspense fallback={<DossierGrid dossiers={dossiers} />}>
          <ProjectFilter dossiers={dossiers} />
        </Suspense>
      )}
    </div>
  );
}
