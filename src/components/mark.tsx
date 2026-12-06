/** The site mark: an "A" on a light rounded square. */
export function Mark() {
  return (
    <span
      aria-hidden
      className="inline-flex size-8 items-center justify-center rounded-[var(--r-sm)] bg-fg text-[15px] font-semibold text-bg"
    >
      A
    </span>
  );
}
