"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ScratchCardContent } from "@/types/invitation";
import { EASE_OUT } from "@/lib/motion";
import { scratchDust, sparkleBurst } from "@/lib/particle-presets";
import { ParticleCanvas, type ParticleCanvasHandle } from "../ParticleCanvas";
import { Divider, Sparkle } from "../decor/Ornaments";

// Coarse grid used only to estimate scratched percentage cheaply —
// avoids per-pixel getImageData reads on every pointer move.
const GRID_SIZE = 16;
const REVEAL_THRESHOLD = 0.72;

function drawSparkleGlyph(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(0, -size * 0.25, size * 0.25, 0, size, 0);
  ctx.bezierCurveTo(size * 0.25, 0, 0, size * 0.25, 0, size);
  ctx.bezierCurveTo(0, size * 0.25, -size * 0.25, 0, -size, 0);
  ctx.bezierCurveTo(-size * 0.25, 0, 0, -size * 0.25, 0, -size);
  ctx.fill();
  ctx.restore();
}

export function ScratchCard({ content }: { content: ScratchCardContent }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dustRef = useRef<ParticleCanvasHandle | null>(null);
  const scratchedCells = useRef<Set<number>>(new Set());
  const isScratching = useRef(false);
  const lastDustAt = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const paintSurface = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const { width, height } = container.getBoundingClientRect();
    if (width === 0 || height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#E7CE9C");
    gradient.addColorStop(0.5, "#C9A05F");
    gradient.addColorStop(1, "#8A6A3C");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // subtle diagonal hatch for a brushed-metal / foil feel
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.lineWidth = 1;
    for (let x = -height; x < width; x += 7) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }

    drawSparkleGlyph(ctx, width * 0.22, height * 0.28, 5);
    drawSparkleGlyph(ctx, width * 0.78, height * 0.26, 4);
    drawSparkleGlyph(ctx, width * 0.24, height * 0.74, 4);
    drawSparkleGlyph(ctx, width * 0.8, height * 0.72, 5);

    ctx.fillStyle = "rgba(60,42,20,0.55)";
    ctx.font = "600 11px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 + 1);
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2);

    scratchedCells.current = new Set();
    setRevealed(false);
    setStarted(false);
  }, []);

  useEffect(() => {
    paintSurface();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => paintSurface());
    observer.observe(container);
    return () => observer.disconnect();
  }, [paintSurface]);

  const triggerReveal = useCallback(() => {
    setRevealed(true);
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) dustRef.current?.spawn(sparkleBurst(rect.width / 2, rect.height / 2));
  }, []);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < -20 || y < -20 || x > rect.width + 20 || y > rect.height + 20) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();

      const now = performance.now();
      if (!prefersReducedMotion && now - lastDustAt.current > 45) {
        lastDustAt.current = now;
        dustRef.current?.spawn(scratchDust(x, y));
      }

      const col = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor((x / rect.width) * GRID_SIZE)));
      const row = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor((y / rect.height) * GRID_SIZE)));
      scratchedCells.current.add(row * GRID_SIZE + col);

      const ratio = scratchedCells.current.size / (GRID_SIZE * GRID_SIZE);
      if (ratio >= REVEAL_THRESHOLD) {
        triggerReveal();
      }
    },
    [prefersReducedMotion, triggerReveal],
  );

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    isScratching.current = true;
    setStarted(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };
  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isScratching.current) return;
    scratchAt(e.clientX, e.clientY);
  };
  const stopScratching = () => {
    isScratching.current = false;
  };

  return (
    <section className="bg-parchment px-4 py-12 sm:px-6 sm:py-16">
      <p className="mb-6 text-center font-ui text-[11px] uppercase tracking-[0.35em] text-rosewood">
        A Secret, Just For You
      </p>

      <div
        ref={containerRef}
        className="relative mx-auto aspect-[4/3] w-full max-w-[280px] overflow-hidden rounded-md border border-gilt-300/40 shadow-card sm:max-w-[300px]"
      >
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-parchment px-6 text-center"
          initial={false}
          animate={
            revealed
              ? { opacity: 1, scale: 1 }
              : { opacity: prefersReducedMotion ? 1 : 0.4, scale: prefersReducedMotion ? 1 : 0.96 }
          }
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <Sparkle size={14} />
          {content.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={content.image}
              alt=""
              className="mt-1 h-14 w-14 rounded-full border border-gilt-300/60 object-cover shadow-card"
            />
          ) : null}
          <p className="mt-1 font-display text-lg italic text-rosewood">{content.hiddenHeading}</p>
          <Divider width={100} className="my-1" />
          <p className="whitespace-pre-line font-body text-[13px] leading-relaxed text-ink-soft">
            {content.hiddenMessage}
          </p>
        </motion.div>

        <canvas
          ref={canvasRef}
          className={`absolute inset-0 z-10 touch-none transition-opacity duration-700 ease-out ${
            revealed ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopScratching}
          onPointerLeave={stopScratching}
          onPointerCancel={stopScratching}
        />

        <ParticleCanvas ref={dustRef} className="z-20" />

        {!started && !revealed ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center">
            <span className="h-8 w-8 animate-seal-pulse rounded-full border border-dashed border-white/70" />
          </div>
        ) : null}
      </div>

      <p className="mt-3 text-center font-ui text-[11px] uppercase tracking-widest text-chrome-500">
        {revealed ? "You found it" : "Scratch with your finger to reveal"}
      </p>
    </section>
  );
}
