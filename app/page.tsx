import type { Metadata } from "next";
import { WaitlistModalProvider } from "./context/WaitlistModalContext";
import WaitlistModal from "./components/WaitlistModal";
import { PartnerModalProvider } from "./context/PartnerModalContext";
import PartnerModal from "./components/PartnerModal";
import { figtree, jakarta, yellowtail } from "./home/fonts";
import Landing from "./home/Landing";
import "./home/home.css";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://ebun.com.ng",
  },
};

export default function Home() {
  return (
    <WaitlistModalProvider>
      <PartnerModalProvider>
        <main id="top" className={`${jakarta.variable} ${yellowtail.variable} ${figtree.variable}`}>
          <Landing />
        </main>
        <WaitlistModal />
        <PartnerModal />
      </PartnerModalProvider>
    </WaitlistModalProvider>
  );
}
