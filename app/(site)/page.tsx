import Link from "next/link";
import { FeaturedDossierCard } from "@/components/dossier/featured-dossier-card";
import { JourneyMap } from "@/components/journey/journey-map";
import { Tag } from "@/components/ui/tag";
import { JsonLd } from "@/components/seo/json-ld";
import { getDossiers } from "@/lib/content/dossiers";
import { getEducation, getExperience } from "@/lib/content/profile";
import { buildJourney } from "@/lib/journey";
import { hasResume } from "@/lib/public-files";
import { pageMetadata, personJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  description: site.positioning,
  path: "/",
});

const MAX_FEATURED = 3;
const coreStack = [
  "Python",
  "FastAPI",
  "React",
  "Next.js",
  "TypeScript",
  "SQL",
];
const featuredRank = (featured?: boolean | number) =>
  typeof featured === "number" ? featured : Number.MAX_SAFE_INTEGER;

export default function HomePage() {
  const dossiers = getDossiers();
  const featured = dossiers
    .filter((d) => d.featured)
    .sort((a, b) => featuredRank(a.featured) - featuredRank(b.featured))
    .slice(0, MAX_FEATURED);

  return (
    <div className="flex flex-col gap-7 sm:gap-14">
      <JsonLd data={personJsonLd} />
      <section
        aria-labelledby="hero-title"
        className="grid items-center gap-4 border-b border-line pb-5 sm:gap-6 sm:pt-6 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_17.5rem] lg:gap-10"
      >
        <div className="home-intro flex min-w-0 flex-col items-start gap-4 sm:gap-5">
          <p className="text-base font-medium text-accent">{site.role}</p>
          <h1
            id="hero-title"
            className="font-editorial text-[3.25rem] leading-[0.99] tracking-tight sm:text-7xl lg:text-[4.65rem]"
          >
            {site.owner}
          </h1>
          <p className="max-w-prose text-left text-lg leading-7 text-muted sm:text-xl">
            {site.positioning}
          </p>
          <ul
            aria-label="Core technology stack"
            className="flex flex-wrap gap-1.5"
          >
            {coreStack.map((technology) => (
              <li key={technology}>
                <Tag tone="tech">{technology}</Tag>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex h-11 items-center rounded-md bg-accent px-5 font-medium text-on-accent transition-colors duration-fast ease-standard hover:bg-accent/90"
            >
              View Projects
            </Link>
            {hasResume() && (
              <a
                href="/resume.pdf"
                download
                className="inline-flex h-11 items-center rounded-md border border-line-strong px-5 font-medium transition-colors duration-fast ease-standard hover:bg-surface"
              >
                Download Resume
              </a>
            )}
          </div>
          <ul aria-label="Profiles" className="flex flex-wrap gap-x-5">
            {(
              [
                ["GitHub", site.social.github],
                ["LinkedIn", site.social.linkedin],
              ] as const
            ).map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline decoration-accent underline-offset-4 transition-colors duration-fast ease-standard hover:text-accent"
                >
                  {label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <JourneyMap
          milestones={buildJourney(getEducation(), getExperience())}
        />
      </section>

      {featured.length > 0 && (
        <section
          aria-labelledby="featured-title"
          className="flex flex-col gap-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h2
              id="featured-title"
              className="font-editorial text-[2.05rem] tracking-tight sm:text-4xl"
            >
              Featured Work
            </h2>
            <Link
              href="/projects"
              className="group inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent underline underline-offset-4"
            >
              See all work
              <span
                aria-hidden="true"
                className="transition-transform duration-fast ease-standard motion-safe:group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((d) => (
              <li key={d.slug} className="home-project">
                <FeaturedDossierCard dossier={d} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
