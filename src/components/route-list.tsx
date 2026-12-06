import { Lock } from "lucide-react";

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
    <div className="overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface font-mono text-[13px] text-fg/85">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <span className="text-muted">server/src/routes</span>
      </div>
      <ul className="divide-y divide-line py-1">
        {routes.map((r) => (
          <li key={`${r.method} ${r.path}`} className="flex items-center gap-3 px-4 py-2.5">
            <span className={`w-16 rounded px-1.5 py-0.5 text-center font-semibold ${methodColor[r.method]}`}>
              {r.method}
            </span>
            <span>{r.path}</span>
            {r.auth && (
              <span className="ml-auto inline-flex items-center gap-1.5 text-muted">
                <Lock className="size-3.5" /> jwt cookie
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
