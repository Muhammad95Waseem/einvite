"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import type { AnimationType } from "@/types/invitation";
import { EASE_OUT } from "@/lib/motion";

const VARIANTS: Record<Exclude<AnimationType, "none">, Variants> = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
  },
  "slide-up": {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE_OUT },
    },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: EASE_OUT },
    },
  },
};

export function AnimatedBlock({
  animation,
  children,
  className,
}: {
  animation: AnimationType;
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (animation === "none" || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={VARIANTS[animation]}
    >
      {children}
    </motion.div>
  );
}
