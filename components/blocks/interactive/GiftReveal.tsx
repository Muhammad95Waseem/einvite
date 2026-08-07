"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { GiftRevealContent } from "@/types/invitation";
import { EASE_OUT, SPRING_SETTLE } from "@/lib/motion";
import { celebrationBurst } from "@/lib/particle-presets";
import { ParticleCanvas, type ParticleCanvasHandle } from "../ParticleCanvas";
import { Divider, Sparkle } from "../decor/Ornaments";

export function GiftReveal({ content }: { content: GiftRevealContent }) {
  const [open, setOpen] = useState(false);
  const [shaking, setShaking] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<ParticleCanvasHandle | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  const toggle = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];

    if (open) {
      setOpen(false);
      return;
    }

    if (prefersReducedMotion) {
      setOpen(true);
      const rect = boxRef.current?.getBoundingClientRect();
      if (rect) particlesRef.current?.spawn(celebrationBurst(rect.width / 2, rect.height * 0.3));
      return;
    }

    // A brief "reaction" shake before the lid actually lifts.
    setShaking(true);
    timers.current.push(
      setTimeout(() => {
        setShaking(false);
        setOpen(true);
      }, 260),
    );
    timers.current.push(
      setTimeout(() => {
        const rect = boxRef.current?.getBoundingClientRect();
        if (rect) particlesRef.current?.spawn(celebrationBurst(rect.width / 2, rect.height * 0.28));
      }, 620),
    );
  };

  return (
    <section className="bg-parchment-deep px-4 py-12 sm:px-6 sm:py-16">
      <div className="relative mx-auto flex w-full max-w-[280px] flex-col items-center sm:max-w-[300px]">
        {/* ---- Gift card: appears ABOVE the box ---- */}
        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ delay: 0.05, ...SPRING_SETTLE }}
              className="mb-4 w-full rounded-sm border border-gilt-300/50 bg-parchment px-5 py-6 text-center shadow-card sm:mb-6 sm:px-6 sm:py-7"
            >
              <Sparkle size={14} className="mx-auto" />
              {content.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={content.image}
                  alt=""
                  className="mx-auto mb-1 mt-3 h-14 w-14 rounded-full border border-gilt-300/60 object-cover shadow-card sm:h-16 sm:w-16"
                />
              ) : null}
              <p className="mt-2 font-display text-base italic text-rosewood sm:text-lg">{content.heading}</p>
              <Divider width={110} className="mx-auto my-3" />
              <p className="whitespace-pre-line font-body text-[12px] leading-relaxed text-ink-soft sm:text-[13px]">
                {content.message}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* ---- Gift box ---- */}
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-label={open ? "Close the surprise" : "Tap to open the surprise"}
          className="relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-rosewood focus-visible:ring-offset-4 focus-visible:ring-offset-parchment-deep"
        >
          <motion.div
            ref={boxRef}
            className="relative h-[148px] w-[170px] sm:h-[168px] sm:w-[190px]"
            style={{ perspective: 900 }}
            animate={
              shaking
                ? { rotate: [0, -3, 3, -2.5, 2.5, 0], y: [0, -1, 0, -1, 0] }
                : { rotate: 0, y: 0 }
            }
            transition={shaking ? { duration: 0.26, ease: "easeInOut" } : { duration: 0.2 }}
          >
            <GiftBoxBody />

            {/* warm glow once the lid lifts */}
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-6 z-10 h-24"
              style={{
                background:
                  "radial-gradient(ellipse 65% 60% at 50% 30%, rgba(255,238,205,0.85), rgba(255,238,205,0) 72%)",
              }}
              animate={{ opacity: open ? [0, 0.9, 0.5] : 0 }}
              transition={{ duration: 0.8, times: [0, 0.4, 1], ease: EASE_OUT }}
            />

            <GiftLid open={open} />
            <ParticleCanvas ref={particlesRef} className="z-30" />
          </motion.div>

          {!open ? (
            <p className="mt-5 font-ui text-[11px] uppercase tracking-[0.25em] text-rosewood">
              Tap to Open
            </p>
          ) : null}
        </button>
      </div>
    </section>
  );
}

function GiftBoxBody() {
  return (
    <svg viewBox="0 0 190 168" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="boxGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8A2F2F" />
          <stop offset="100%" stopColor="#5E2222" />
        </linearGradient>
      </defs>
      {/* shadow */}
      <ellipse cx="95" cy="160" rx="70" ry="7" fill="#1C1A17" opacity="0.12" />
      {/* box body */}
      <rect x="18" y="70" width="154" height="88" rx="4" fill="url(#boxGradient)" />
      <rect x="18" y="70" width="154" height="10" fill="#FFFFFF" opacity="0.08" />
      {/* vertical ribbon strap */}
      <rect x="80" y="70" width="30" height="88" fill="#D9BE85" />
      <rect x="80" y="70" width="12" height="88" fill="#FFFFFF" opacity="0.18" />
    </svg>
  );
}

function GiftLid({ open }: { open: boolean }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const liftY = prefersReducedMotion ? -8 : -30;
  const rotate = prefersReducedMotion ? -4 : -13;

  return (
    <motion.div
      className="absolute inset-x-0 top-0 z-20 h-[78px] origin-bottom-left"
      animate={open ? { y: liftY, x: 6, rotate, opacity: 0.1 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.5, ease: EASE_OUT }}
    >
      <svg viewBox="0 0 190 78" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="lidGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A34B48" />
            <stop offset="100%" stopColor="#7A2E2E" />
          </linearGradient>
        </defs>
        <rect x="10" y="30" width="170" height="30" rx="4" fill="url(#lidGradient)" />
        <rect x="10" y="30" width="170" height="8" fill="#FFFFFF" opacity="0.12" />
        {/* vertical ribbon across the lid */}
        <rect x="80" y="28" width="30" height="34" fill="#D9BE85" />
        {/* bow */}
        <g>
          <path
            d="M95 30C80 12 55 12 50 26C46 37 66 34 95 30Z"
            fill="#D9BE85"
            stroke="#8A6A3C"
            strokeWidth="1"
          />
          <path
            d="M95 30C110 12 135 12 140 26C144 37 124 34 95 30Z"
            fill="#D9BE85"
            stroke="#8A6A3C"
            strokeWidth="1"
          />
          <circle cx="95" cy="29" r="7" fill="#B08D57" stroke="#8A6A3C" strokeWidth="1" />
          <ellipse cx="68" cy="20" rx="6" ry="3" fill="#FFFFFF" opacity="0.3" />
        </g>
      </svg>
    </motion.div>
  );
}
