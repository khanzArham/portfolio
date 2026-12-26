import type { Education, Experience } from "@/lib/content/schemas";
import { formatPeriod } from "@/lib/format";

export function buildJourney(education: Education, experience: Experience) {
  const latestRole = [...experience].sort((a, b) =>
    b.period.start.localeCompare(a.period.start),
  )[0];
  const latestDegree = [...education].sort((a, b) =>
    b.period.start.localeCompare(a.period.start),
  )[0];

  return [
    ...(latestRole
      ? [
          {
            title: latestRole.role,
            organization: latestRole.organization,
            dates: formatPeriod(latestRole.period),
          },
        ]
      : []),
    ...(latestDegree
      ? [
          {
            title: latestDegree.degree,
            organization: latestDegree.institution,
            dates: formatPeriod(latestDegree.period),
          },
        ]
      : []),
  ];
}
