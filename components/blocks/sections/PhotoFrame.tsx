import { cn } from "@/lib/utils";
import type { PhotoFrameContent } from "@/types/invitation";
import { Divider, FrameDecoration } from "../decor/Ornaments";

const FRAME_CLASSES: Record<PhotoFrameContent["frameStyle"], string> = {
  classic: "rounded-none border-[10px] border-white shadow-card",
  rounded: "rounded-3xl border-[6px] border-white shadow-card",
  arch: "rounded-t-[9999px] border-[6px] border-white shadow-card",
  polaroid: "rounded-sm border-[10px] border-b-[36px] border-white shadow-card rotate-[-1.5deg]",
};

const ORNAMENTAL_STYLES: PhotoFrameContent["frameStyle"][] = ["classic", "arch"];

export function PhotoFrame({ content }: { content: PhotoFrameContent }) {
  const ornamental = ORNAMENTAL_STYLES.includes(content.frameStyle);

  return (
    <section className="flex flex-col items-center bg-parchment-deep px-8 py-20">
      <div className="relative">
        {ornamental ? <FrameDecoration inset={-14} /> : null}
        <div
          className={cn(
            "aspect-[4/5] w-full max-w-[260px] overflow-hidden bg-chrome-200",
            FRAME_CLASSES[content.frameStyle],
          )}
        >
          {content.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={content.image} alt={content.caption} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-ui text-xs uppercase tracking-widest text-chrome-500">
              No Image
            </div>
          )}
        </div>
      </div>
      {content.caption ? (
        <>
          <Divider width={70} className="mt-6" />
          <p className="mt-3 font-display italic text-ink-soft">{content.caption}</p>
        </>
      ) : null}
    </section>
  );
}
