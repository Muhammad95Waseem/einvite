"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { BlockType } from "@/types/invitation";
import { BLOCK_REGISTRY, INTERACTIVE_TYPES, SECTION_TYPES } from "@/lib/block-registry";

export function AddBlockMenu({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (type: BlockType) => void;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-[2px] sm:items-center">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative z-10 max-h-[82vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-phone sm:max-w-md sm:rounded-3xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl italic text-ink">Add to Invitation</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 text-chrome-500 hover:bg-chrome-100 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <BlockGroup title="Standard Sections" types={SECTION_TYPES} onAdd={onAdd} />
        <BlockGroup title="Interactive Elements" types={INTERACTIVE_TYPES} onAdd={onAdd} />
      </div>
    </div>
  );
}

function BlockGroup({
  title,
  types,
  onAdd,
}: {
  title: string;
  types: BlockType[];
  onAdd: (type: BlockType) => void;
}) {
  return (
    <div className="mb-6 last:mb-0">
      <p className="mb-3 font-ui text-[11px] uppercase tracking-[0.2em] text-chrome-500">{title}</p>
      <div className="grid grid-cols-2 gap-2.5">
        {types.map((type) => {
          const definition = BLOCK_REGISTRY[type];
          const Icon = definition.icon;
          return (
            <button
              key={type}
              type="button"
              onClick={() => onAdd(type)}
              className="flex flex-col items-start gap-2 rounded-xl border border-chrome-200 p-3 text-left transition-colors hover:border-rosewood hover:bg-rosewood-50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-chrome-100 text-chrome-700">
                <Icon className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="font-ui text-sm font-medium text-ink">{definition.name}</span>
              <span className="font-body text-[11px] leading-snug text-chrome-500">
                {definition.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
