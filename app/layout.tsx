import type { Metadata } from "next";
import localFont from "next/font/local";
import "../brand/tokens.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

// Self-hosted (OFL variable fonts) so builds never depend on reaching Google Fonts.
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-wght.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans-wght.woff2", weight: "100 1000", style: "normal" },
    { path: "./fonts/dm-sans-wght-italic.woff2", weight: "100 1000", style: "italic" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

// Title leads with the tagline: this is what WhatsApp and Instagram show
// when someone shares the link. The legal name stays in the description
// (and the footer) for business verification.
const TITLE = "SendEbun — Gift like you're there";
const DESCRIPTION =
  "Send a real gift from a place they love, like dinner, a cake or a spa afternoon, with your voice on top. It arrives on WhatsApp as a prepaid voucher: they redeem it in store, or the shop delivers it. A product of TadecLabs Innovations, registered in Nigeria.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ebun.com.ng"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "SendEbun",
    url: "https://ebun.com.ng",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SendEbun — Gift like you're there" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        {/* Page views only, no cookies. Turn on Web Analytics in the Vercel project for data to appear. */}
        <Analytics />
      </body>
    </html>
  );
}
