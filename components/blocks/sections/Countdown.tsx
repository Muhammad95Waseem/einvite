"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { CountdownContent } from "@/types/invitation";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(target: string): TimeLeft {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const UNITS: Array<{ key: keyof TimeLeft; label: string }> = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

function Digit({ value }: { value: number }) {
  const display = String(value).padStart(2, "0");
  return (
    <span className="relative inline-block h-[1.15em] w-[1.5ch] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={display}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="absolute inset-0 tabular-nums"
        >
          {display}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Countdown({ content }: { content: CountdownContent }) {
  // Starts null so the server-rendered markup and the first client render
  // match exactly; the real value is filled in after mount.
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(content.targetDate));
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(content.targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [content.targetDate]);

  const display = timeLeft ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return (
    <section className="bg-parchment-deep px-4 py-12 text-center sm:px-6 sm:py-20">
      {content.heading ? (
        <p className="font-ui text-[11px] uppercase tracking-[0.35em] text-rosewood">
          {content.heading}
        </p>
      ) : null}

      <div
        className="mx-auto mt-7 flex items-start justify-center gap-1.5 font-display text-4xl text-ink sm:text-5xl"
        aria-hidden={timeLeft === null}
      >
        {UNITS.map((unit, index) => (
          <span key={unit.key} className="flex flex-col items-center">
            <span className="flex items-start">
              <Digit value={display[unit.key]} />
              {index < UNITS.length - 1 ? (
                <span className="mx-1 text-gilt-300 sm:mx-1.5">:</span>
              ) : null}
            </span>
            <span className="mt-1 font-ui text-[9px] uppercase tracking-widest text-chrome-500">
              {unit.label}
            </span>
          </span>
        ))}
      </div>

      <p className="mt-7 font-script text-2xl text-rosewood">Until We Celebrate</p>
    </section>
  );
}
