import "@/app/globals.css";
import { siteConfig } from "@/lib/config/site";
import type { Metadata } from "next";
import { IBM_Plex_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import KitchenNavbar from "@/components/kitchen/KitchenNavbar";

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tunagokgoz.com"),
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`kitchen-site ${serif.variable} ${sans.variable} ${mono.variable}`}>
      <KitchenNavbar />
      <main>{children}</main>
      <footer className="k-foot-wrap">
        <div className="k-footer">
          <span>© {new Date().getFullYear()} Tuna Gökgöz</span>
          <span className="ascii" aria-hidden="true">╰──────── 🍽 ────────╯</span>
        </div>
      </footer>
    </div>
  );
}
