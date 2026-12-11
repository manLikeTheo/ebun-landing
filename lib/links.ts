import { businessDetails } from "./business-details";

/**
 * Where the landing page sends people into the product.
 *
 * NEXT_PUBLIC_ values are fixed at build time on Vercel: change one,
 * then redeploy.
 */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://app.ebun.com.ng").replace(/\/+$/, "");

/** UTM-tagged so the app's analytics can tell which button brought someone in. */
export function sendUrl(placement: "hero" | "navbar" | "footer" | "final_cta" | "weddings"): string {
  return `${APP_URL}/send?utm_source=landing&utm_medium=web&utm_content=${placement}`;
}

export const SEND_URL = sendUrl("hero");

/**
 * The app's front door: the launcher, where a visitor picks who the gift
 * is for (someone, an event, a team). The page's general "start" buttons
 * go here; a section about one use-case links straight into that flow.
 */
export type AppPlacement = "hero" | "navbar" | "final_cta" | "footer" | "gifts" | "diaspora";

export function appUrl(placement: AppPlacement): string {
  return `${APP_URL}/?utm_source=landing&utm_medium=web&utm_content=${placement}`;
}

/** "Planning your own?" — straight into creating an event gift page. */
export function eventStartUrl(placement: "weddings" = "weddings"): string {
  return `${APP_URL}/events/new?utm_source=landing&utm_medium=web&utm_content=${placement}`;
}

/**
 * Whether the public can send real gifts yet. Until Paystack is live,
 * "Send a gift" would take a stranger's card to a test checkout, so the
 * page keeps "Join Early Access" as its main button.
 *
 * The page now also opens by itself at LAUNCH_AT (lib/launch.ts). This
 * flag remains the manual override: set NEXT_PUBLIC_APP_OPEN=true on
 * Vercel (and redeploy) to open early, or after launch so the very first
 * paint already shows the live buttons. Read it through useLaunched(),
 * never directly in a component.
 */
export const APP_OPEN = process.env.NEXT_PUBLIC_APP_OPEN === "true";

/**
 * Whether "Become a partner" goes to the app's online sign-up
 * (/partners/join). Set NEXT_PUBLIC_PARTNER_SIGNUP=true on Vercel, and
 * redeploy, only once the app has PARTNER_SELF_SERVE=true: until then
 * that page is a 404, so the button keeps opening the partner form here.
 */
export const PARTNER_SIGNUP_OPEN = process.env.NEXT_PUBLIC_PARTNER_SIGNUP === "true";

export function partnerJoinUrl(placement: "navbar" | "menu" | "footer"): string {
  return `${APP_URL}/partners/join?utm_source=landing&utm_medium=web&utm_content=${placement}`;
}

/**
 * "Become a vendor" opens a WhatsApp chat with SendEbun, the message
 * already written. While vendors are signed one by one, a conversation
 * converts better than a form — and it lands where the vendor's private
 * setup link is sent next anyway.
 */
export function vendorWhatsAppUrl(): string {
  const digits = businessDetails.phone.replace(/\D/g, "");
  const text = [
    "Hi SendEbun, I'd like to become a partner.",
    "",
    "Business name: ",
    "Area / address: ",
    "What we offer (experiences, pampering, gift packages…): ",
  ].join("\n");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * "Start your company's gifts" — the app's self-serve signup. A company
 * fills in four fields and gets its private campaign link by email;
 * nobody from SendEbun has to be awake. Open independently of the
 * consumer launch: company campaigns are live and take real payments.
 */
export function companyStartUrl(placement: "corporate" | "navbar" = "corporate"): string {
  return `${APP_URL}/company/start?utm_source=landing&utm_medium=web&utm_content=${placement}`;
}

/**
 * "Book a December campaign" opens an email to SendEbun, pre-filled with
 * what we need to quote. Email rather than WhatsApp: HR and procurement
 * buyers forward and file these, and need a trail for approvals.
 */
export function corporateEnquiryUrl(): string {
  const subject = "December gifting campaign — enquiry";
  const body = [
    "Hi SendEbun,",
    "",
    "We'd like to plan a gifting campaign for December.",
    "",
    "Company: ",
    "Number of people: ",
    "Budget per person (₦): ",
    "Preferred date: ",
    "Contact phone: ",
  ].join("\n");
  return `mailto:${businessDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * General "chat with us" link for the footer. The greeting assumes the most
 * likely (and most valuable) reason to message: wanting to send a gift. It
 * opens a sales conversation instead of a support ticket, and still reads
 * fine if they actually have a question.
 */
export function whatsAppChatUrl(): string {
  const digits = businessDetails.phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent("Hi SendEbun! 👋 I'd like to send a gift to someone special. Can you help me choose?")}`;
}
