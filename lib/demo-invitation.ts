import type { Invitation } from "@/types/invitation";

/**
 * Fixed, hand-written (not generated) so ids are identical on server and
 * client — nothing here should ever depend on Date.now()/Math.random().
 */
export const demoInvitation: Invitation = {
  id: "demo",
  title: "Demo",
  theme: { primaryFont: "cormorant", secondaryFont: "poppins" },
  blocks: [
    {
      id: "demo-hero",
      type: "hero",
      order: 0,
      content: {
        eyebrow: "Together With Their Families",
        title: "Ahmed & Ayesha",
        subtitle: "",
        date: "18 October 2026",
        backgroundImage: "",
      },
      settings: { animation: "none" },
    },
    {
      id: "demo-envelope",
      type: "envelope",
      order: 1,
      content: {
        cardHeading: "Dear Friends & Family",
        message: "Your presence would make\nour special day even more meaningful.",
        signature: "With Love,\nAhmed & Ayesha",
        image: "",
      },
      settings: { animation: "none" },
    },
  ],
};
