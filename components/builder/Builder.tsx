"use client";

import { useEffect, useReducer, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, Layers, Link2 } from "lucide-react";
import type { Invitation } from "@/types/invitation";
import { invitationReducer } from "@/lib/invitation-reducer";
import { createBlock } from "@/lib/block-registry";
import { saveInvitationLocally, buildInvitationLink } from "@/lib/invitation-storage";
import { compressInvitationImages } from "@/lib/image-utils";
import { FONT_LIBRARY } from "@/lib/fonts";
import { BlockList } from "./BlockList";
import { BlockEditor } from "./BlockEditor";
import { MobilePreview } from "./MobilePreview";
import { AddBlockMenu } from "./AddBlockMenu";
import { PublishPanel } from "./PublishPanel";
import { cn } from "@/lib/utils";

export function Builder({ initialInvitation }: { initialInvitation: Invitation }) {
  const [invitation, dispatch] = useReducer(invitationReducer, initialInvitation);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialInvitation.blocks[0]?.id ?? null,
  );
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [publishLink, setPublishLink] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<"build" | "preview">("build");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    saveInvitationLocally(invitation);
  }, [invitation]);

  const selectedBlock = invitation.blocks.find((b) => b.id === selectedId) ?? null;

  const handleGenerateLink = async () => {
    setIsGenerating(true);
    try {
      const origin = window.location.origin;
      // Compress any existing dataUrls to ensure the link size is small
      const compressed = await compressInvitationImages(invitation);
      
      // Update blocks locally if compressed changed anything
      for (const block of compressed.blocks) {
        dispatch({ kind: "UPDATE_BLOCK_CONTENT", id: block.id, content: block.content });
      }

      saveInvitationLocally(compressed);
      setPublishLink(buildInvitationLink(compressed, origin));
    } catch (err) {
      console.error(err);
      const origin = window.location.origin;
      saveInvitationLocally(invitation);
      setPublishLink(buildInvitationLink(invitation, origin));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-chrome-50">
      <header className="flex flex-col gap-3 border-b border-chrome-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="Back to home"
            className="rounded-full p-2 text-chrome-500 hover:bg-chrome-100 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <input
            value={invitation.title}
            onChange={(e) => dispatch({ kind: "SET_TITLE", title: e.target.value })}
            aria-label="Invitation title"
            className="w-40 truncate border-none bg-transparent font-display text-lg italic text-ink focus:outline-none sm:w-64"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FontSelect
            label="Heading font"
            value={invitation.theme.primaryFont}
            onChange={(v) => dispatch({ kind: "SET_THEME", theme: { primaryFont: v } })}
          />
          <FontSelect
            label="Body font"
            value={invitation.theme.secondaryFont}
            onChange={(v) => dispatch({ kind: "SET_THEME", theme: { secondaryFont: v } })}
          />
          <button
            type="button"
            disabled={isGenerating}
            onClick={handleGenerateLink}
            className="flex items-center gap-2 rounded-full bg-rosewood px-4 py-2 font-ui text-sm font-medium text-white transition-colors hover:bg-rosewood-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Link2 className="h-4 w-4" />
            {isGenerating ? "Generating..." : "Generate Invitation Link"}
          </button>
        </div>
      </header>

      {/* Mobile tab switcher */}
      <div className="flex border-b border-chrome-200 bg-white px-4 lg:hidden">
        {(["build", "preview"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setMobileTab(tab)}
            className={cn(
              "flex items-center gap-1.5 border-b-2 px-4 py-3 font-ui text-sm font-medium capitalize transition-colors",
              mobileTab === tab
                ? "border-rosewood text-rosewood"
                : "border-transparent text-chrome-500",
            )}
          >
            {tab === "build" ? <Layers className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {tab}
          </button>
        ))}
      </div>

      <main className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[280px_1fr_380px]">
        <section className={cn("flex flex-col gap-3", mobileTab !== "build" && "hidden lg:flex")}>
          <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-chrome-500">
            Blocks
          </p>
          <BlockList
            blocks={invitation.blocks}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onMoveUp={(id) => dispatch({ kind: "MOVE_BLOCK", id, direction: "up" })}
            onMoveDown={(id) => dispatch({ kind: "MOVE_BLOCK", id, direction: "down" })}
            onDuplicate={(id) => dispatch({ kind: "DUPLICATE_BLOCK", id })}
            onDelete={(id) => {
              dispatch({ kind: "REMOVE_BLOCK", id });
              if (id === selectedId) setSelectedId(null);
            }}
            onAddClick={() => setAddMenuOpen(true)}
          />
        </section>

        <section className={cn("flex flex-col gap-3", mobileTab !== "build" && "hidden lg:flex")}>
          <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-chrome-500">
            Customize
          </p>
          <div className="rounded-2xl border border-chrome-200 bg-white p-5">
            <BlockEditor
              block={selectedBlock}
              onChangeContent={(id, content) => dispatch({ kind: "UPDATE_BLOCK_CONTENT", id, content })}
              onChangeAnimation={(id, animation) =>
                dispatch({ kind: "UPDATE_BLOCK_ANIMATION", id, animation })
              }
            />
          </div>
        </section>

        <section className={cn("flex flex-col gap-3", mobileTab !== "preview" && "hidden lg:flex")}>
          <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-chrome-500">
            Mobile Preview
          </p>
          <div className="rounded-2xl border border-chrome-200 bg-white p-6">
            <MobilePreview invitation={invitation} />
          </div>
        </section>
      </main>

      <AddBlockMenu
        open={addMenuOpen}
        onClose={() => setAddMenuOpen(false)}
        onAdd={(type) => {
          const block = createBlock(type, invitation.blocks.length);
          dispatch({ kind: "ADD_BLOCK", block });
          setSelectedId(block.id);
          setAddMenuOpen(false);
          setMobileTab("build");
        }}
      />

      {publishLink ? <PublishPanel link={publishLink} onClose={() => setPublishLink(null)} /> : null}
    </div>
  );
}

function FontSelect<T extends string>({
  label,
  value,
  onChange,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <label className="flex items-center gap-1.5">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        title={label}
        className="rounded-full border border-chrome-200 bg-white px-3 py-2 font-ui text-xs text-ink focus:border-rosewood focus:outline-none"
      >
        {FONT_LIBRARY.map((font) => (
          <option key={font.id} value={font.id}>
            {font.label}
          </option>
        ))}
      </select>
    </label>
  );
}
