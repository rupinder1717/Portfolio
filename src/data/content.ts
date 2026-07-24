// All editable site content lives here.
// Swap in your own details — nothing elsewhere in the app needs to change.

export const profile = {
  name: "Rupinder Kaur",
  role: "Software Engineer · Full-Stack Web Developer",
  tagline:
    "I build full-stack web applications and the APIs behind them — with a growing focus on backend systems where data integrity and trust matter.",
  location: "Wellington, New Zealand",
  email: "rupindernz17@gmail.com",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rupinder-kaur-rk0017" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a Master of Information Technology graduate (June 2026) with hands-on full-stack experience across digital agency and software environments — currently building client websites at Ambitious Aotearoa using Craft CMS, React, and TailwindCSS.",
    "My core stack spans Java, JavaScript, React.js, Node.js, .NET, and PHP-based CMS platforms, with a growing focus on backend API design, authentication, and microservices. I'm especially drawn to the systems behind customer-data and identity platforms, where data quality and trust really matter.",
    "I have full work rights in New Zealand, including a three-year Post-Study Work Visa from July 2026 — available for full-time roles from July 2026 onward.",
  ],
  stats: [
    { value: "3", label: "professional roles since 2024" },
    { value: "18/18", label: "requirements delivered on MemberCraft" },
    { value: "10/10", label: "tests passing across functional & security" },
  ],
};

export type Project = {
  id: string;
  title: string;
  year: string;
  description: string;
  stack: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    id: "01",
    title: "MemberCraft",
    year: "2026",
    description:
      "Full-stack PHP middleware connecting MemberConnex and Craft CMS for a real NZ industry client — OAuth 2.0 login, a JWT verification chain, and a four-tier role-based content gate enforced through the Craft CMS GraphQL API.",
    stack: ["PHP 8.3", "Craft CMS 5", "OAuth 2.0", "JWT", "GraphQL", "MySQL"],
    href: "#",
  },
  {
    id: "02",
    title: "FoxPlan",
    year: "2025–2026",
    description:
      "Client website for Ambitious Aotearoa built on Craft CMS with responsive layouts and interactive components, deployed through a Ploi.io CI/CD pipeline.",
    stack: ["Craft CMS", "JavaScript", "TailwindCSS", "Ploi.io"],
    href: "https://foxplan.nz",
  },
  {
    id: "03",
    title: "eHaus",
    year: "2025–2026",
    description:
      "Contributed to the eHaus client site on Craft CMS, building and refining sections with attention to performance and accessibility.",
    stack: ["Craft CMS", "JavaScript", "AlpineJS"],
    href: "https://ehaus.co.nz",
  },
  {
    id: "04",
    title: "Full-Stack Internship Projects",
    year: "2024–2025",
    description:
      "Industry-level full-stack work at MVP Studio and an earlier internship in India — React front ends, Node.js / .NET back ends, agile sprints, and RESTful API design.",
    stack: ["React.js", "Node.js", ".NET", "REST APIs"],
    href: "#",
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  { category: "Languages", items: ["Java", "Python", "JavaScript", "PHP 8"] },
  { category: "Frontend", items: ["React.js", "TailwindCSS", "AlpineJS", "Bootstrap", "Vite"] },
  { category: "Backend & CMS", items: ["Node.js", ".NET", "Craft CMS 5", "Sanity"] },
  { category: "APIs, Data & Cloud", items: ["REST APIs", "GraphQL", "OAuth 2.0", "JWT", "MySQL", "AWS"] },
];

