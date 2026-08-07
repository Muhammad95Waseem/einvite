import type { QuoteContent } from "@/types/invitation";
import { Divider } from "../decor/Ornaments";

export function Quote({ content }: { content: QuoteContent }) {
  return (
    <section className="relative bg-rosewood-900 px-10 py-24 text-center">
      <p
        aria-hidden="true"
        className="pointer-events-none select-none font-display text-8xl leading-none text-gilt/25"
      >
        &ldquo;
      </p>
      <p className="-mt-8 font-display text-2xl italic leading-snug text-gilt-100">
        {content.message || "Two hearts, one beautiful journey."}
      </p>
      <Divider width={80} className="mx-auto mt-6" color="#D9BE85" />
      {content.author ? (
        <p className="mt-5 font-ui text-xs uppercase tracking-[0.3em] text-white/70">
          — {content.author}
        </p>
      ) : null}
    </section>
  );
}
