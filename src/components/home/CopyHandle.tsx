"use client";

import { useState } from "react";

export function CopyHandle({ value, label, done }: { value: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard refused: the handle stays visible and selectable.
    }
  };
  return (
    <button type="button" onClick={copy} className="label link min-h-11 uppercase">
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
