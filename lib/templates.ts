import { createBlock } from "./block-registry";
import type { BlockType, Invitation } from "@/types/invitation";
import { generateId } from "./utils";

export interface InvitationTemplate {
  id: string;
  name: string;
  description: string;
  blockTypes: BlockType[];
}

/**
 * A template is just an ordered list of block types. New templates can be
 * added here later without touching the editor or renderer.
 */
export const TEMPLATES: InvitationTemplate[] = [
  {
    id: "classic-wedding",
    name: "Classic Wedding",
    description: "Hero, invitation note, envelope, events, photo, gallery, venue and a closing.",
    blockTypes: [
      "hero",
      "main-invitation",
      "envelope",
      "event-details",
      "photo-frame",
      "countdown",
      "gallery",
      "venue",
      "closing",
    ],
  },
];

export function getTemplate(id: string): InvitationTemplate {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

export function createInvitationFromTemplate(template: InvitationTemplate, title: string): Invitation {
  return {
    id: generateId("inv"),
    title,
    theme: { primaryFont: "cormorant", secondaryFont: "poppins" },
    blocks: template.blockTypes.map((type, index) => createBlock(type, index)),
  };
}

export function createBlankInvitation(title: string): Invitation {
  return {
    id: generateId("inv"),
    title,
    theme: { primaryFont: "cormorant", secondaryFont: "poppins" },
    blocks: [],
  };
}
