/**
 * Copy and imagery for the two versions of the page. The Personal / For
 * business switch at the top of the hero swaps every list here at once,
 * the way fluz.app swaps its Personal and Business pages.
 */

export type Mode = "personal" | "business";

const img = (name: string) => `/home/${name}.webp`;

export const PH = {
  spa: img("ph-spa"),
  hero: img("ph-hero"),
  man: img("ph-man"),
  kraft: img("ph-kraft"),
  offer: img("ph-offer"),
  voice: img("ph-voice"),
  office: img("ph-officeman"),
  team: img("ph-team"),
  cheer: img("ph-cheer"),
  cake: img("ph-cake"),
};

export const ST = {
  stack: img("st-stack"),
  cake: img("st-cake"),
  phone: img("st-phone"),
  spa: img("st-spa"),
  door: img("st-door"),
  ribbon: img("st-ribbon"),
  top: img("st-topgift"),
  iso: img("st-iso"),
  basket: img("cut-basket"),
  cakeCut: img("cut-cake"),
};

/** One rotating hero theme: the hand-written word plus the photos and stickers around it. */
export type Theme = {
  word: string;
  a1: string;
  a1p: string;
  l1: string;
  o1: string;
  o2: string;
  a2: string;
  a2p: string;
  l2: string;
};

export type Copy = {
  navCta: string;
  heroWord: string;
  heroSub: string;
  themes: Theme[];
  s2Word: string;
  s2PhoneTitle: string;
  s2PhoneSub: string;
  bubbles: { t: string; x: string; y: string; s: string; bg: string; c: string; dashed?: boolean }[];
  typed: string;
  s3Stickers: [string, string];
  steps: { h: string; p: string }[];
  s4Head: string;
  s4Lead: string;
  fears: { tab: string; q: string; a: string; bg: string; img: string; ip: string; st: string }[];
  s5Head: [string, string];
  s5Cap: string;
  pills: string[];
  s6Words: [string, string];
  s6Script: string;
  s6PhoneTitle: string;
  s6Alt: string;
  timeline: { b: string; s: string; bg: string }[];
  s6Chips: [string, string];
  s6Body: string;
  s7Script: string;
  occasions: { t: string; img: string }[];
  faqs: { q: string; a: string }[];
};

