import type { HeroContent } from "@/types/invitation";
import { FloralOrnament, Sparkle } from "../decor/Ornaments";

export function Hero({ content }: { content: HeroContent }) {
  const hasImage = (content.backgroundImage ?? "").trim().length > 0;

  return (
    <section className="relative flex min-h-[480px] w-full flex-col items-center justify-center overflow-hidden px-4 py-16 text-center sm:min-h-[560px] sm:px-6 sm:py-24">
      {hasImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={content.backgroundImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-rosewood-900 via-rosewood to-rosewood-600" />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 40%, rgba(28,26,23,0.18), rgba(28,26,23,0.5) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <FloralOrnament size={58} color="#F1E4C9" className="opacity-80" />

        {content.eyebrow ? (
          <p className="mt-5 font-ui text-[11px] uppercase tracking-[0.4em] text-gilt-100">
            {content.eyebrow}
          </p>
        ) : null}

        <h1 className="mt-6 break-words font-script text-5xl leading-tight text-white drop-shadow-sm sm:text-6xl md:text-7xl">
          {content.title || "Your Names Here"}
        </h1>

        {content.subtitle ? (
          <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-white/85">
            {content.subtitle}
          </p>
        ) : null}

        {content.date ? (
          <div className="mt-8 flex items-center gap-3 border-y border-gilt-300/50 px-7 py-2.5">
            <Sparkle size={10} color="#F1E4C9" />
            <p className="font-ui text-xs uppercase tracking-[0.35em] text-gilt-100">{content.date}</p>
            <Sparkle size={10} color="#F1E4C9" />
          </div>
        ) : null}

        <FloralOrnament size={58} color="#F1E4C9" className="mt-8 rotate-180 opacity-80" />
      </div>
    </section>
  );
}
