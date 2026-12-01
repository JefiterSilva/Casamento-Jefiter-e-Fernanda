"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyNibProps = {
  nibRaw: string;
};
export function CopyNib({ nibRaw }: CopyNibProps) {
  const [copied, setCopied] = useState(false);

  async function copyNumber() {
    let didCopy = false;

    try {
      await navigator.clipboard.writeText(nibRaw);
      didCopy = true;
    } catch {
      const field = document.createElement("textarea");
      field.value = nibRaw;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.append(field);
      field.select();
      didCopy = document.execCommand("copy");
      field.remove();
    }

    if (!didCopy) return;

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copyNumber}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm text-cream transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
    >
      {copied ? (
        <Check className="size-4" aria-hidden />
      ) : (
        <Copy className="size-4" aria-hidden />
      )}
      {copied ? "NIB copiado" : "Copiar NIB"}
    </button>
  );
}
