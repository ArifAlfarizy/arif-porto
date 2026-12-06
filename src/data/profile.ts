import type { StaticImageData } from "next/image";
import jobRadarShot from "@/assets/projects/job-radar.png";
import maryShot from "@/assets/projects/mary.png";
import basketball from "@/assets/theme/basketball.png";
import catTyping from "@/assets/theme/cat-typing.gif";
import type { Tone } from "@/components/tones";

export type Link = { label: string; href: string };

export type Experience = {
  company: string;
  role: string;
  type: string;
  period: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

export type ProjectVisual =
  | { kind: "image"; src: StaticImageData; alt: string; url: string }
  | { kind: "architecture" }
  | { kind: "routes" };

export type Project = {
  name: string;
  tagline: string;
  summary: string;
  points: string[];
  stack: string[];
  links: Link[];
  visual: ProjectVisual;
  /** The project's colour on the page. */
  tone: Tone;
};

export const profile = {
  name: "M. Arif Alfarizy",
  shortName: "Alfarizy",
  role: "Full-Stack Developer",
  headline: "Backend‑first full‑stack developer",
  tagline: "A programmer who mostly lives in the backend.",
  lead: "I'm M. Arif Alfarizy, a programmer who mostly lives in the backend. Informatics student at UPN Veteran Jakarta and full-stack intern at qbit since August 2026.",
  about:
    "I can handle both front-end and back-end, but most of my commits go to the backend: REST APIs, auth, caching, rate limiting and databases that don't fall over. When someone asks for buttons, I bring out Next.js and Tailwind CSS.",
  now: "Software Developer Intern at qbit",
  email: "arifalfrzy@gmail.com",
  github: "https://github.com/ArifAlfarizy",
  linkedin: "https://www.linkedin.com/in/arifalfrzy/",
};

export type Hobby = {
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
};

// The "off the clock" section — tone borrowed from the original simple-porto site.
export const hobbies: Hobby[] = [
  {
    title: "Building web apps for fun",
    text: "I started coding in college because I wanted to know how web apps actually work behind the screen. Turns out the answer is \"a lot of APIs\", so I stayed there. These days I build full-stack apps, with a soft spot for the server side.",
    image: catTyping,
    alt: "A cat at a laptop, pawing at the keyboard",
  },
  {
    title: "Playing basketball",
    text: "When I'm not debugging, I'm on the court. I'm basically so good at basketball that if Kyrie Irving saw me play, he'd probably take notes. Haha, just kidding. But that trophy is real.",
    image: basketball,
    alt: "Arif sitting beside a third-place basketball trophy",
  },
];

export const experience: Experience[] = [
  {
    company: "qbit",
    role: "Full-Stack Developer Intern",
    type: "Internship",
    period: "Aug 2026 — Present",
    current: true,
    points: [
      "Contribute to multiple projects across backend and frontend, with a primary focus on backend.",
      "Develop features using Node.js, TypeScript, NestJS, Sequelize and PostgreSQL.",
      "Use and integrate the company's internal libraries and services.",
    ],
    stack: ["Node.js", "TypeScript", "NestJS", "Sequelize", "PostgreSQL"],
  },
];

export const projects: Project[] = [
  {
    name: "Job Radar",
    tagline: "Job search platform",
    summary:
      "Job search that reads plain-language queries and pulls listings from several job boards. I built the whole backend on my own.",
    points: [
      "Layered architecture (handler, service, repository) with REST APIs for auth, jobs and favorites.",
      "JWT auth with refresh token rotation, Redis caching and Redis-based rate limiting.",
      "PostgreSQL migrations with GORM; unit tests with mocked dependencies.",
    ],
    stack: ["Go", "Gin", "GORM", "PostgreSQL", "Redis", "JWT", "Docker"],
    tone: "rose",
    links: [{ label: "Live demo", href: "https://jobsradars.vercel.app" }],
    visual: {
      kind: "image",
      src: jobRadarShot,
      alt: "Job Radar landing page with a natural-language job search bar",
      url: "jobsradars.vercel.app",
    },
  },
  {
    name: "Mary",
    tagline: "AI image forensics",
    summary:
      "Deepfake and AI-generated image detection with digital forensic evidence for every upload.",
    points: [
      "REST APIs that serve a ResNet-based image detection model through FastAPI.",
      "Forensic PDF report generation and EXIF metadata extraction for evidence analysis.",
      "Supabase integration and rate limiting (10 req/min) for backend reliability.",
    ],
    stack: ["Python", "FastAPI", "Supabase", "ResNet"],
    tone: "mint",
    links: [{ label: "Live demo", href: "https://maryforensic.vercel.app" }],
    visual: {
      kind: "image",
      src: maryShot,
      alt: "Mary sign-in screen: verify deepfake content with AI vision and digital forensics",
      url: "maryforensic.vercel.app",
    },
  },
  {
    name: "Sport Booking System",
    tagline: "Microservices API",
    summary:
      "Backend for booking sport fields, split into independent services behind a single API gateway.",
    points: [
      "API gateway handling JWT verification, request routing and rate limiting.",
      "JWT and Google OAuth login, role-based authorization, booking workflow and payment lifecycle.",
      "Internal service-to-service calls for slot availability and user lookups.",
    ],
    stack: ["Node.js", "Express.js", "MySQL", "JWT", "Google OAuth"],
    tone: "pop",
    links: [
      { label: "Source", href: "https://github.com/ArifAlfarizy/sport-booking-system" },
    ],
    visual: { kind: "architecture" },
  },
  {
    name: "Todo App",
    tagline: "Full-stack app",
    summary:
      "Todo app with a typed Express API and a Next.js client, built around secure cookie-based sessions.",
    points: [
      "JWT authentication with refresh tokens and httpOnly cookie sessions.",
      "RESTful CRUD API with Express.js, Prisma and PostgreSQL.",
      "Prisma schema and migrations for users and posts using the pg adapter.",
    ],
    stack: ["TypeScript", "Express.js", "Prisma", "PostgreSQL", "Next.js", "Tailwind CSS"],
    tone: "mint",
    links: [{ label: "Source", href: "https://github.com/ArifAlfarizy/Todo" }],
    visual: { kind: "routes" },
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Go", "TypeScript", "JavaScript", "Python"] },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "Gin", "Fiber", "FastAPI"],
  },
  { group: "ORM", items: ["Prisma", "GORM", "Sequelize"] },
  { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "Redis", "Supabase"] },
  { group: "Tools", items: ["Git", "Docker", "Postman"] },
];

export const education = {
  school: "Universitas Pembangunan Nasional Veteran Jakarta",
  degree: "Bachelor of Computer Science (Informatics)",
  minor: "Minor in Software Engineering",
  period: "Expected May 2028",
  gpa: "3.87",
  courses: [
    "Software Engineering",
    "Service-Oriented Software Development",
    "Data Structures",
    "Algorithms and Programming",
    "Database Systems",
    "Object-Oriented Programming",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const certifications: { name: string; issuer: string; date: string }[] = [
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    date: "Jan 2026",
  },
  {
    name: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM",
    date: "Oct 2025",
  },
];

export const spokenLanguages = ["Indonesian", "English"];
