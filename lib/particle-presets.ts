import type { SpawnOptions } from "./particle-engine";

const GILT = "#B08D57";
const GILT_LIGHT = "#D9BE85";
const ROSEWOOD = "#A34B48";
const CREAM = "#F1E4C9";
const WHITE = "#FFFFFF";

/** A short, elegant burst for "the moment it opens" — envelope, gift. */
export function celebrationBurst(x: number, y: number): SpawnOptions {
  return {
    x,
    y,
    count: 20,
    shapes: ["star", "petal", "dot"],
    colors: [GILT, GILT_LIGHT, ROSEWOOD, WHITE],
    speed: [90, 210],
    size: [3, 6],
    life: [550, 950],
    spread: Math.PI * 1.3,
    gravity: 260,
    angleOffset: -Math.PI / 2,
  };
}

/** A few quiet twinkles — scratch-card reveal, small confirmations. */
export function sparkleBurst(x: number, y: number): SpawnOptions {
  return {
    x,
    y,
    count: 10,
    shapes: ["star"],
    colors: [GILT_LIGHT, WHITE, CREAM],
    speed: [30, 90],
    size: [2, 4],
    life: [450, 750],
    spread: Math.PI * 2,
    gravity: 60,
  };
}

/** Tiny debris that trails the finger while scratching. Cheap and short-lived. */
export function scratchDust(x: number, y: number): SpawnOptions {
  return {
    x,
    y,
    count: 2,
    shapes: ["dot", "spark"],
    colors: [GILT, GILT_LIGHT, CREAM],
    speed: [15, 60],
    size: [1.5, 3],
    life: [220, 380],
    spread: Math.PI * 2,
    gravity: 160,
  };
}
