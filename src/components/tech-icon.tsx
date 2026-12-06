import type { IconType } from "react-icons";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGin,
  SiGit,
  SiGo,
  SiJavascript,
  SiJsonwebtokens,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiSequelize,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

type Tech = { icon: IconType; color?: string };

// Each logo keeps its own brand colour. Marks that are black in the brand kit
// have no colour here and follow the text colour (light on this dark page).
const techs: Record<string, Tech> = {
  Go: { icon: SiGo, color: "#00ADD8" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  Python: { icon: SiPython, color: "#3776AB" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  NestJS: { icon: SiNestjs, color: "#E0234E" },
  "Express.js": { icon: SiExpress },
  Gin: { icon: SiGin, color: "#008ECF" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  Prisma: { icon: SiPrisma },
  Sequelize: { icon: SiSequelize, color: "#52B0E7" },
  "Next.js": { icon: SiNextdotjs },
  React: { icon: SiReact, color: "#61DAFB" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  Redis: { icon: SiRedis, color: "#FF4438" },
  Supabase: { icon: SiSupabase, color: "#3FCF8E" },
  Git: { icon: SiGit, color: "#F05032" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  Postman: { icon: SiPostman, color: "#FF6C37" },
  JWT: { icon: SiJsonwebtokens },
};

export function getTech(name: string): Tech | undefined {
  return techs[name];
}

/** The tool's real logo in its brand colour, or nothing when it has no official mark. */
export function TechIcon({
  name,
  className = "size-5",
}: {
  name: string;
  className?: string;
}) {
  const tech = getTech(name);
  if (!tech) return null;
  const Icon = tech.icon;
  return <Icon aria-hidden className={className} style={tech.color ? { color: tech.color } : undefined} />;
}
