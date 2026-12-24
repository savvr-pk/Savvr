import type { Metadata } from "next";
import { Inter_Tight, Nothing_You_Could_Do } from "next/font/google";
import { BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });
const note = Nothing_You_Could_Do({ variable: "--font-nothing-you-could-do", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL("https://savvr.org"),
  title: "Savvr: good food for a third of the price in Lahore",
  description: "Cafés, bakeries and restaurants put the food they didn’t sell today into a Surprise Bag. Pick one up for about a third of the price. Launching in Lahore.",
  // Remove this line when the site is ready for Google.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${interTight.variable} ${note.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
