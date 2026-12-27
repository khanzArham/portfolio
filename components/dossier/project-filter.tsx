"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DossierCard } from "@/components/dossier/dossier-card";
import type { DossierSummary } from "@/lib/content/dossiers";
import { AI_TAGS, TAGS } from "@/lib/content/tags";

export function DossierGrid({ dossiers }: { dossiers: DossierSummary[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {dossiers.map((dossier) => (
        <li key={dossier.slug}>
          <DossierCard dossier={dossier} />
        </li>
      ))}
    </ul>
  );
}

const categories = [
  {
    id: "web",
    label: "Web",
    matches: (dossier: DossierSummary) =>
      dossier.tags.includes("Web") || dossier.stack.includes("Streamlit"),
  },
  {
    id: "backend",
    label: "Backend",
    matches: (dossier: DossierSummary) =>
      dossier.tags.includes("Backend") ||
      dossier.stack.some((item) =>
        ["FastAPI", "Firebase", "MySQL"].includes(item),
      ),
  },
  {
    id: "ai-data",
    label: "AI & Data",
    matches: (dossier: DossierSummary) =>
      dossier.tags.some((tag) => AI_TAGS.includes(tag)) ||
      dossier.stack.includes("SQL"),
  },
] as const;

/** Category selections are shareable; older ?tag= links still filter by tag. */
export function ProjectFilter({ dossiers }: { dossiers: DossierSummary[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const category = categories.find(({ id }) => id === params.get("category"));
  const tag = category
    ? undefined
    : TAGS.find((value) => value === params.get("tag"));
  const active =
    category?.id ??
    (tag === "Web"
      ? "web"
      : tag === "Backend"
        ? "backend"
        : tag && AI_TAGS.includes(tag)
          ? "ai-data"
          : undefined);
  const visible = category
    ? dossiers.filter(category.matches)
    : tag
      ? dossiers.filter((dossier) => dossier.tags.includes(tag))
      : dossiers;

  function select(id?: (typeof categories)[number]["id"]) {
    const query = new URLSearchParams(params.toString());
    query.delete("tag");
    if (id) query.set("category", id);
    else query.delete("category");
    router.replace(query.size ? `${pathname}?${query.toString()}` : pathname, {
      scroll: false,
    });
  }

  const buttonClass = (pressed: boolean) =>
    `min-h-11 rounded-md border px-3 text-sm font-medium transition-colors duration-fast ease-standard ${pressed ? "border-accent bg-accent text-on-accent" : "border-line-strong text-ink hover:bg-surface"}`;

  return (
    <div className="flex flex-col gap-6">
      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={!category && !tag}
          onClick={() => select()}
          className={buttonClass(!category && !tag)}
        >
          All
        </button>
        {categories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => select(id)}
            className={buttonClass(active === id)}
          >
            {label}
          </button>
        ))}
      </div>

      <p role="status" className="font-mono text-sm text-muted">
        {visible.length} {visible.length === 1 ? "dossier" : "dossiers"}
        {category ? ` in ${category.label}` : tag ? ` tagged ${tag}` : ""}
      </p>

      {visible.length ? (
        <DossierGrid dossiers={visible} />
      ) : (
        <p className="text-muted">No projects match this filter.</p>
      )}
    </div>
  );
}
