// @vitest-environment node
import { describe, expect, it } from "vitest";
import { buildJourney } from "@/lib/journey";

describe("buildJourney", () => {
  it("shows the latest work and education entries with their dates", () => {
    const education = [
      {
        institution: "University of Lahore",
        degree: "BS Computer Science",
        period: { start: "2023-09", end: "present" },
      },
    ];
    const experience = [
      {
        organization: "Org A",
        role: "Designer",
        period: { start: "2022-12", end: "2023-01" },
        achievements: [],
      },
      {
        organization: "Org B",
        role: "Intern",
        period: { start: "2026-08", end: "2026-10" },
        achievements: [],
      },
    ];
    expect(buildJourney(education, experience)).toEqual([
      { title: "Intern", organization: "Org B", dates: "Aug 2026 – Oct 2026" },
      {
        title: "BS Computer Science",
        organization: "University of Lahore",
        dates: "Sep 2023 – Present",
      },
    ]);
  });

  it("returns no milestones for an empty profile", () => {
    expect(buildJourney([], [])).toEqual([]);
  });
});
