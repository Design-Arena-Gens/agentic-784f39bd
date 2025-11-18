import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Backlink Navigator for IslamBuddy",
  description:
    "Plan, track, and execute high-authority backlink campaigns tailored for IslamBuddy.net.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
