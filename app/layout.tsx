import type { Metadata } from "next";
import { fontVariableClasses, poppins } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Invitation Builder",
  description: "Build a beautiful, animated, mobile-first digital invitation in minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fontVariableClasses} ${poppins.className} font-ui antialiased`}>
        {children}
      </body>
    </html>
  );
}
