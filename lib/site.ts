// Site-wide facts shared by the layout, tests, and later SEO and /llms.txt.
// Public information only (plan §7.4).

export const site = {
  owner: "Arham Zahid Khan",
  // Production URL; becomes the custom domain in Step 23.
  url: "https://portfolio-khanzarham.vercel.app",
  role: "Junior Software Developer",
  availability: "Open to software development roles",
  location: "Lahore, Pakistan",
  positioning: "I build web interfaces, backend APIs, and AI workflows.",
  bio: [
    "I'm a junior software developer and a final-year BS Computer Science student at the University of Lahore.",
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
