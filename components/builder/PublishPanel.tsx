"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink, X } from "lucide-react";

export function PublishPanel({ link, onClose }: { link: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-[2px] sm:items-center">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 cursor-default" />

      <div className="relative z-10 w-full rounded-t-3xl bg-white p-6 shadow-phone sm:max-w-md sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl italic text-ink">Your invitation is ready!</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 text-chrome-500 hover:bg-chrome-100 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-4 font-body text-sm text-chrome-700">
          Share this link on WhatsApp — anyone who opens it sees the exact invitation you built.
        </p>

        <div className="flex items-center gap-2 rounded-lg border border-chrome-200 bg-chrome-50 px-3 py-2.5">
          <p className="min-w-0 flex-1 truncate font-body text-xs text-ink">{link}</p>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-rosewood px-4 py-2.5 font-ui text-sm font-medium text-white transition-colors hover:bg-rosewood-600"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Link Copied!" : "Copy Link"}
          </button>
          <Link
            href={link}
            target="_blank"
            className="flex items-center justify-center gap-2 rounded-full border border-chrome-200 px-4 py-2.5 font-ui text-sm font-medium text-ink transition-colors hover:border-rosewood hover:text-rosewood"
          >
            <ExternalLink className="h-4 w-4" />
            Open
          </Link>
        </div>
      </div>
    </div>
  );
}
