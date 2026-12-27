import Link from "next/link";
import { CaseStamp } from "@/components/dossier/case-stamp";
import { DossierLinks } from "@/components/dossier/dossier-links";
import { MdxBody } from "@/components/dossier/mdx-body";
import {
  DossierSections,
  type DossierSectionItem,
} from "@/components/dossier/dossier-sections";
import { EvaluationSummary } from "@/components/dossier/evaluation-summary";
import { SubscriptionComparison } from "@/components/dossier/subscription-comparison";
import { Tag } from "@/components/ui/tag";
import { getDossierStacks, type Dossier } from "@/lib/content/dossiers";
import { formatDate, formatPeriod, STATUS_LABELS } from "@/lib/format";

/**
 * The dossier page (plan §5.3): the case file slides in, has a clear close
 * control, and shows its sections as tabs (desktop) or an accordion
 * (mobile). Data and Evaluation appear only when the dossier has them.
 */
export function CaseFile({ dossier }: { dossier: Dossier }) {
  const { sections, evaluation } = dossier;
  const isHousePrice = dossier.slug === "house-price-prediction";
  const { used, planned } = getDossierStacks(dossier);

  const items: DossierSectionItem[] = [
    {
      id: "brief",
      title: "Brief",
      content: <MdxBody source={sections.brief} />,
    },
    ...(sections.data !== undefined
      ? [
          {
            id: "data",
            title: "Data",
            content: <MdxBody source={sections.data} />,
          },
        ]
      : []),
    {
      id: "method",
      title: "Method",
      content: <MdxBody source={sections.method} />,
    },
    ...(sections.technicalEvidence
      ? [
          {
            id: "technical-evidence",
            title: "Technical Evidence",
            content: <MdxBody source={sections.technicalEvidence} />,
          },
        ]
      : []),
    ...(evaluation
      ? [
          {
            id: "evaluation",
            title: isHousePrice ? "Results" : "Evaluation",
            content: <EvaluationSummary evaluation={evaluation} />,
          },
        ]
      : []),
    ...(sections.failureLog !== undefined
      ? [
          {
            id: "failure-log",
            title: isHousePrice ? "Limitations" : "Failure Log",
            content: <MdxBody source={sections.failureLog} />,
          },
        ]
      : []),
    {
      id: "outcome",
      title: "Outcome",
      content: <MdxBody source={sections.outcome} />,
    },
  ];

  return (
    <article className="case-file-enter flex flex-col gap-10">
      {dossier.draft && (
        <p
          role="note"
          className="rounded-md border border-danger px-4 py-3 text-sm text-danger"
        >
          Draft: not published. Sections marked TODO wait for the owner&apos;s
          facts.
        </p>
      )}
      {dossier.status === "in-progress" &&
        sections.failureLog === undefined && (
          <p
            role="note"
            className="rounded-md border border-line bg-surface px-4 py-3 text-sm text-muted"
          >
            In development. The failure log
            {dossier.isAiProject && " and formal evaluation"} will be added as
            testing continues.
          </p>
        )}
      <header className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CaseStamp caseNumber={dossier.caseNumber} size="lg" />
            <span className="font-mono text-sm text-muted">
              {STATUS_LABELS[dossier.status]}
            </span>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted transition-colors duration-fast ease-standard hover:bg-surface hover:text-ink"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
            Close file
          </Link>
        </div>
        <h1 className="font-editorial text-5xl leading-tight tracking-tight sm:text-6xl">
          {dossier.title}
        </h1>
        <p className="max-w-prose text-lg text-muted">{dossier.summary}</p>
        <DossierLinks links={dossier.links} />

        <dl className="mt-2 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[max-content_1fr]">
          {dossier.role && (
            <>
              <dt className="font-mono text-muted">Role</dt>
              <dd>
                {dossier.role.type &&
                  `${dossier.role.type === "solo" ? "Solo" : "Team"} · `}
                {dossier.role.contribution}
              </dd>
            </>
          )}
          <dt className="font-mono text-muted">Period</dt>
          <dd>{formatPeriod(dossier.period)}</dd>
          <dt className="font-mono text-muted">Tags</dt>
          <dd className="flex flex-wrap gap-2">
            {dossier.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </dd>
          {(
            [
              [planned.length ? "Implemented or tested stack" : "Stack", used],
              ["Planned stack", planned],
            ] as const
          ).map(
            ([label, stack]) =>
              stack.length > 0 && (
                <div key={label} className="contents">
                  <dt className="font-mono text-muted">{label}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {stack.map((item) => (
                      <Tag key={item} tone="tech">
                        {item}
                      </Tag>
                    ))}
                  </dd>
                </div>
              ),
          )}
          {dossier.performance?.map((p) => (
            <div key={p.name} className="contents">
              <dt className="font-mono text-muted">{p.name}</dt>
              <dd>
                {p.value} {p.unit}{" "}
                <span className="text-muted">
                  ({p.method}, {formatDate(p.measuredAt)})
                </span>
              </dd>
            </div>
          ))}
          <dt className="font-mono text-muted">Updated</dt>
          <dd>
            <time dateTime={dossier.updated}>
              {formatDate(dossier.updated)}
            </time>
          </dd>
        </dl>
      </header>

      {dossier.slug === "order-tracker" && <SubscriptionComparison />}
      <DossierSections sections={items} />
    </article>
  );
}
