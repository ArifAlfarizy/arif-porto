type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="grid gap-4 border-t border-border py-12 sm:grid-cols-[9rem_1fr] sm:gap-8"
    >
      <h2 className="text-sm text-muted">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
