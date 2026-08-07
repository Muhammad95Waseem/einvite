"use client";

import { motion } from "framer-motion";
import type { GalleryContent, GalleryImage } from "@/types/invitation";
import { EASE_OUT } from "@/lib/motion";
import { Divider } from "../decor/Ornaments";

const TILT = [-2, 1.5, -1, 2, -1.5, 1] as const;

function Frame({ image, index, wide }: { image: GalleryImage; index: number; wide?: boolean }) {
  const rotate = TILT[index % TILT.length];
  return (
    <motion.figure
      className="mb-3.5 break-inside-avoid overflow-hidden rounded-sm border-2 border-white bg-chrome-200 shadow-card"
      style={{ rotate }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, delay: Math.min(index, 4) * 0.07, ease: EASE_OUT }}
    >
      {image.url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.url}
          alt={image.caption}
          className={`w-full object-cover ${wide ? "aspect-[4/3]" : "aspect-square"}`}
        />
      ) : (
        <div className="flex aspect-square w-full items-center justify-center font-ui text-[10px] uppercase tracking-widest text-chrome-500">
          No Image
        </div>
      )}
      {image.caption ? (
        <figcaption className="bg-white px-2 py-1.5 text-center font-body text-[11px] italic text-chrome-700">
          {image.caption}
        </figcaption>
      ) : null}
    </motion.figure>
  );
}

export function Gallery({ content }: { content: GalleryContent }) {
  return (
    <section className="bg-parchment px-6 py-20">
      <div className="mb-9 flex flex-col items-center">
        <h2 className="font-display text-2xl italic text-rosewood">Gallery</h2>
        <Divider width={90} className="mt-3" />
      </div>

      {content.layout === "scroll" ? (
        <div className="-mx-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-6 pb-3">
          {content.images.map((img, i) => (
            <div key={img.id} className={`flex-shrink-0 snap-center ${i % 2 === 0 ? "w-[68%]" : "w-[52%]"}`}>
              <Frame image={img} index={i} wide />
            </div>
          ))}
        </div>
      ) : content.layout === "masonry" ? (
        <div className="columns-2 gap-3.5">
          {content.images.map((img, i) => (
            <Frame key={img.id} image={img} index={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5">
          {content.images.map((img, i) => (
            <div key={img.id} className={i % 3 === 1 ? "mt-6" : undefined}>
              <Frame image={img} index={i} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
