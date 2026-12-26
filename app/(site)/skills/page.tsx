import { SkillEvidence } from "@/components/skills/skill-evidence";
import { getDossiers, toSummary } from "@/lib/content/dossiers";
import {
  getExperience,
  getSkills,
  roleEvidence,
  skillEvidence,
} from "@/lib/content/profile";
import { SKILL_CATEGORIES } from "@/lib/content/schemas";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Skills",
  description: `Technical skills of ${site.owner}, each linked to the projects and roles that used it.`,
  path: "/skills",
});

// Grouped by category; each skill carries the dossiers whose stack lists it
// and the roles that used it.
export default function SkillsPage() {
  const skills = getSkills();
  const dossiers = getDossiers();
  const evidence = skillEvidence(skills, dossiers);
  const plans = skillEvidence(skills, dossiers, "planned");
  const roles = roleEvidence(skills, getExperience());
  const groups = SKILL_CATEGORIES.map((category) => ({
    category,
    skills: skills
      .filter((s) => s.category === category)
      .map((s) => ({
        name: s.name,
        dossiers: evidence.get(s.name) ?? [],
        plannedDossiers: plans.get(s.name) ?? [],
        roles: roles.get(s.name) ?? [],
      })),
  })).filter((group) => group.skills.length > 0);

  return (
    <div className="flex flex-col gap-10">
      {/* Keep the first-screen title independent of the downloaded font. */}
      <h1 className="text-4xl font-semibold tracking-tight [font-family:system-ui,sans-serif]">
        Skills
      </h1>
      <SkillEvidence groups={groups} dossiers={dossiers.map(toSummary)} />
    </div>
  );
}
