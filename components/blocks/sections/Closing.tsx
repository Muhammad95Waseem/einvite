import type { ClosingContent } from "@/types/invitation";
import { Sparkle } from "../decor/Ornaments";

export function Closing({ content }: { content: ClosingContent }) {
  return (
    <section className="relative flex min-h-[440px] flex-col items-center justify-center overflow-hidden px-8 py-24 text-center">
      {content.image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={content.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-ink/50" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-rosewood-900 to-ink" />
      )}

      <div className="relative z-10 flex flex-col items-center">
        <h2 className="whitespace-pre-line font-display text-3xl italic leading-snug text-white">
          {content.heading || "We Can't Wait\nTo Celebrate With You"}
        </h2>
        {content.message ? (
          <p className="mx-auto mt-4 max-w-xs font-body text-sm text-white/85">{content.message}</p>
        ) : null}
        {content.names ? (
          <p className="mt-6 font-script text-4xl text-gilt-100">{content.names}</p>
        ) : null}
        <Sparkle size={20} color="#D9BE85" className="mt-8" />
      </div>
    </section>
  );
}
