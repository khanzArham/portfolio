import type { DossierFrontmatter } from "@/lib/content/schemas";

const LINK_LABELS = {
  demo: "Live Demo",
  github: "Source Code",
  behance: "Behance",
  writeup: "Write-up",
} as const;

export function DossierLinks({
  links,
}: {
  links: DossierFrontmatter["links"];
}) {
  const items = Object.entries(links ?? {});
  if (!items.length) return null;

  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
      {items.map(([key, item]) => {
        const { href, label, note } =
          typeof item === "string"
            ? {
                href: item,
                label: LINK_LABELS[key as keyof typeof LINK_LABELS],
                note: undefined,
              }
            : item;

        return (
          <li key={key}>
            <a
              href={href}
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent underline underline-offset-4"
            >
              {label}
              <span aria-hidden="true">↗</span>
            </a>
            {note && (
              <p className="text-left leading-relaxed text-muted">{note}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
