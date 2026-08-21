import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { FavoritesProvider } from "@/components/favorites-provider";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Local Business Directory",
  description: "Live map-powered local business search using OpenStreetMap data.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[radial-gradient(circle_at_top,_rgba(167,139,250,0.18),transparent_30%),linear-gradient(180deg,#f8fafc_0%,#f5f3ff_100%)] text-slate-900">
        <FavoritesProvider>
          <SiteHeader />
          <main>{children}</main>
        </FavoritesProvider>
      </body>
    </html>
  );
}
