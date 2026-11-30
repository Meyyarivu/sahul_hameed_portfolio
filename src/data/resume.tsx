import { Linkedin, Mail, UserRound, Layers3 } from "lucide-react";

export const PROFILE = {
  name: "Mohammed Sahul Hameed",
  initials: "MSH",
  title: "UI/UX Designer",
  headline: "Designing intuitive digital experiences.",
  description:
    "I'm a UI/UX Designer who turns ideas into clear, thoughtful digital experiences. I focus on understanding people, simplifying complex workflows, and creating interfaces that feel intuitive across devices.",
  summary:
    "Aspiring UI/UX Designer with hands-on experience in designing user-centered mobile application interfaces and interactive prototypes. Skilled in Figma, wireframing, prototyping, design systems, and user research. Passionate about creating intuitive, accessible, and visually engaging digital experiences. Seeking an entry-level opportunity to contribute design skills and grow as a UI/UX Designer.",
  links: {
    linkedin: "https://www.linkedin.com/in/mohamed-sahul-hameed-m-4b04a1375",
    email: "mohamedsahul12@gmail.com",
    resume: "/resume.pdf",
  },
};

export const SKILL_GROUPS = [
  { title: "UI Design", skills: ["Visual Design", "Typography", "Color Theory", "Layout Design"] },
  { title: "UX Design", skills: ["User Research", "User Personas", "Competitor Analysis", "User Flows", "Information Architecture"] },
  { title: "Design", skills: ["Wireframing", "High-Fidelity UI Design", "Responsive Design"] },
  { title: "Prototyping", skills: ["Interactive Prototyping", "Components", "Variants", "Auto Layout"] },
  { title: "Design Systems", skills: ["Style Guides", "Color Tokens", "Typography Systems"] },
  { title: "Tools", skills: ["Figma", "Claude", "ChatGPT", "Notion"] },
];

// Compatibility data for the template's existing blog and section components.
export const DATA = {
  ...PROFILE,
  url: "https://example.com", // TODO: Replace with your portfolio domain.
  avatarUrl: "/me.png",
  skills: SKILL_GROUPS.flatMap((group) => group.skills.map((name) => ({ name }))),
  navbar: [
    { href: "/#about", label: "About", icon: UserRound },
    { href: "/#projects", label: "Projects", icon: Layers3 },
    { href: "/#contact", label: "Contact", icon: Mail },
  ],
  contact: {
    email: PROFILE.links.email,
    tel: "",
    social: {
      LinkedIn: { name: "LinkedIn", url: PROFILE.links.linkedin, icon: Linkedin, navbar: false },
      email: { name: "Email", url: PROFILE.links.email ? `mailto:${PROFILE.links.email}` : "", icon: Mail, navbar: false },
    },
  },
  work: [] as { company: string; title: string; logoUrl: string; start: string; end?: string; description: string }[],
  education: [] as { school: string; href: string; degree: string; logoUrl?: string; start: string; end: string }[],
  projects: [] as { title: string; href: string; description: string; dates: string; technologies: string[]; image: string; video?: string; links: { type: string; href: string; icon: React.ReactNode }[] }[],
  hackathons: [] as { title: string; dates: string; location: string; description: string; image?: string; links: { title: string; href: string; icon: React.ReactNode }[] }[],
};
