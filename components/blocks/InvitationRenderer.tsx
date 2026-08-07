import type { Invitation, InvitationBlock } from "@/types/invitation";
import { ThemeScope } from "./ThemeScope";
import { AnimatedBlock } from "./AnimatedBlock";
import { SeamMarker } from "./decor/Ornaments";

import { Hero } from "./sections/Hero";
import { MainInvitation } from "./sections/MainInvitation";
import { PhotoFrame } from "./sections/PhotoFrame";
import { EventDetails } from "./sections/EventDetails";
import { DateTime } from "./sections/DateTime";
import { Countdown } from "./sections/Countdown";
import { Gallery } from "./sections/Gallery";
import { Venue } from "./sections/Venue";
import { Quote } from "./sections/Quote";
import { Closing } from "./sections/Closing";

import { Envelope } from "./interactive/Envelope";
import { ScratchCard } from "./interactive/ScratchCard";
import { GiftReveal } from "./interactive/GiftReveal";

function renderBlockContent(block: InvitationBlock) {
  switch (block.type) {
    case "hero":
      return <Hero content={block.content} />;
    case "main-invitation":
      return <MainInvitation content={block.content} />;
    case "photo-frame":
      return <PhotoFrame content={block.content} />;
    case "event-details":
      return <EventDetails content={block.content} />;
    case "date-time":
      return <DateTime content={block.content} />;
    case "countdown":
      return <Countdown content={block.content} />;
    case "gallery":
      return <Gallery content={block.content} />;
    case "venue":
      return <Venue content={block.content} />;
    case "quote":
      return <Quote content={block.content} />;
    case "closing":
      return <Closing content={block.content} />;
    case "envelope":
      return <Envelope content={block.content} />;
    case "scratch-card":
      return <ScratchCard content={block.content} />;
    case "gift-reveal":
      return <GiftReveal content={block.content} />;
    default: {
      // Exhaustiveness check: TypeScript errors here if a block type is unhandled.
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}

export function InvitationRenderer({
  invitation,
  className,
}: {
  invitation: Invitation;
  className?: string;
}) {
  const blocks = [...invitation.blocks].sort((a, b) => a.order - b.order);

  return (
    <ThemeScope theme={invitation.theme} className={`w-full overflow-x-hidden font-body ${className ?? ""}`}>
      {blocks.length === 0 ? (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2 bg-parchment px-8 text-center">
          <p className="font-display text-xl italic text-chrome-500">Your invitation is empty</p>
          <p className="font-body text-sm text-chrome-500">Add a block to get started.</p>
        </div>
      ) : (
        blocks.map((block, index) => (
          <div key={block.id} className="relative">
            {index > 0 ? <SeamMarker /> : null}
            <AnimatedBlock animation={block.settings.animation}>
              {renderBlockContent(block)}
            </AnimatedBlock>
          </div>
        ))
      )}
    </ThemeScope>
  );
}
