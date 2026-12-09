import type { Metadata } from "next";
import { WaitlistModalProvider } from "./context/WaitlistModalContext";
import WaitlistModal from "./components/WaitlistModal";
import { PartnerModalProvider } from "./context/PartnerModalContext";
import PartnerModal from "./components/PartnerModal";
import { barlow, figtree } from "./landing/fonts";
import Header from "./landing/Header";
import Hero from "./landing/Hero";
import HowItWorks from "./landing/HowItWorks";
import Gifts from "./landing/Gifts";
import TimeZones from "./landing/TimeZones";
import Business from "./landing/Business";
import Protection from "./landing/Protection";
import Faq from "./landing/Faq";
import FinalCall from "./landing/FinalCall";
import Footer from "./landing/Footer";
import "./landing/landing.css";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://ebun.com.ng",
  },
};

export default function Home() {
  return (
    <WaitlistModalProvider>
      <PartnerModalProvider>
        <div className={`pg ${barlow.variable} ${figtree.variable}`}>
          <Header />
          <Hero />
          <main className="lp">
            <HowItWorks />
            <Gifts />
            <TimeZones />
            <Business />
            <Protection />
            <Faq />
            <FinalCall />
            <Footer />
          </main>
        </div>
        <WaitlistModal />
        <PartnerModal />
      </PartnerModalProvider>
    </WaitlistModalProvider>
  );
}
