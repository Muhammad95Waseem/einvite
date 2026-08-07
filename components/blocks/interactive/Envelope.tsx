"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { EnvelopeContent } from "@/types/invitation";
import { EASE_OUT } from "@/lib/motion";
import { celebrationBurst } from "@/lib/particle-presets";
import { ParticleCanvas, type ParticleCanvasHandle } from "../ParticleCanvas";
import { Divider, Sparkle } from "../decor/Ornaments";

export function Envelope({ content }: { content: EnvelopeContent }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<ParticleCanvasHandle | null>(null);
  const burstTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(
    () => () => {
      if (burstTimer.current) clearTimeout(burstTimer.current);
    },
    [],
  );

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (burstTimer.current) {
      clearTimeout(burstTimer.current);
      burstTimer.current = null;
    }
    if (next) {
      const delay = prefersReducedMotion ? 150 : 760;
      burstTimer.current = setTimeout(() => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) particlesRef.current?.spawn(celebrationBurst(rect.width / 2, rect.height * 0.34));
      }, delay);
    }
  };

  const flapRotate = prefersReducedMotion ? (open ? -25 : 0) : open ? -180 : 0;
  const flapDuration = prefersReducedMotion ? 0.2 : 0.55;
  const cardY = open ? "-55%" : "20%";
  const cardDuration = prefersReducedMotion ? 0.2 : 0.6;
  const cardDelay = prefersReducedMotion ? 0.08 : 0.36;

  return (
    <section className="relative overflow-hidden bg-parchment-deep px-4 py-12 sm:px-6 sm:py-16">
      <BackgroundFlourish />

      <div className="relative mx-auto flex w-full max-w-[280px] flex-col items-center sm:max-w-[300px]">
        <p className="mb-6 text-center font-ui text-[11px] uppercase tracking-[0.35em] text-rosewood">
          A Little Something For You
        </p>

        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-label={open ? "Close the invitation card" : "Tap to open the invitation"}
          className="relative block w-full touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-rosewood focus-visible:ring-offset-4 focus-visible:ring-offset-parchment-deep"
        >
          <motion.div
            ref={containerRef}
            className="relative w-full"
            style={{ perspective: 1100, aspectRatio: "300 / 220" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
          >
            {/* ---- the card (slides out from inside the envelope) ---- */}
            <motion.div
              className="absolute inset-x-[8%] top-[10%] z-20 origin-bottom rounded-sm border border-gilt-300/50 bg-parchment px-4 py-5 text-center shadow-card sm:px-5 sm:py-6"
              style={{ height: "75%" }}
              initial={false}
              animate={{
                y: cardY,
                opacity: open ? 1 : 0.001,
                rotate: open ? 0 : prefersReducedMotion ? 0 : -2,
              }}
              transition={
                open
                  ? { duration: cardDuration, delay: cardDelay, ease: EASE_OUT }
                  : { duration: 0.3, ease: EASE_OUT }
              }
            >
              <CardFace content={content} />
            </motion.div>

            {/* ---- static envelope back ---- */}
            <EnvelopeBack />

            {/* ---- warm light emerging from inside as the flap lifts ---- */}
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1/2"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(255,238,205,0.85), rgba(255,238,205,0) 72%)",
              }}
              animate={{ opacity: open ? [0, 0.9, 0.6] : 0 }}
              transition={{ duration: 0.9, times: [0, 0.45, 1], ease: EASE_OUT }}
            />

            {/* ---- front pocket face — the lower trapezoidal front of the envelope ---- */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30"
              style={{ height: "72%" }}
            >
              <svg viewBox="0 0 300 158" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="envelopeFront" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8A3333" />
                    <stop offset="100%" stopColor="#5E2222" />
                  </linearGradient>
                </defs>
                {/* Main front face */}
                <path d="M0,0 L150,56 L300,0 L300,158 L0,158 Z" fill="url(#envelopeFront)" />
                {/* Subtle highlight at the top fold edge */}
                <path d="M0,0 L150,56 L300,0" fill="none" stroke="#F1E4C9" strokeWidth="0.8" opacity="0.2" />
                {/* Bottom edge rounded corners illusion */}
                <rect x="0" y="148" width="300" height="10" rx="5" fill="#5E2222" />
              </svg>
            </div>

            {/* ---- flap (the animated 3D triangular flap at the top) ---- */}
            <motion.div
              className="absolute inset-x-0 top-0 z-40 origin-top"
              style={{
                height: "52%",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              animate={{ rotateX: flapRotate }}
              transition={{ duration: flapDuration, ease: EASE_OUT }}
            >
              <svg viewBox="0 0 300 115" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="flapGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A34B48" />
                    <stop offset="100%" stopColor="#7A2E2E" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 300,0 150,105" fill="url(#flapGradient)" />
                {/* Fold line detail */}
                <path
                  d="M6 4 L150 98 L294 4"
                  fill="none"
                  stroke="#F1E4C9"
                  strokeWidth="0.8"
                  opacity="0.2"
                />
              </svg>
            </motion.div>

            {/* ---- wax seal, sitting at the flap's tip ---- */}
            <WaxSeal open={open} />

            <ParticleCanvas ref={particlesRef} className="z-50" />
          </motion.div>
        </button>

        {!open ? (
          <p className="mt-5 font-ui text-[11px] uppercase tracking-[0.25em] text-chrome-500">
            Tap the seal to open
          </p>
        ) : null}
      </div>
    </section>
  );
}

function CardFace({ content }: { content: EnvelopeContent }) {
  return (
    <div className="flex flex-col items-center">
      <Sparkle size={14} />
      {content.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={content.image}
          alt=""
          className="mt-3 h-14 w-14 rounded-full border border-gilt-300/60 object-cover shadow-card sm:h-16 sm:w-16"
        />
      ) : null}
      <p className="mt-3 font-display text-base italic text-rosewood sm:text-lg">{content.cardHeading}</p>
      <Divider width={110} className="my-3 text-gilt" />
      <p className="whitespace-pre-line font-body text-[12px] leading-relaxed text-ink-soft sm:text-[13px]">
        {content.message}
      </p>
      {content.signature ? (
        <p className="mt-4 whitespace-pre-line font-script text-xl leading-tight text-rosewood sm:text-2xl">
          {content.signature}
        </p>
      ) : null}
    </div>
  );
}

function EnvelopeBack() {
  return (
    <svg viewBox="0 0 300 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="envelopeBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5E2222" />
          <stop offset="100%" stopColor="#3A1414" />
        </linearGradient>
      </defs>
      {/* Main body rectangle */}
      <rect x="0" y="0" width="300" height="220" rx="6" fill="url(#envelopeBack)" />
      {/* Inner fold lines converging to center */}
      <path d="M4 4 L150 110 L4 216" stroke="#F1E4C9" strokeWidth="0.75" opacity="0.12" fill="none" />
      <path d="M296 4 L150 110 L296 216" stroke="#F1E4C9" strokeWidth="0.75" opacity="0.12" fill="none" />
    </svg>
  );
}

function WaxSeal({ open }: { open: boolean }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  return (
    <div
      className="absolute left-1/2 z-50 -translate-x-1/2"
      style={{ top: "44%", width: 44, height: 44 }}
    >
      <motion.div
        className="absolute inset-0"
        animate={open ? { x: -7, rotate: -18, opacity: 0 } : { x: 0, rotate: 0, opacity: 1 }}
        transition={open ? { duration: 0.32, ease: EASE_OUT } : { duration: 0.01 }}
      >
        <SealHalf side="left" />
      </motion.div>
      <motion.div
        className="absolute inset-0"
        animate={open ? { x: 7, rotate: 18, opacity: 0 } : { x: 0, rotate: 0, opacity: 1 }}
        transition={open ? { duration: 0.32, ease: EASE_OUT } : { duration: 0.01 }}
      >
        <SealHalf side="right" />
      </motion.div>
      {!open && !prefersReducedMotion ? (
        <div className="absolute inset-0 animate-seal-pulse" aria-hidden="true" />
      ) : null}
    </div>
  );
}

function SealHalf({ side }: { side: "left" | "right" }) {
  const clip = side === "left" ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)";
  return (
    <svg viewBox="0 0 44 44" className="absolute inset-0 h-full w-full" style={{ clipPath: clip }}>
      <defs>
        <radialGradient id={`sealGradient-${side}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#D9BE85" />
          <stop offset="55%" stopColor="#B08D57" />
          <stop offset="100%" stopColor="#8A6A3C" />
        </radialGradient>
      </defs>
      <circle cx="22" cy="22" r="19" fill={`url(#sealGradient-${side})`} />
      {Array.from({ length: 14 }).map((_, i) => {
        const angle = (Math.PI * 2 * i) / 14;
        const x1 = 22 + Math.cos(angle) * 19;
        const y1 = 22 + Math.sin(angle) * 19;
        const x2 = 22 + Math.cos(angle) * 16.5;
        const y2 = 22 + Math.sin(angle) * 16.5;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5E2222" strokeWidth="0.6" opacity="0.35" />
        );
      })}
      <path
        d="M22 14C25 17 25 21 22 24C19 21 19 17 22 14Z M22 24C25 27 25 31 22 33C19 31 19 27 22 24Z"
        fill="#5E2222"
        opacity="0.55"
      />
      <ellipse cx="17" cy="15" rx="6" ry="3.4" fill="#FFFFFF" opacity="0.25" />
    </svg>
  );
}

function BackgroundFlourish() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 opacity-[0.06]"
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="180" fill="none" stroke="#7A2E2E" strokeWidth="1" />
      <circle cx="200" cy="200" r="140" fill="none" stroke="#7A2E2E" strokeWidth="1" />
    </svg>
  );
}
