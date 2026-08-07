import type { MainInvitationContent } from "@/types/invitation";
import { Divider } from "../decor/Ornaments";

export function MainInvitation({ content }: { content: MainInvitationContent }) {
  return (
    <section className="bg-parchment px-8 py-20 text-center">
      <h2 className="font-display text-[26px] italic leading-snug text-rosewood">
        {content.heading || "You Are Cordially Invited"}
      </h2>

      {content.showDecoration ? <Divider width={140} className="mx-auto my-6" /> : null}

      <p className="mx-auto max-w-sm whitespace-pre-line font-body text-[15px] leading-loose text-ink-soft">
        {content.message}
      </p>

      {content.names ? (
        <p className="mt-7 font-script text-4xl leading-tight text-rosewood">{content.names}</p>
      ) : null}
    </section>
  );
}
