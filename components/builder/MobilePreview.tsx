import type { Invitation } from "@/types/invitation";
import { InvitationRenderer } from "@/components/blocks/InvitationRenderer";

export function MobilePreview({ invitation }: { invitation: Invitation }) {
  return (
    <div className="mx-auto w-full max-w-[320px]">
      <div className="relative rounded-[2.75rem] border-[10px] border-ink bg-ink shadow-phone">
        <div className="pointer-events-none absolute left-1/2 top-0 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-ink" />
        <div className="h-[640px] w-full overflow-y-auto overflow-x-hidden rounded-[2rem] bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <InvitationRenderer invitation={invitation} />
        </div>
      </div>
      <p className="mt-4 text-center font-ui text-[11px] uppercase tracking-widest text-chrome-500">
        Live preview — the envelope, scratch card and gift box are all tappable
      </p>
    </div>
  );
}
