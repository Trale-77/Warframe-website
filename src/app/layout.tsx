import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: {
    default: "Warframe Database — Items, Builds & More",
    template: "%s | Warframe Database",
  },
  description:
    "The most comprehensive Warframe database. Browse every item, Warframe, weapon, mod, and top builds for every frame and weapon.",
  keywords: ["Warframe", "builds", "items", "mods", "weapons", "warframes"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <footer className="border-t border-warframe-border bg-warframe-darker mt-16">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center text-warframe-muted text-sm">
            <p>
              Warframe Database — Community Fan Site. Warframe and all related
              assets are property of Digital Extremes.
            </p>
            <p className="mt-1">
              Item data sourced from{" "}
              <span className="text-warframe-gold">warframe-items</span> community
              package.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
