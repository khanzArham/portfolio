import type { DossierFrontmatter } from "@/lib/content/schemas";

const LINK_LABELS = {
  demo: "Live demo",
  github: "GitHub",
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
              className="relative z-10 underline underline-offset-4"
            >
              {label}
            </a>
            {note && <p className="mt-1 text-left text-muted">{note}</p>}
          </li>
        );
      })}
    </ul>
  );
}
