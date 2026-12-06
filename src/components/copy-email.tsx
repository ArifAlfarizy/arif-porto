"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={() => navigator.clipboard.writeText(email).then(() => setCopied(true))}
      className="btn btn-secondary"
    >
      {copied ? <Check className="size-4 text-mint" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copied ? "Email address copied" : "Copy email address"}</span>
    </button>
  );
}
