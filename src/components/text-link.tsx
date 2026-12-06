type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function TextLink({ href, children, className = "" }: TextLinkProps) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground ${className}`}
    >
      {children}
      {external && (
        <span aria-hidden className="ml-0.5 text-muted">
          ↗
        </span>
      )}
    </a>
  );
}
