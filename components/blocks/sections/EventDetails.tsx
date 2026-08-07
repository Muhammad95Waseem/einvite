import type { EventDetailsContent } from "@/types/invitation";
import { Divider, Sparkle } from "../decor/Ornaments";

export function EventDetails({ content }: { content: EventDetailsContent }) {
  return (
    <section className="bg-parchment px-6 py-20">
      <div className="mb-10 flex items-center justify-center gap-3">
        <Sparkle size={12} />
        <h2 className="font-ui text-xs uppercase tracking-[0.4em] text-rosewood">
          {content.heading || "Event Details"}
        </h2>
        <Sparkle size={12} />
      </div>

      <div className="mx-auto flex max-w-sm flex-col items-center">
        {content.events.map((event, index) => (
          <div key={event.id} className="w-full text-center">
            {index > 0 ? <Divider width={90} className="mx-auto mb-9 mt-1" /> : null}
            <p className="font-ui text-[11px] uppercase tracking-[0.3em] text-rosewood">
              {event.name || "Event"}
            </p>
            <p className="mt-3 font-display text-[26px] leading-tight text-ink">{event.date}</p>
            <p className="mt-1 font-ui text-xs uppercase tracking-[0.25em] text-gilt-600">{event.time}</p>
            {event.description ? (
              <p className="mx-auto mt-3 max-w-[240px] font-body text-xs italic leading-relaxed text-chrome-700">
                {event.description}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
