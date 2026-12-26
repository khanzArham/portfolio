import Link from "next/link";
import { DossierLinks } from "@/components/dossier/dossier-links";
import type { Dossier } from "@/lib/content/dossiers";
import { STATUS_LABELS } from "@/lib/format";

export function FeaturedDossierCard({ dossier }: { dossier: Dossier }) {
  const details = dossier.featuredDetails;

  return (
    <article className="flex h-full min-w-0 flex-col gap-4 rounded-lg border border-line bg-surface-raised p-5 sm:p-6">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
        <span className="text-accent">{dossier.caseNumber}</span>
        <span>{STATUS_LABELS[dossier.status]}</span>
      </p>
      <h3 className="font-editorial text-2xl leading-tight tracking-tight">
        <Link
          href={`/projects/${dossier.slug}`}
          className="group inline-flex min-h-11 items-center gap-2 underline decoration-accent/65 decoration-1 underline-offset-4 transition-colors duration-fast ease-standard hover:text-accent"
        >
          {dossier.title}
          <span
            aria-hidden="true"
            className="text-base text-accent transition-transform duration-fast ease-standard motion-safe:group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      </h3>
      {details ? (
        <dl className="space-y-3 text-sm leading-relaxed">
          <div>
            <dt className="font-medium text-ink">Problem</dt>
            <dd className="mt-0.5 text-left text-muted">{details.problem}</dd>
          </div>
          {dossier.role && (
            <div>
              <dt className="font-medium text-ink">My contribution</dt>
              <dd className="mt-0.5 text-left text-muted">
                {dossier.role.contribution}
              </dd>
            </div>
          )}
          <div>
            <dt className="font-medium text-ink">Evidence</dt>
            <dd className="mt-0.5 text-left text-muted">{details.evidence}</dd>
          </div>
        </dl>
      ) : (
        <p className="text-left text-sm text-muted">{dossier.summary}</p>
      )}
      {dossier.links && (
        <div className="mt-auto border-t border-line pt-2">
          <DossierLinks links={dossier.links} />
        </div>
      )}
    </article>
  );
}
