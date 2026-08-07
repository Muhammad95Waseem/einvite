/** One shared easing curve for every entrance animation and interactive sequence. */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** A gentle settle used when something (a card, a lid) finishes rising into place. */
export const SPRING_SETTLE = { type: "spring", stiffness: 260, damping: 20, mass: 0.7 } as const;

/** A slightly snappier press-feedback spring for tap responses. */
export const SPRING_TAP = { type: "spring", stiffness: 400, damping: 18 } as const;
