"use client";

// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
// The artwork is SVG (watercolour washes, illustrations). next/image serves SVG
// unoptimised, so plain <img> with explicit loading hints is the honest choice.
/* eslint-disable @next/next/no-img-element */
import { useTabs } from "./hooks";
import { PrimaryCta } from "./Cta";

export default function TimeZones() {
  const v = useTabs(3);
  return (
    <>
      <div className="row hrow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="hd" id="">
            <h2>
              Different time zone.
              <br />
              Same birthday.
            </h2>
            <div className="hd-r">
              <p className="hd-d">
                <b>Miles away, still part of the day.</b> Send it from Toronto at bedtime. They open it at breakfast
                back home.
              </p>
              <PrimaryCta className="pillbtn" placement="diaspora" />
            </div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
      <div className="row trow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="tabs3">
            <div className="tl">
              <button type="button" className="tab" onClick={v.tab0} style={{ color: v.tabC0 }}>
                Send on your time
              </button>
              <button type="button" className="tab" onClick={v.tab1} style={{ color: v.tabC1 }}>
                Pay in naira, upfront
              </button>
              <button type="button" className="tab" onClick={v.tab2} style={{ color: v.tabC2 }}>
                In store, or delivered
              </button>
            </div>
            <div className="tmid">
              <div className="tzpic">
                <img
                  src="/landing/wash-dfe2bdf6.svg"
                  alt=""
                  className="paint"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="tz fr">
                  <div className="tz-r">
                    <span className="tz-l">YOU · TORONTO</span>
                    <b>11:40 PM</b>
                    <span className="tz-s">Sending before bed</span>
                  </div>
                  <div className="tz-mid">
                    <i></i>
                    <span>The link waits</span>
                    <i></i>
                  </div>
                  <div className="tz-r">
                    <span className="tz-l">THEM · NIGERIA</span>
                    <b>7:00 AM</b>
                    <span className="tz-s">Opening it at breakfast</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="tdx">
              <p className="tab-d" style={{ opacity: v.tabO0, visibility: v.tabV0 }}>
                <b>Send it before bed or on your lunch break.</b> The link waits. They open it whenever they’re ready.
              </p>
              <p className="tab-d" style={{ opacity: v.tabO1, visibility: v.tabV1 }}>
                <b>Paid securely through Paystack</b> from any card, with the fee shown before you pay.
              </p>
              <p className="tab-d" style={{ opacity: v.tabO2, visibility: v.tabV2 }}>
                <b>Nobody runs errands.</b> They show their code at the counter, or the shop delivers if you added an
                address.
              </p>
            </div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
    </>
  );
}
