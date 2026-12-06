export type Link = { label: string; href: string };

export type Experience = {
  company: string;
  role: string;
  period: string;
  points: string[];
  stack: string[];
};

export type Project = {
  name: string;
  summary: string;
  points: string[];
  stack: string[];
  link?: Link;
};

export const profile = {
  name: "M. Arif Alfarizy",
  role: "Full-Stack Developer",
  focus: "Backend-focused",
  about: [
    "Informatics student at UPN Veteran Jakarta and full-stack developer intern at qbit.",
    "I spend most of my time on the backend: REST APIs, authentication, caching, rate limiting and data modelling with Go, Node.js and PostgreSQL. When a project needs a frontend, I build it with Next.js and Tailwind CSS.",
  ],
  email: "arifalfrzy@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/ArifAlfarizy" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/arifalfrzy/" },
  ] satisfies Link[],
};

export const experience: Experience[] = [
  {
    company: "qbit",
    role: "Full-Stack Developer Intern",
    period: "Aug 2026 — Present",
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
    summary: "Job listing API with authentication, favorites and caching.",
    points: [
      "Built the backend solo with a layered architecture (handler, service, repository).",
      "JWT auth with refresh token rotation, Redis caching and Redis-based rate limiting.",
      "PostgreSQL migrations with GORM; unit tests with mocked dependencies.",
    ],
    stack: ["Go", "Gin", "GORM", "PostgreSQL", "Redis", "JWT", "Docker"],
    link: { label: "Live", href: "https://jobsradars.vercel.app" },
  },
  {
    name: "Mary",
    summary: "AI image detection system for digital forensics.",
    points: [
      "REST APIs that serve a ResNet-based image detection model through FastAPI.",
      "Forensic PDF report generation and EXIF metadata extraction for evidence analysis.",
      "Supabase integration and rate limiting (10 req/min) for backend reliability.",
    ],
    stack: ["Python", "FastAPI", "Supabase", "ResNet"],
    link: { label: "Live", href: "https://maryforensic.vercel.app" },
  },
  {
    name: "Sport Booking System",
    summary: "Microservices backend for booking sport venues.",
    points: [
      "API gateway handling authentication, request routing and rate limiting.",
      "JWT and Google OAuth login, role-based authorization, booking workflow and payment lifecycle.",
      "Internal service-to-service communication between independent services.",
    ],
    stack: ["Node.js", "MySQL", "JWT", "Google OAuth"],
    link: {
      label: "Source",
      href: "https://github.com/ArifAlfarizy/sport-booking-system",
    },
  },
  {
    name: "Todo App",
    summary: "Full-stack todo application.",
    points: [
      "JWT authentication with httpOnly cookie-based sessions.",
      "RESTful CRUD API with Express.js, Prisma and PostgreSQL.",
      "Prisma schema and migrations for users and posts using the pg adapter.",
    ],
    stack: ["TypeScript", "Express.js", "Prisma", "PostgreSQL", "Next.js", "Tailwind CSS"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Go", "TypeScript", "JavaScript", "Python"] },
  {
    group: "Backend",
    items: ["NestJS", "Express.js", "Gin", "Fiber", "FastAPI", "Prisma", "GORM", "Sequelize"],
  },
  { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "Redis", "Supabase"] },
  { group: "Tools", items: ["Git", "Docker", "Postman"] },
];

export const education = {
  school: "Universitas Pembangunan Nasional Veteran Jakarta",
  degree: "Bachelor of Computer Science (Informatics), Minor in Software Engineering",
  period: "Expected May 2028",
  gpa: "3.87 / 4.00",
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
