// ---------------------------------------------------------------------------
// Core invitation data model
// ---------------------------------------------------------------------------

export type AnimationType = "fade" | "slide-up" | "zoom" | "none";

export type FontId =
  | "playfair"
  | "cormorant"
  | "poppins"
  | "montserrat"
  | "great-vibes";

export type FrameStyle = "classic" | "rounded" | "arch" | "polaroid";

export type GalleryLayout = "grid" | "masonry" | "scroll";

export type BlockCategory = "section" | "interactive";

// --- Per-block content shapes -----------------------------------------------

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  date: string;
  backgroundImage: string;
}

export interface MainInvitationContent {
  heading: string;
  message: string;
  names: string;
  showDecoration: boolean;
}

export interface PhotoFrameContent {
  image: string;
  caption: string;
  frameStyle: FrameStyle;
}

export interface EventItem {
  id: string;
  name: string;
  date: string;
  time: string;
  description: string;
}

export interface EventDetailsContent {
  heading: string;
  events: EventItem[];
}

export interface DateTimeContent {
  heading: string;
  day: string;
  dayNumber: string;
  month: string;
  time: string;
}

export interface CountdownContent {
  heading: string;
  targetDate: string; // ISO string
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

export interface GalleryContent {
  images: GalleryImage[];
  layout: GalleryLayout;
}

export interface VenueContent {
  name: string;
  address: string;
  description: string;
  mapUrl: string;
}

export interface QuoteContent {
  message: string;
  author: string;
}

export interface ClosingContent {
  heading: string;
  message: string;
  names: string;
  image: string;
}

export interface EnvelopeContent {
  cardHeading: string;
  message: string;
  signature: string;
  image: string;
}

export interface ScratchCardContent {
  hiddenHeading: string;
  hiddenMessage: string;
  image: string;
}

export interface GiftRevealContent {
  heading: string;
  message: string;
  image: string;
}

// --- Block type registry (single source of truth for the union) -----------

export interface BlockContentMap {
  hero: HeroContent;
  "main-invitation": MainInvitationContent;
  "photo-frame": PhotoFrameContent;
  "event-details": EventDetailsContent;
  "date-time": DateTimeContent;
  countdown: CountdownContent;
  gallery: GalleryContent;
  venue: VenueContent;
  quote: QuoteContent;
  closing: ClosingContent;
  envelope: EnvelopeContent;
  "scratch-card": ScratchCardContent;
  "gift-reveal": GiftRevealContent;
}

export type BlockType = keyof BlockContentMap;

export interface BlockSettings {
  animation: AnimationType;
}

/** Discriminated union: narrowing on `type` narrows `content` automatically. */
export type InvitationBlock = {
  [K in BlockType]: {
    id: string;
    type: K;
    order: number;
    content: BlockContentMap[K];
    settings: BlockSettings;
  };
}[BlockType];

export interface InvitationTheme {
  primaryFont: FontId;
  secondaryFont: FontId;
}

export interface Invitation {
  id: string;
  title: string;
  theme: InvitationTheme;
  blocks: InvitationBlock[];
}

/** Helper for building a new block before an id/order is assigned. */
export type NewBlockInput = {
  [K in BlockType]: { type: K; content: BlockContentMap[K] };
}[BlockType];
