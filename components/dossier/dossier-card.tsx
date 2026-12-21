import Link from "next/link";
import { CaseStamp } from "@/components/dossier/case-stamp";
import { DossierLinks } from "@/components/dossier/dossier-links";
import { Tag } from "@/components/ui/tag";
import { WindowBar } from "@/components/ui/window-bar";
import type { Dossier, DossierSummary } from "@/lib/content/dossiers";
import { formatPeriod, STATUS_LABELS } from "@/lib/format";

const STATUS_DOT = {
  shipped: "bg-success",
  "in-progress": "bg-accent",
  archived: "bg-line-strong",
} as const;

const ROLE_LABELS = { solo: "Solo", team: "Team" } as const;

/** Cards show the first few stack items; the dossier page lists them all. */
const MAX_STACK = 6;

/**
 * A dossier as a small terminal window: a title bar with the file path,
 * then the case file. Its title link stretches over the card.
 */
export function DossierCard({
  dossier,
  featured = false,
  links,
}: {
  dossier: DossierSummary;
  featured?: boolean;
  links?: Dossier["links"];
}) {
  const maxStack = featured ? 5 : MAX_STACK;
  return (
    <article className="reveal relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface-raised transition-colors duration-fast ease-standard hover:border-accent">
      <WindowBar path={`~/projects/${dossier.slug}`} />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <CaseStamp caseNumber={dossier.caseNumber} />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 font-mono text-xs text-muted">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${STATUS_DOT[dossier.status]}`}
            />
            {STATUS_LABELS[dossier.status]}
          </span>
        </div>
        <h3 className="font-display text-lg font-semibold tracking-tight">
          <Link
            href={`/projects/${dossier.slug}`}
            className="after:absolute after:inset-0 after:rounded-lg"
          >
            {dossier.title}
          </Link>
        </h3>
        {/* Card columns are too narrow to justify cleanly. */}
        <p className="text-left text-muted">{dossier.summary}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {dossier.stack.slice(0, maxStack).map((item) => (
            <Tag key={item} tone="tech">
              {item}
            </Tag>
          ))}
          {!featured && dossier.stack.length > MAX_STACK && (
            <Tag>+{dossier.stack.length - MAX_STACK} more</Tag>
          )}
        </div>
        {/* Pinned to the bottom, so cards in a row line up: the challenge
            gets two lines of room whatever its length. */}
        <div className="mt-auto flex flex-col gap-3 pt-2">
          {!featured && dossier.challenge && (
            <p className="min-h-10 text-left text-sm">
              <span className="font-mono text-xs text-accent">challenge: </span>
              {dossier.challenge}
            </p>
          )}
          <DossierLinks links={links} />
          <div className="flex items-center justify-between gap-3 border-t border-line pt-3 font-mono text-xs text-muted">
            <span>
              {dossier.tags.join(" · ")}
              {dossier.roleType && ` · ${ROLE_LABELS[dossier.roleType]}`}
            </span>
            <span>{formatPeriod(dossier.period)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
