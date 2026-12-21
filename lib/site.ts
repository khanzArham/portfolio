// Site-wide facts shared by the layout, tests, and later SEO and /llms.txt.
// Public information only (plan §7.4).

export const site = {
  owner: "Arham Zahid Khan",
  // Production URL; becomes the custom domain in Step 23.
  url: "https://portfolio-khanzarham.vercel.app",
  // Hero and bio: every claim traces to the CV (Oct 2026). Target roles:
  // software and AI engineering (owner, 2026-11-04; was AI engineer only).
  role: "Software & AI Engineer",
  /** Hero status pill. */
  availability: "Open to Junior Backend & Full-Stack Roles",
  location: "Lahore, Pakistan",
  positioning:
    "Final-year BS Computer Science student building AI automation workflows, LLM evaluation suites and full-stack React applications.",
  heroDescription:
    "I build backend features with Python and FastAPI, work with React and TypeScript, and test AI workflows for malformed inputs, schema errors, and retries.",
  bio: [
    "I'm a Software & AI Engineer and a final-year BS Computer Science student at the University of Lahore.",
    "In a 10-week AI automation and prompt engineering internship at Developers Hub, I built and tested LLM workflows with routing, JSON validation and retries, wrote prompt contracts and Claude skills with explicit output schemas and fallbacks, and built evaluation suites for edge cases, malformed inputs and prompt-injection risks.",
    "CareerSyncAI is my in-progress final-year team project. Its candidate workflow goes from résumé upload through Gemini API integration for profile extraction to an editable candidate profile and ranked job matches. Our local team test used a mock AI provider. I implemented JWT authentication in FastAPI and tested the login API locally.",
  ],
  email: "khanarhamzahid@gmail.com",
  social: {
    github: "https://github.com/khanzArham",
    linkedin: "https://www.linkedin.com/in/arhamzahidkhan/",
    /** This site's source code. */
    source: "https://github.com/khanzArham/portfolio",
  },
} as const;

/**
 * Projects under way without a published dossier, shown honestly on the
 * journey map's Build station. Remove an entry once its dossier ships.
 */
export const projectsInProgress = [] as const;

export type NavItem = {
  label: string;
  href: string;
  /** Kept out of navigation until the section has real content. */
  hidden?: boolean;
};

export const navItems: readonly NavItem[] = [
  { label: "Work", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  // Plan §10: the Lab stays hidden until it has working demos.
  { label: "Lab", href: "/lab", hidden: true },
  { label: "About", href: "/about" },
];

export const visibleNavItems = navItems.filter((item) => !item.hidden);

export const contactItem: NavItem = { label: "Contact", href: "/contact" };
