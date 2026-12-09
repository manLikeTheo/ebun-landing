"use client";

// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
// The artwork is SVG (watercolour washes, illustrations). next/image serves SVG
// unoptimised, so plain <img> with explicit loading hints is the honest choice.
/* eslint-disable @next/next/no-img-element */
import { useSlider } from "./hooks";

export default function Protection() {
  const { v, listRef } = useSlider(5, 1, "p", false);
  return (
    <>
      <div className="row hrow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="hd" id="">
            <h2>Every gift, protected.</h2>
            <div className="hd-r"></div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
      <div className="row prrow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="prot">
            <div className="pc">
              <div className="pc-pic">
                <img
                  src="/landing/wash-8a26661f.svg"
                  alt=""
                  className="paint"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <span className="wpill2 fr" aria-hidden="true" style={{ width: `${v.ppw}px` }}></span>
                <div className="pmask">
                  <ul ref={listRef} className="plist" style={{ transform: `translateY(${v.payY})` }}>
                    <li style={{ opacity: v.po0, filter: v.pf0 }}>
                      <span>Card</span>
                    </li>
                    <li style={{ opacity: v.po1, filter: v.pf1 }}>
                      <span>Bank transfer</span>
                    </li>
                    <li style={{ opacity: v.po2, filter: v.pf2 }}>
                      <span>USSD</span>
                    </li>
                    <li style={{ opacity: v.po3, filter: v.pf3 }}>
                      <span>Paystack checkout</span>
                    </li>
                    <li style={{ opacity: v.po4, filter: v.pf4 }}>
                      <span>Naira, upfront</span>
                    </li>
                  </ul>
                </div>
              </div>
              <p>
                <b>Secure payment.</b> Paid upfront through Paystack, by card, transfer or USSD.
              </p>
            </div>
            <div className="pc">
              <div className="pc-pic">
                <img
                  src="/landing/wash-465272db.svg"
                  alt=""
                  className="paint"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="pc-art">
                  <img
                    src="/landing/art-df9b0413.svg"
                    alt="A wrapped gift seen from above, with painted stripes, a tied ribbon bow and SendEbun stamps"
                    style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <p>
                <b>Curated partners.</b> Every partner is approved before going live, starting with Perfect Menu and
                Unique Catering.
              </p>
            </div>
            <div className="pc">
              <div className="pc-pic">
                <img
                  src="/landing/wash-5fff8347.svg"
                  alt=""
                  className="paint"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="rf fr">
                  <div className="rf-row">
                    <span className="rf-dot"></span>
                    <div>
                      <b>Not redeemed in 30 days</b>
                      <span>Dinner for two</span>
                    </div>
                  </div>
                  <div className="rf-row on">
                    <span className="rf-dot">
                      <svg
                        aria-hidden="true"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                        <path d="M3 3v5h5"></path>
                      </svg>
                    </span>
                    <div>
                      <b>Refunded in full</b>
                      <span>₦18,000 back to your card</span>
                    </div>
                  </div>
                </div>
              </div>
              <p>
                <b>Refunds and real people.</b> If a voucher can’t be honoured or is never redeemed, you get your money
                back. A person answers when you need help.
              </p>
            </div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
    </>
  );
}
