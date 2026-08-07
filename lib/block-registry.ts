import {
  Sparkles,
  Mail,
  Camera,
  CalendarDays,
  Clock,
  Timer,
  Images,
  MapPin,
  Quote as QuoteIcon,
  Heart,
  MailOpen,
  Wand2,
  Gift,
  type LucideIcon,
} from "lucide-react";
import type {
  AnimationType,
  BlockCategory,
  BlockContentMap,
  BlockType,
  InvitationBlock,
} from "@/types/invitation";
import { generateId } from "./utils";

interface BlockDefinition<K extends BlockType> {
  type: K;
  name: string;
  category: BlockCategory;
  description: string;
  icon: LucideIcon;
  defaultAnimation: AnimationType;
  defaultContent: BlockContentMap[K];
}

type BlockRegistry = { [K in BlockType]: BlockDefinition<K> };

export const BLOCK_REGISTRY: BlockRegistry = {
  hero: {
    type: "hero",
    name: "Hero",
    category: "section",
    description: "The opening moment of the invitation.",
    icon: Sparkles,
    defaultAnimation: "zoom",
    defaultContent: {
      eyebrow: "Together With Their Families",
      title: "Ahmed & Ayesha",
      subtitle: "",
      date: "18 October 2026",
      backgroundImage: "",
    },
  },
  "main-invitation": {
    type: "main-invitation",
    name: "Main Invitation",
    category: "section",
    description: "The formal invitation message.",
    icon: Mail,
    defaultAnimation: "fade",
    defaultContent: {
      heading: "You Are Cordially Invited",
      message:
        "Together with their families,\nAhmed & Ayesha request the pleasure\nof your company at their wedding.",
      names: "",
      showDecoration: true,
    },
  },
  "photo-frame": {
    type: "photo-frame",
    name: "Photo Frame",
    category: "section",
    description: "A prominent photo in a stunning frame.",
    icon: Camera,
    defaultAnimation: "slide-up",
    defaultContent: {
      image: "",
      caption: "",
      frameStyle: "arch",
    },
  },
  "event-details": {
    type: "event-details",
    name: "Event Details",
    category: "section",
    description: "One or more events with date, time and description.",
    icon: CalendarDays,
    defaultAnimation: "fade",
    defaultContent: {
      heading: "Event Details",
      events: [
        { id: "evt-1", name: "Mehndi", date: "16 October 2026", time: "7:00 PM", description: "" },
        { id: "evt-2", name: "Wedding", date: "18 October 2026", time: "8:00 PM", description: "" },
      ],
    },
  },
  "date-time": {
    type: "date-time",
    name: "Date & Time",
    category: "section",
    description: "A dedicated, elegant save-the-date moment.",
    icon: Clock,
    defaultAnimation: "zoom",
    defaultContent: {
      heading: "Save the Date",
      day: "Sunday",
      dayNumber: "18",
      month: "October 2026",
      time: "8:00 PM",
    },
  },
  countdown: {
    type: "countdown",
    name: "Countdown",
    category: "section",
    description: "A live countdown to the event.",
    icon: Timer,
    defaultAnimation: "fade",
    defaultContent: {
      heading: "Counting Down To Our Big Day",
      targetDate: "2026-10-18T20:00:00",
    },
  },
  gallery: {
    type: "gallery",
    name: "Gallery",
    category: "section",
    description: "A small photo gallery.",
    icon: Images,
    defaultAnimation: "fade",
    defaultContent: {
      images: [
        { id: "img-1", url: "", caption: "" },
        { id: "img-2", url: "", caption: "" },
      ],
      layout: "grid",
    },
  },
  venue: {
    type: "venue",
    name: "Venue",
    category: "section",
    description: "Where the event takes place, with a map link.",
    icon: MapPin,
    defaultAnimation: "slide-up",
    defaultContent: {
      name: "Pearl Continental",
      address: "Karachi, Pakistan",
      description: "",
      mapUrl: "",
    },
  },
  quote: {
    type: "quote",
    name: "Quote",
    category: "section",
    description: "A short decorative message.",
    icon: QuoteIcon,
    defaultAnimation: "fade",
    defaultContent: {
      message: "Two hearts, one beautiful journey.",
      author: "Ahmed & Ayesha",
    },
  },
  closing: {
    type: "closing",
    name: "Closing",
    category: "section",
    description: "The elegant final note of the invitation.",
    icon: Heart,
    defaultAnimation: "zoom",
    defaultContent: {
      heading: "We Can't Wait\nTo Celebrate With You",
      message: "",
      names: "Ahmed & Ayesha",
      image: "",
    },
  },
  envelope: {
    type: "envelope",
    name: "Envelope",
    category: "interactive",
    description: "Tap to open a sealed envelope and slide out a card.",
    icon: MailOpen,
    defaultAnimation: "slide-up",
    defaultContent: {
      cardHeading: "Dear Friends & Family",
      message: "Your presence would make\nour special day even more meaningful.",
      signature: "With Love,\nAhmed & Ayesha",
      image: "",
    },
  },
  "scratch-card": {
    type: "scratch-card",
    name: "Scratch Card",
    category: "interactive",
    description: "Scratch away the gold to reveal a hidden message.",
    icon: Wand2,
    defaultAnimation: "slide-up",
    defaultContent: {
      hiddenHeading: "You Found It!",
      hiddenMessage: "We're Getting Married!\n18 October 2026",
      image: "",
    },
  },
  "gift-reveal": {
    type: "gift-reveal",
    name: "Gift Reveal",
    category: "interactive",
    description: "Tap the gift box to reveal a surprise message.",
    icon: Gift,
    defaultAnimation: "slide-up",
    defaultContent: {
      heading: "A Little Surprise",
      message: "Your presence is the\ngreatest gift of all.",
      image: "",
    },
  },
};

export const BLOCK_TYPES = Object.keys(BLOCK_REGISTRY) as BlockType[];

export const SECTION_TYPES = BLOCK_TYPES.filter((t) => BLOCK_REGISTRY[t].category === "section");
export const INTERACTIVE_TYPES = BLOCK_TYPES.filter((t) => BLOCK_REGISTRY[t].category === "interactive");

function cloneContent<K extends BlockType>(content: BlockContentMap[K]): BlockContentMap[K] {
  if (typeof structuredClone === "function") {
    return structuredClone(content);
  }
  return JSON.parse(JSON.stringify(content)) as BlockContentMap[K];
}

/** Creates a brand-new block instance with a fresh id and cloned default content. */
export function createBlock(type: BlockType, order: number): InvitationBlock {
  const definition = BLOCK_REGISTRY[type];
  return {
    id: generateId(type),
    type,
    order,
    content: cloneContent(definition.defaultContent),
    settings: { animation: definition.defaultAnimation },
  } as InvitationBlock;
}
