"use client";

// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
import { useAccordion } from "./hooks";
import { whatsAppChatUrl } from "@/lib/links";

export default function Faq() {
  const v = useAccordion(7);
  return (
    <div className="row fqrow">
      <div className="gl" aria-hidden="true"></div>
      <div className="m ">
        <div className="faq" id="faq">
          <div className="faq-l">
            <h2>
              Good questions.
              <br />
              Straight answers.
            </h2>
            <p>
              Something else on your mind?{" "}
              <a href={whatsAppChatUrl()} target="_blank" rel="noopener noreferrer">
                Ask us on WhatsApp.
              </a>
            </p>
          </div>
          <div className="faq-r">
            <div className="fq">
              <button type="button" className="fq-q" onClick={v.fq0} aria-expanded={v.fqE0}>
                <span>Is this a gift card?</span>
                <i style={{ transform: `rotate(${v.fqR0})` }}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                </i>
              </button>
              <div className="fq-a" style={{ gridTemplateRows: v.fqH0 }}>
                <div>
                  <p>
                    No. A gift card is an amount they still have to spend. With SendEbun you pick the exact gift, and
                    it’s prepaid at the partner. The voucher is just how it reaches them.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq">
              <button type="button" className="fq-q" onClick={v.fq1} aria-expanded={v.fqE1}>
                <span>What does the person actually receive?</span>
                <i style={{ transform: `rotate(${v.fqR1})` }}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                </i>
              </button>
              <div className="fq-a" style={{ gridTemplateRows: v.fqH1 }}>
                <div>
                  <p>
                    A WhatsApp link. They open it, hear your message, see their gift and get a one-time code to redeem
                    it at the shop or venue. If you added an address, the shop delivers it instead.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq">
              <button type="button" className="fq-q" onClick={v.fq2} aria-expanded={v.fqE2}>
                <span>How much does it cost?</span>
                <i style={{ transform: `rotate(${v.fqR2})` }}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                </i>
              </button>
              <div className="fq-a" style={{ gridTemplateRows: v.fqH2 }}>
                <div>
                  <p>The shop’s price plus a small service fee, shown before you pay. No subscriptions.</p>
                </div>
              </div>
            </div>
            <div className="fq">
              <button type="button" className="fq-q" onClick={v.fq3} aria-expanded={v.fqE3}>
                <span>Do I need their address?</span>
                <i style={{ transform: `rotate(${v.fqR3})` }}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                </i>
              </button>
              <div className="fq-a" style={{ gridTemplateRows: v.fqH3 }}>
                <div>
                  <p>
                    No. Most gifts are redeemed in store with a one-time code. If the shop delivers and you know their
                    address, add it when you send. Delivery is already in the price.
                  </p>
                </div>
              </div>
            </div>
            <div className="fq">
              <button type="button" className="fq-q" onClick={v.fq4} aria-expanded={v.fqE4}>
                <span>What if they never redeem it?</span>
                <i style={{ transform: `rotate(${v.fqR4})` }}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                </i>
              </button>
              <div className="fq-a" style={{ gridTemplateRows: v.fqH4 }}>
                <div>
                  <p>You get a full refund. The same if a partner can’t honour the voucher.</p>
                </div>
              </div>
            </div>
            <div className="fq">
              <button type="button" className="fq-q" onClick={v.fq5} aria-expanded={v.fqE5}>
                <span>Where can gifts be redeemed?</span>
                <i style={{ transform: `rotate(${v.fqR5})` }}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                </i>
              </button>
              <div className="fq-a" style={{ gridTemplateRows: v.fqH5 }}>
                <div>
                  <p>At partner shops and venues in our launch cities. We’re adding cities one at a time.</p>
                </div>
              </div>
            </div>
            <div className="fq">
              <button type="button" className="fq-q" onClick={v.fq6} aria-expanded={v.fqE6}>
                <span>Can my business reward staff or customers?</span>
                <i style={{ transform: `rotate(${v.fqR6})` }}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                </i>
              </button>
              <div className="fq-a" style={{ gridTemplateRows: v.fqH6 }}>
                <div>
                  <p>
                    Yes. Issue gifts to a whole list at once, track who opened and who redeemed, and get unredeemed
                    vouchers credited back.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="gr" aria-hidden="true"></div>
    </div>
  );
}
