"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ParticleEngine, type SpawnOptions } from "@/lib/particle-engine";

export interface ParticleCanvasHandle {
  spawn: (options: SpawnOptions) => void;
}

/**
 * Absolutely-positioned canvas that fills its `relative` parent. Call
 * `ref.current.spawn(...)` to fire particles — the engine's own RAF loop
 * starts and stops itself, so an idle burst costs nothing.
 */
export const ParticleCanvas = forwardRef<ParticleCanvasHandle, { className?: string }>(
  function ParticleCanvas({ className }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const engineRef = useRef<ParticleEngine | null>(null);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
      const engine = new ParticleEngine();
      engineRef.current = engine;
      return () => engine.destroy();
    }, []);

    useEffect(() => {
      engineRef.current?.setReducedMotion(Boolean(prefersReducedMotion));
    }, [prefersReducedMotion]);

    useEffect(() => {
      const canvas = canvasRef.current;
      const engine = engineRef.current;
      const parent = canvas?.parentElement;
      if (!canvas || !engine || !parent || typeof ResizeObserver === "undefined") return;

      const resize = () => {
        const { width, height } = parent.getBoundingClientRect();
        if (width === 0 || height === 0) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        const ctx = canvas.getContext("2d");
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        engine.setContext(ctx, width, height);
      };

      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(parent);
      return () => observer.disconnect();
    }, []);

    useImperativeHandle(ref, () => ({
      spawn: (options: SpawnOptions) => engineRef.current?.spawn(options),
    }));

    return (
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 ${className ?? ""}`}
        aria-hidden="true"
      />
    );
  },
);
