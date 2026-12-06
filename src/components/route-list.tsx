"use client";

import { Lock } from "lucide-react";
import { motion } from "motion/react";

const methodColor: Record<string, string> = {
  GET: "text-emerald-400 bg-emerald-400/10",
  POST: "text-sky-400 bg-sky-400/10",
  PATCH: "text-amber-400 bg-amber-400/10",
  DELETE: "text-rose-400 bg-rose-400/10",
};

// Endpoints taken from the Todo repository's Express routers.
const routes: { method: string; path: string; auth?: boolean }[] = [
  { method: "POST", path: "/auth/register" },
  { method: "POST", path: "/auth/login" },
  { method: "POST", path: "/auth/refresh" },
  { method: "POST", path: "/auth/logout" },
  { method: "GET", path: "/post", auth: true },
  { method: "POST", path: "/post", auth: true },
  { method: "PATCH", path: "/post/:id", auth: true },
  { method: "DELETE", path: "/post/:id", auth: true },
];

export function RouteList() {
  return (
    <div className="overflow-hidden rounded-xl border border-stone-800 bg-stone-950 font-mono text-xs text-stone-300 shadow-xl shadow-black/10 dark:shadow-black/40">
      <div className="flex items-center gap-3 border-b border-stone-800 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-stone-700" />
          <span className="size-2.5 rounded-full bg-stone-700" />
          <span className="size-2.5 rounded-full bg-stone-700" />
        </div>
        <span className="text-stone-500">server/src/routes</span>
      </div>
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        className="divide-y divide-stone-900 py-1"
      >
        {routes.map((r) => (
          <motion.li
            key={`${r.method} ${r.path}`}
            variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
            className="flex items-center gap-3 px-4 py-2"
          >
            <span className={`w-14 rounded px-1.5 py-0.5 text-center text-[0.65rem] font-semibold ${methodColor[r.method]}`}>
              {r.method}
            </span>
            <span className="text-stone-200">{r.path}</span>
            {r.auth && (
              <span className="ml-auto inline-flex items-center gap-1 text-[0.65rem] text-stone-500">
                <Lock className="size-3" /> jwt cookie
              </span>
            )}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
