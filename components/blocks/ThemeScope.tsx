import type { CSSProperties, ReactNode } from "react";
import type { InvitationTheme } from "@/types/invitation";
import { getFontCssVar } from "@/lib/fonts";

export function ThemeScope({
  theme,
  children,
  className,
}: {
  theme: InvitationTheme;
  children: ReactNode;
  className?: string;
}) {
  const style = {
    "--font-display": getFontCssVar(theme.primaryFont),
    "--font-body": getFontCssVar(theme.secondaryFont),
    // Semantic palette shared by every section & decorative primitive.
    // A single, consistent set today — but any invitation-level color
    // customization added later only has to change these five values.
    "--color-background": "#FBF7F0",
    "--color-foreground": "#1C1A17",
    "--color-accent": "#B08D57",
    "--color-accent-strong": "#7A2E2E",
    "--color-muted": "#8B857C",
    "--color-border": "rgba(176,141,87,0.35)",
  } as CSSProperties;

  return (
    <div style={style} className={className}>
      {children}
    </div>
  );
}
