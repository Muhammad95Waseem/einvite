import { MapPin } from "lucide-react";
import type { VenueContent } from "@/types/invitation";
import { Divider } from "../decor/Ornaments";

export function Venue({ content }: { content: VenueContent }) {
  return (
    <section className="relative overflow-hidden bg-parchment-deep px-8 py-20 text-center">
      <MapFlourish />

      <div className="relative">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-rosewood/40 text-rosewood">
          <MapPin className="h-5 w-5" strokeWidth={1.5} />
        </span>

        <h2 className="mt-5 font-display text-2xl text-ink">{content.name || "Venue"}</h2>
        <p className="mt-1.5 font-body text-sm text-chrome-700">{content.address}</p>

        {content.description ? (
          <p className="mx-auto mt-3 max-w-xs font-body text-xs leading-relaxed text-chrome-700">
            {content.description}
          </p>
        ) : null}

        <Divider width={70} className="mx-auto my-6" />

        {content.mapUrl ? (
          <a
            href={content.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-rosewood px-6 py-2.5 font-ui text-xs uppercase tracking-widest text-rosewood transition-colors hover:bg-rosewood hover:text-white"
          >
            View Location
          </a>
        ) : null}
      </div>
    </section>
  );
}

function MapFlourish() {
  return (
    <svg
      viewBox="0 0 300 160"
      className="pointer-events-none absolute inset-x-0 top-4 mx-auto h-32 w-full max-w-xs opacity-[0.12]"
      aria-hidden="true"
    >
      <path
        d="M10 130C60 100 70 60 120 55C160 51 150 90 190 85C230 80 220 30 280 20"
        fill="none"
        stroke="#7A2E2E"
        strokeWidth="1.5"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />
      <circle cx="280" cy="20" r="4" fill="#7A2E2E" />
    </svg>
  );
}
