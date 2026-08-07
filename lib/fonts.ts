import {
  Playfair_Display,
  Cormorant_Garamond,
  Poppins,
  Montserrat,
  Great_Vibes,
} from "next/font/google";
import type { FontId } from "@/types/invitation";

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

/** Applied once on <body> so every variable is available everywhere. */
export const fontVariableClasses = [
  playfair.variable,
  cormorant.variable,
  poppins.variable,
  montserrat.variable,
  greatVibes.variable,
].join(" ");

interface FontOption {
  id: FontId;
  label: string;
  cssVar: string;
  previewClassName: string;
}

export const FONT_LIBRARY: FontOption[] = [
  { id: "playfair", label: "Playfair Display", cssVar: "var(--font-playfair)", previewClassName: playfair.className },
  { id: "cormorant", label: "Cormorant Garamond", cssVar: "var(--font-cormorant)", previewClassName: cormorant.className },
  { id: "poppins", label: "Poppins", cssVar: "var(--font-poppins)", previewClassName: poppins.className },
  { id: "montserrat", label: "Montserrat", cssVar: "var(--font-montserrat)", previewClassName: montserrat.className },
  { id: "great-vibes", label: "Great Vibes", cssVar: "var(--font-great-vibes)", previewClassName: greatVibes.className },
];

export function getFontCssVar(id: FontId): string {
  return FONT_LIBRARY.find((f) => f.id === id)?.cssVar ?? FONT_LIBRARY[0].cssVar;
}
