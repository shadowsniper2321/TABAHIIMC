import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TABAHIMC Network | Minecraft Lifesteal Server",
  description: "Join TABAHIMC, a Java and Bedrock Minecraft Lifesteal community. Explore the server, meet the community, view ranks, and get support.",
  metadataBase: new URL("https://tabahiimc.vercel.app"),
  applicationName: "TABAHIMC Network",
  keywords: ["TABAHIMC", "Minecraft server", "Minecraft Lifesteal", "Java Minecraft", "Bedrock Minecraft", "TABAHI SMP"],
  openGraph: {
    title: "TABAHIMC Network | Minecraft Lifesteal Server",
    description: "Your world. Your allies. Your legacy. Join TABAHIMC on Java or Bedrock.",
    url: "https://tabahiimc.vercel.app",
    siteName: "TABAHIMC Network",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TABAHIMC Network",
    description: "Join the TABAHIMC Minecraft community on Java and Bedrock.",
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
