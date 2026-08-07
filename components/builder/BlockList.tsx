"use client";

import { ChevronDown, ChevronUp, Copy, Plus, Trash2 } from "lucide-react";
import type { InvitationBlock } from "@/types/invitation";
import { BLOCK_REGISTRY } from "@/lib/block-registry";
import { cn } from "@/lib/utils";

export function BlockList({
  blocks,
  selectedId,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onAddClick,
}: {
  blocks: InvitationBlock[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onAddClick: () => void;
}) {
  const sorted = [...blocks].sort((a, b) => a.order - b.order);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        {sorted.length === 0 ? (
          <p className="rounded-xl border border-dashed border-chrome-300 px-4 py-6 text-center font-body text-sm text-chrome-500">
            No blocks yet. Add your first section or interactive element below.
          </p>
        ) : (
          sorted.map((block, index) => {
            const definition = BLOCK_REGISTRY[block.type];
            const Icon = definition.icon;
            const isSelected = block.id === selectedId;

            return (
              <div
                key={block.id}
                className={cn(
                  "group flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors",
                  isSelected
                    ? "border-rosewood bg-rosewood-50"
                    : "border-chrome-200 bg-white hover:border-chrome-300",
                )}
              >
                <button
                  type="button"
                  onClick={() => onSelect(block.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg",
                      isSelected ? "bg-rosewood text-white" : "bg-chrome-100 text-chrome-700",
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-ui text-sm font-medium text-ink">
                      {definition.name}
                    </span>
                    <span className="block truncate font-ui text-[11px] uppercase tracking-wide text-chrome-500">
                      {definition.category === "interactive" ? "Interactive" : "Section"}
                    </span>
                  </span>
                </button>

                <div className="flex flex-shrink-0 items-center gap-0.5 opacity-70 group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => onMoveUp(block.id)}
                    disabled={index === 0}
                    aria-label="Move up"
                    className="rounded-md p-1.5 text-chrome-500 hover:bg-chrome-100 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ChevronUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveDown(block.id)}
                    disabled={index === sorted.length - 1}
                    aria-label="Move down"
                    className="rounded-md p-1.5 text-chrome-500 hover:bg-chrome-100 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicate(block.id)}
                    aria-label="Duplicate"
                    className="rounded-md p-1.5 text-chrome-500 hover:bg-chrome-100 hover:text-ink"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(block.id)}
                    aria-label="Delete"
                    className="rounded-md p-1.5 text-chrome-500 hover:bg-rosewood-50 hover:text-rosewood"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <button
        type="button"
        onClick={onAddClick}
        className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-rosewood/50 px-4 py-3 font-ui text-sm font-medium text-rosewood transition-colors hover:border-rosewood hover:bg-rosewood-50"
      >
        <Plus className="h-4 w-4" />
        Add Block
      </button>
    </div>
  );
}
