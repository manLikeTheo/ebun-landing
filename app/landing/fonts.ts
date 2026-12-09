import { Barlow_Condensed, Figtree } from "next/font/google";

/** Display face for the big uppercase headings and the wordmark. */
export const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

/** Body face for everything else on the landing page. */
export const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
});
