export function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-card shadow-2xl shadow-black/50">
      <div className="flex items-center gap-3 border-b border-white/10 bg-subtle px-3 py-2">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto w-full max-w-56 truncate rounded-md bg-white/5 px-3 py-0.5 text-center font-mono text-[0.68rem] text-muted">
          {url}
        </div>
        <div className="w-9" aria-hidden />
      </div>
      {children}
    </div>
  );
}
