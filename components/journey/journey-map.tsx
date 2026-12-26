import Link from "next/link";
import type { buildJourney } from "@/lib/journey";

export function JourneyMap({
  milestones,
}: {
  milestones: ReturnType<typeof buildJourney>;
}) {
  if (!milestones.length) return null;

  return (
    <section
      aria-labelledby="journey-title"
      className="home-journey min-w-0 rounded-lg border border-line bg-surface-raised/95 px-4 pb-4 lg:px-5 lg:pt-1"
    >
      <div className="mb-3 flex items-center justify-between gap-x-3 border-b border-line">
        <h2
          id="journey-title"
          className="font-editorial text-2xl tracking-tight"
        >
          Journey
        </h2>
        <Link
          href="/experience"
          className="group inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent underline underline-offset-4"
        >
          Full timeline
          <span
            aria-hidden="true"
            className="transition-transform duration-fast ease-standard motion-safe:group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      </div>
      <ol>
        {milestones.map(({ title, organization, dates }) => (
          <li
            key={title}
            className="relative ml-1.5 border-l border-line-strong pb-3 pl-4 last:border-transparent last:pb-0"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[4.5px] top-1.5 size-2 rounded-full bg-accent"
            />
            <h3 className="text-sm leading-snug font-semibold">{title}</h3>
            <p className="mt-0.5 text-left text-sm leading-snug text-muted">
              {organization}
            </p>
            <p className="mt-0.5 text-left text-xs text-muted">{dates}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