export const PERSONAL: Copy = {
  navCta: "Send a gift",
  heroWord: "Gift",
  heroSub: "Gifting, without the guesswork.",
  themes: [
    { word: "spa day", a1: PH.spa, a1p: "50% 30%", l1: "Spa afternoon", o1: ST.spa, o2: ST.iso, a2: PH.man, a2p: "50% 28%", l2: "Voice note" },
    { word: "birthday", a1: PH.cake, a1p: "60% 24%", l1: "Birthday cake", o1: ST.cake, o2: ST.stack, a2: PH.hero, a2p: "50% 32%", l2: "From Tolu" },
    { word: "thank-you", a1: PH.kraft, a1p: "55% 30%", l1: "Gift package", o1: ST.ribbon, o2: ST.top, a2: PH.office, a2p: "30% 25%", l2: "Video message" },
    { word: "new baby", a1: PH.offer, a1p: "50% 30%", l1: "Care pack", o1: ST.door, o2: ST.basket, a2: PH.voice, a2p: "68% 42%", l2: "Voice note" },
  ],
  s2Word: "Person.",
  s2PhoneTitle: "A gift for every kind of person.",
  s2PhoneSub: "From checked partners",
  bubbles: [
    { t: "Spas", x: "-1%", y: "-20px", s: "230px", bg: "#03432A", c: "#FFFFFF" },
    { t: "Flowers", x: "13%", y: "120px", s: "150px", bg: "#FBD9E1", c: "#03432A" },
    { t: "Gift boxes", x: "15%", y: "-10px", s: "170px", bg: "#F9A602", c: "#03432A", dashed: true },
    { t: "New mum care", x: "27%", y: "40px", s: "200px", bg: "#D9EAFB", c: "#03432A", dashed: true },
    { t: "Care packs", x: "59%", y: "30px", s: "200px", bg: "#E4DBFB", c: "#03432A", dashed: true },
    { t: "Experiences", x: "72.5%", y: "-26px", s: "190px", bg: "#7EE3A0", c: "#03432A" },
    { t: "Date nights", x: "74%", y: "150px", s: "140px", bg: "#FFFFFF", c: "#03432A" },
    { t: "Pamper sets", x: "86%", y: "10px", s: "220px", bg: "#FFE3C9", c: "#03432A" },
  ],
  typed: "Spa afternoon for Mum",
  s3Stickers: [ST.spa, ST.cakeCut],
  steps: [
    { h: "Choose a gift", p: "A specific gift from a checked partner, not an amount." },
    { h: "Personalize it, then pay", p: "Personalize it by voice or video. Then pay." },
    { h: "They open it on WhatsApp", p: "No app to download. The code works only for them." },
    { h: "They redeem it", p: "A one-time code at the partner, or the shop delivers if you added an address." },
  ],
  s4Head: "Everything that used to go wrong,",
  s4Lead: "Pick a worry. Here’s how SendEbun takes care of it.",
  fears: [
    { tab: "Vendor went quiet", q: "The vendor stopped replying.", a: "Partners are checked, and paid only after the gift is redeemed.", bg: "#FBD9E1", img: PH.spa, ip: "50% 30%", st: ST.phone },
    { tab: "Did it arrive?", q: "Did it even get there?", a: "They open it on WhatsApp and redeem it with their own code.", bg: "#D9EAFB", img: PH.hero, ip: "50% 32%", st: ST.door },
    { tab: "Never used", q: "They never used it.", a: "Not redeemed in 30 days? You get your money back.", bg: "#FFF0C2", img: PH.cake, ip: "60% 24%", st: ST.top },
    { tab: "Someone else claimed it", q: "Someone else claimed it.", a: "Each code works once, at that partner only.", bg: "#E4DBFB", img: PH.man, ip: "50% 28%", st: ST.stack },
  ],
  s5Head: ["How we keep", "it safe."],
  s5Cap: "You pay once. The partner is paid only after the gift is redeemed.",
  pills: ["Checked partners", "Paid once, held safely", "One-time codes", "Money back in 30 days"],
  s6Words: ["Same", "Birthday."],
  s6Script: "different time zone,",
  s6PhoneTitle: "Gift for Mum",
  s6Alt: "A phone timeline: sent at bedtime from abroad, opened at breakfast back home, voice note played, redeemed at TM Spa",
  timeline: [
    { b: "Sent at bedtime", s: "From Tolu, abroad", bg: "#EEF3FF" },
    { b: "Opened at breakfast", s: "Back home, on WhatsApp", bg: "#FFF0C2" },
    { b: "Voice note played", s: "Happy birthday, Mum", bg: "#FBD9E1" },
    { b: "Redeemed at TM Spa", s: "One-time code used", bg: "#DDF3E2" },
  ],
  s6Chips: ["Sent at bedtime", "Opened at breakfast"],
  s6Body: "Abroad? Send it at bedtime where you are. They open it at breakfast back home.",
  s7Script: "for every kind of person",
  occasions: [
    { t: "Birthday", img: ST.cake },
    { t: "Thank you", img: ST.ribbon },
    { t: "New baby", img: ST.door },
    { t: "Get well", img: ST.spa },
    { t: "Anniversary", img: ST.top },
    { t: "Congratulations", img: ST.iso },
    { t: "Just because", img: ST.stack },
    { t: "Team rewards", img: ST.phone },
  ],
  faqs: [
    { q: "How do you choose partners?", a: "We check every partner ourselves before they can sell on SendEbun, from spas to experience studios." },
    { q: "When does the partner get paid?", a: "Only after your gift is redeemed. Until then, your money is held safely." },
    { q: "What if something goes wrong?", a: "Message us on WhatsApp and a real person answers. If the gift isn’t redeemed in 30 days, you get your money back." },
    { q: "Is this a gift card?", a: "No. You pick the exact gift. The voucher is just how it travels to them." },
    { q: "How much does it cost?", a: "The gift’s price plus a small service fee. You see the total before you pay." },
    { q: "Do I need their address?", a: "No. They open it on WhatsApp. Add an address only if you want the shop to deliver." },
    { q: "Can my business reward staff or customers?", a: "Yes. Switch to For business at the top of the page to see how." },
  ],
};

