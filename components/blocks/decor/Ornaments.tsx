import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface DecorProps {
  className?: string;
  color?: string;
  size?: number;
  style?: CSSProperties;
}

/** A small four-point twinkle. The signature accent mark of the whole product. */
export function Sparkle({ className, color = "currentColor", size = 16, style }: DecorProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
      className={cn("block", className)}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 0C12 6.2 13.8 10 18.4 12C13.8 14 12 17.8 12 24C12 17.8 10.2 14 5.6 12C10.2 10 12 6.2 12 0Z" />
    </svg>
  );
}

/** A hairline rule with a centered sparkle — the recurring section motif. */
export function Divider({
  className,
  color = "var(--color-accent)",
  width = 200,
}: {
  className?: string;
  color?: string;
  width?: number;
}) {
  return (
    <svg
      viewBox="0 0 200 20"
      width={width}
      height={Math.round((width / 200) * 20)}
      className={cn("block", className)}
      aria-hidden="true"
    >
      <line x1="0" y1="10" x2="82" y2="10" stroke={color} strokeWidth="1" opacity="0.7" />
      <path d="M100 2L107 10L100 18L93 10Z" fill={color} />
      <line x1="118" y1="10" x2="200" y2="10" stroke={color} strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

/** A small symmetrical sprig — for hero/closing ambience. Mirror with `flip`. */
export function FloralOrnament({
  className,
  color = "var(--color-accent)",
  size = 64,
  flip = false,
  style,
}: DecorProps & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 40"
      width={size}
      height={(size * 40) / 64}
      className={className}
      style={{ ...style, transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden="true"
    >
      <path
        d="M32 38C32 26 32 16 32 6"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M32 26C26 22 18 22 12 16C18 16 25 17 32 22"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M32 16C38 12 46 12 52 8C46 8 39 9 32 14"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.8"
      />
      <circle cx="32" cy="6" r="3" fill={color} opacity="0.9" />
      <circle cx="12" cy="16" r="1.6" fill={color} opacity="0.7" />
      <circle cx="52" cy="8" r="1.6" fill={color} opacity="0.7" />
    </svg>
  );
}

/** A slightly longer branch — used sparingly as ambient background texture. */
export function LeafBranch({ className, color = "var(--color-accent)", size = 120, style }: DecorProps) {
  return (
    <svg
      viewBox="0 0 120 40"
      width={size}
      height={(size * 40) / 120}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M2 34C30 30 60 20 118 4" stroke={color} strokeWidth="1" fill="none" opacity="0.55" />
      {[14, 34, 54, 74, 94].map((x, i) => (
        <ellipse
          key={x}
          cx={x}
          cy={30 - i * 4.5}
          rx="5"
          ry="2.2"
          fill={color}
          opacity="0.45"
          transform={`rotate(${-20 - i * 4} ${x} ${30 - i * 4.5})`}
        />
      ))}
    </svg>
  );
}

/** A small corner flourish. Rotate via `style.transform` to place on any corner. */
export function CornerDecoration({ className, color = "var(--color-accent)", size = 40, style }: DecorProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M2 2H16" stroke={color} strokeWidth="1" opacity="0.75" />
      <path d="M2 2V16" stroke={color} strokeWidth="1" opacity="0.75" />
      <path d="M2 2C10 4 14 8 16 16" stroke={color} strokeWidth="1" fill="none" opacity="0.5" />
      <circle cx="2" cy="2" r="1.6" fill={color} />
    </svg>
  );
}

/** Four CornerDecorations pinned to the corners of the nearest `relative` ancestor. */
export function FrameDecoration({ color = "var(--color-accent)", inset = 10 }: { color?: string; inset?: number }) {
  const positions: Array<{ style: CSSProperties }> = [
    { style: { top: inset, left: inset } },
    { style: { top: inset, right: inset, transform: "scaleX(-1)" } },
    { style: { bottom: inset, left: inset, transform: "scaleY(-1)" } },
    { style: { bottom: inset, right: inset, transform: "scale(-1,-1)" } },
  ];
  return (
    <>
      {positions.map((p, i) => (
        <CornerDecoration
          key={i}
          color={color}
          size={28}
          style={{ position: "absolute", ...p.style }}
        />
      ))}
    </>
  );
}

/** A small token that straddles the boundary between two sections, giving the
 *  invitation visual continuity instead of a hard cut between backgrounds.
 *  Pin it inside a `relative` wrapper — it centers itself on that wrapper's
 *  top edge, i.e. exactly on the seam with the previous section. */
export function SeamMarker() {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full border shadow-card"
        style={{
          backgroundColor: "var(--color-background)",
          borderColor: "var(--color-border)",
        }}
      >
        <Sparkle size={11} />
      </span>
    </div>
  );
}
export function StarBurst({ className, color = "var(--color-accent)", size = 140, style }: DecorProps) {
  const lines = Array.from({ length: 16 });
  return (
    <svg
      viewBox="0 0 140 140"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      {lines.map((_, i) => {
        const angle = (Math.PI * 2 * i) / lines.length;
        const inner = 40;
        const outer = i % 2 === 0 ? 68 : 58;
        const x1 = 70 + Math.cos(angle) * inner;
        const y1 = 70 + Math.sin(angle) * inner;
        const x2 = 70 + Math.cos(angle) * outer;
        const y2 = 70 + Math.sin(angle) * outer;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth="1"
            opacity="0.35"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}
