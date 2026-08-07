import type { DateTimeContent } from "@/types/invitation";
import { StarBurst } from "../decor/Ornaments";

export function DateTime({ content }: { content: DateTimeContent }) {
  return (
    <section className="relative overflow-hidden bg-rosewood px-8 py-24 text-center text-white">
      {content.heading ? (
        <p className="font-ui text-[11px] uppercase tracking-[0.4em] text-gilt-100">
          {content.heading}
        </p>
      ) : null}

      <div className="relative mx-auto mt-4 flex h-40 w-40 items-center justify-center">
        <StarBurst size={200} color="#F1E4C9" className="absolute" />
        <p className="relative font-display text-7xl leading-none">{content.dayNumber}</p>
      </div>

      <p className="mt-3 font-display text-lg italic text-gilt-100">{content.day}</p>
      <p className="mt-1 font-ui text-xs uppercase tracking-[0.3em] text-white/75">{content.month}</p>

      {content.time ? (
        <div className="mx-auto mt-6 w-fit border-t border-gilt-300/50 pt-4">
          <p className="font-ui text-sm tracking-[0.25em] text-gilt-100">{content.time}</p>
        </div>
      ) : null}
    </section>
  );
}
