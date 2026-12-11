import localFont from "next/font/local";

/**
 * Display face for the giant headlines. Self-hosted (Plus Jakarta Sans 800,
 * OFL) so the build never depends on reaching Google Fonts.
 */
export const jakarta = localFont({
  src: [{ path: "./fonts/plus-jakarta-sans-800.woff2", weight: "800", style: "normal" }],
  variable: "--font-jakarta",
  display: "swap",
});

/** The hand-written word (Yellowtail, OFL). Self-hosted for the same reason. */
export const yellowtail = localFont({
  src: [{ path: "./fonts/yellowtail-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-yellowtail",
  display: "swap",
});

/** Body face for everything else on the landing page. */
export const figtree = localFont({
  src: [{ path: "./fonts/figtree-wght.woff2", weight: "300 900", style: "normal" }],
  variable: "--font-figtree",
  display: "swap",
});