export const BUSINESS: Copy = {
  navCta: "Start for your team",
  heroWord: "Gifts",
  heroSub: "Team gifts, without the guesswork.",
  themes: [
    { word: "team", a1: PH.team, a1p: "50% 38%", l1: "Spa afternoon", o1: ST.iso, o2: ST.spa, a2: PH.cheer, a2p: "48% 40%", l2: "Voice note" },
    { word: "client", a1: PH.office, a1p: "30% 25%", l1: "Gift package", o1: ST.ribbon, o2: ST.basket, a2: PH.man, a2p: "50% 28%", l2: "Video message" },
    { word: "staff", a1: PH.cheer, a1p: "48% 40%", l1: "Cake", o1: ST.cake, o2: ST.top, a2: PH.hero, a2p: "50% 32%", l2: "Voice note" },
  ],
  s2Word: "Team.",
  s2PhoneTitle: "Rewards your people will use.",
  s2PhoneSub: "Same checked partners, for your team",
  bubbles: [
    { t: "Staff", x: "-1%", y: "-20px", s: "230px", bg: "#03432A", c: "#FFFFFF" },
    { t: "Clients", x: "13%", y: "120px", s: "150px", bg: "#FBD9E1", c: "#03432A" },
    { t: "Partners", x: "15%", y: "-10px", s: "170px", bg: "#F9A602", c: "#03432A" },
    { t: "Customers", x: "27%", y: "40px", s: "200px", bg: "#D9EAFB", c: "#03432A" },
    { t: "Campaigns", x: "59%", y: "30px", s: "200px", bg: "#E4DBFB", c: "#03432A" },
    { t: "Events", x: "72.5%", y: "-26px", s: "190px", bg: "#7EE3A0", c: "#03432A" },
    { t: "New hires", x: "74%", y: "150px", s: "140px", bg: "#FFFFFF", c: "#03432A" },
    { t: "Team wins", x: "86%", y: "10px", s: "220px", bg: "#FFE3C9", c: "#03432A" },
  ],
  typed: "End-of-year thank-you for the team",
  s3Stickers: [ST.iso, ST.basket],
  steps: [
    { h: "Choose the gifts", p: "Real gifts from checked partners, not a gift-card balance." },
    { h: "Add your people", p: "Staff, clients or partners, each with their own gift." },
    { h: "Personalize it, then pay", p: "Personalize it by voice or video. One invoice for everything." },
    { h: "Track every gift", p: "Sent, opened, redeemed. Unredeemed value comes back to you." },
  ],
  s4Head: "Everything that made team gifting a headache,",
  s4Lead: "Pick a headache. Here’s how SendEbun takes care of it.",
  fears: [
    { tab: "Ten invoices", q: "Ten vendors, ten invoices.", a: "One invoice for every gift, ready for your finance team.", bg: "#FBD9E1", img: PH.office, ip: "30% 25%", st: ST.top },
    { tab: "No paper trail", q: "We can’t prove who got what.", a: "A record of every gift: sent, opened, redeemed.", bg: "#D9EAFB", img: PH.team, ip: "50% 38%", st: ST.phone },
    { tab: "Unused gift cards", q: "Half the gift cards never get used.", a: "Unredeemed value is credited back to you.", bg: "#FFF0C2", img: PH.cheer, ip: "48% 40%", st: ST.iso },
    { tab: "Unknown vendors", q: "Who is this vendor, anyway?", a: "Every partner is checked, and paid only after redemption.", bg: "#E4DBFB", img: PH.spa, ip: "50% 30%", st: ST.spa },
  ],
  s5Head: ["Trust you can hand", "to finance."],
  s5Cap: "Every gift accounted for, from the invoice to the last redemption.",
  pills: ["One invoice", "Every gift tracked", "Unredeemed value back", "Checked partners"],
  s6Words: ["Every", "Gift."],
  s6Script: "tracked,",
  s6PhoneTitle: "Staff thank-you · gift record",
  s6Alt: "A phone gift record: redeemed, opened, sent, and unredeemed value credited back",
  timeline: [
    { b: "Spa afternoon · Ops lead", s: "Redeemed", bg: "#DDF3E2" },
    { b: "Gift package · Sales team", s: "Opened", bg: "#EEF3FF" },
    { b: "Cake · New hire", s: "Sent", bg: "#FFF0C2" },
    { b: "Not redeemed in 30 days", s: "Credited back", bg: "#FBD9E1" },
  ],
  s6Chips: ["Redeemed", "Credited back"],
  s6Body: "A record of every gift: sent, opened, redeemed. Unredeemed value credited back.",
  s7Script: "for every kind of team",
  occasions: [
    { t: "Staff birthdays", img: ST.cake },
    { t: "Work anniversaries", img: ST.top },
    { t: "Client thank-yous", img: ST.ribbon },
    { t: "End of year", img: ST.iso },
    { t: "Welcome gifts", img: ST.stack },
    { t: "Team wins", img: ST.spa },
  ],
  faqs: [
    { q: "How do you choose partners?", a: "We check every partner ourselves before they can sell on SendEbun, from spas to experience studios." },
    { q: "When does the partner get paid?", a: "Only after each gift is redeemed. Until then, the money is held safely." },
    { q: "How are we invoiced?", a: "One invoice for every gift in the campaign." },
    { q: "What happens to gifts nobody uses?", a: "Unredeemed value is credited back to you." },
    { q: "Can we see who opened and redeemed?", a: "Yes. Every gift is tracked: sent, opened, redeemed." },
    { q: "Is this a gift card?", a: "No. Your people get a specific gift from a checked partner. The voucher is how it travels." },
  ],
};

export const STEP_BG = ["#FBD9E1", "#D9EAFB", "#FFF0C2", "#E4DBFB"];
export const PILL_BG = ["#FBD9E1", "#D9EAFB", "#E4DBFB", "#FFF0C2"];
export const OCC_BG = ["#FFF0C2", "#FBD9E1", "#D9EAFB", "#E4DBFB", "#DDF3E2", "#FFE3C9", "#F3E8D6", "#FFFFFF"];
