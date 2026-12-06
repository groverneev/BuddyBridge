import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://buddybridge.us"),
  title: "BuddyBridge — Friendly Help from Local Volunteers",
  description:
    "Connect with trusted teen volunteers in your community for help with everyday tasks like tech setup, household chores, and companionship.",
  applicationName: "BuddyBridge",
  openGraph: {
    siteName: "BuddyBridge",
    type: "website",
    locale: "en_US",
    images: [{ url: "/HomepagePicture.png", alt: "A BuddyBridge teen volunteer helping a senior neighbor" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${figtree.variable} ${newsreader.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
