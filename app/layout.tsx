import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TABAHIMC Network | Minecraft Lifesteal",
  description: "Join TABAHIMC Network — a Minecraft community built for adventure, competition, and unforgettable moments. Java and Bedrock supported.",
  metadataBase: new URL("https://tabahimc.vercel.app"),
  openGraph: {
    title: "TABAHIMC Network",
    description: "Your next Minecraft adventure starts here.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
