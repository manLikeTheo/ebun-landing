"use client";

// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
// The artwork is SVG (watercolour washes, illustrations). next/image serves SVG
// unoptimised, so plain <img> with explicit loading hints is the honest choice.
/* eslint-disable @next/next/no-img-element */
import { useSlider } from "./hooks";
import { PrimaryCta } from "./Cta";

const WORDS = ["Cakes", "Spa days", "Cinema nights", "Dinners", "Treat boxes"];

export default function Hero() {
  const { v, listRef } = useSlider(WORDS.length, 2, "w", true);
  return (
    <section className="hero h10intro">
      <div className="hero-top">
        <div className="cx">
          <div
            className="cv"
            aria-hidden={"false"}
            style={{ opacity: "1", visibility: "visible", transform: "translateY(0px)", pointerEvents: "auto" }}
          >
            <h1>Small gifts. Big moments.</h1>
            <p className="sub">
              Send someone a real gift from a place they love, like dinner, a cake or a spa afternoon, with your voice
              on top. It arrives on WhatsApp as a prepaid voucher. They redeem it in store, or the shop delivers it.
            </p>
            <PrimaryCta className="cta" placement="hero" label="Send a gift" />
            <p className="hnote">
              Real gifts, not gift cards<i></i>Redeem in store or get it delivered<i></i>No app needed
            </p>
          </div>
        </div>
      </div>
      <div className="grid">
        <svg className="gsvg" aria-hidden="true" width="1440" height="1420" viewBox="0 -900 1440 1420">
          <defs>
            <linearGradient id="fadelp" gradientUnits="userSpaceOnUse" x1="0" y1="-900" x2="0" y2="0">
              <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0"></stop>
              <stop offset="0.85" stopColor="#FFFFFF" stopOpacity="1"></stop>
            </linearGradient>
            <mask id="mlp" maskUnits="userSpaceOnUse" x="-1100" y="-900" width="3640" height="1340">
              <rect x="-1100" y="-900" width="3640" height="900" fill="url(#fadelp)"></rect>
              <rect x="-1100" y="0" width="3640" height="440" fill="#FFFFFF"></rect>
            </mask>
            <linearGradient id="stublp" gradientUnits="userSpaceOnUse" x1="0" y1="-110" x2="0" y2="0">
              <stop offset="0" stopColor="#111111" stopOpacity="0"></stop>
              <stop offset="1" stopColor="#111111" stopOpacity="1"></stop>
            </linearGradient>
            <linearGradient
              id="tipglp"
              gradientUnits="userSpaceOnUse"
              x1="36"
              y1="0"
              x2="1404"
              y2="520"
              spreadMethod="repeat"
            >
              <stop offset="0" stopColor="#9FCBF9"></stop>
              <stop offset="0.25" stopColor="#E2D3FB"></stop>
              <stop offset="0.5" stopColor="#FAD4E2"></stop>
              <stop offset="0.75" stopColor="#FDE6A1"></stop>
              <stop offset="1" stopColor="#9FCBF9"></stop>
            </linearGradient>
          </defs>
          <g className="glines" mask="url(#mlp)">
            <rect x="-1000" y="0" width="1036" height="520" rx="19" fill="none"></rect>
            <rect x="36" y="0" width="456" height="520" rx="19" fill="none"></rect>
            <rect x="492" y="0" width="456" height="520" rx="19" fill="none"></rect>
            <rect x="948" y="0" width="456" height="520" rx="19" fill="none"></rect>
            <rect x="1404" y="0" width="1000" height="520" rx="19" fill="none"></rect>
            <rect x="-1000" y="-900" width="1036" height="900" rx="19" fill="none"></rect>
            <rect x="36" y="-900" width="1368" height="900" rx="19" fill="none"></rect>
            <rect x="1404" y="-900" width="1000" height="900" rx="19" fill="none"></rect>
            <path
              d="M492 -110 V-19 A19 19 0 0 1 473 0 M492 -19 A19 19 0 0 0 511 0"
              fill="none"
              stroke="url(#stublp)"
            ></path>
            <path
              d="M948 -110 V-19 A19 19 0 0 1 929 0 M948 -19 A19 19 0 0 0 967 0"
              fill="none"
              stroke="url(#stublp)"
            ></path>
          </g>
          <g className="gtips">
            <rect className="gtip gt0" x="492" y="0" width="456" height="520" rx="19" fill="none" pathLength="1"></rect>
            <rect className="gtip gt1" x="36" y="0" width="456" height="520" rx="19" fill="none" pathLength="1"></rect>
            <rect className="gtip gt2" x="948" y="0" width="456" height="520" rx="19" fill="none" pathLength="1"></rect>
          </g>
        </svg>
        <div className="tiles">
          <div className="tile t-side tL">
            <div className="mesh m1" aria-hidden="true">
              <div className="solid"></div>
              <img
                src="/landing/wash-9c3ec375.svg"
                alt=""
                className="wc"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                aria-hidden="true"
                decoding="async"
              />
              <div className="dots"></div>
              <svg aria-hidden="true" className="grain" width="100%" height="100%">
                <filter id="glp_11">
                  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11"></feTurbulence>
                  <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.07  0 0 0 0.14 0"></feColorMatrix>
                </filter>
                <rect width="100%" height="100%" filter="url(#glp_11)"></rect>
              </svg>
            </div>
            <div className="card fr">
              <div className="ccx">
                <div
                  className="cc"
                  aria-hidden={"false"}
                  style={{ opacity: "1", visibility: "visible", transform: "translateY(0px)", pointerEvents: "auto" }}
                >
                  <div className="pt">Birthday for Mum</div>
                  <div className="lb2">Voice note · 0:06</div>
                  <div className="vn">
                    <span className="play" aria-hidden="true">
                      <svg className="i-play" width="10" height="10" viewBox="0 0 10 10">
                        <path d="M2.5 1 L9 5 L2.5 9Z" fill="#FFFFFF"></path>
                      </svg>
                      <svg className="i-pause" width="10" height="10" viewBox="0 0 10 10">
                        <rect x="1.5" y="1" width="2.6" height="8" rx="0.8" fill="#FFFFFF"></rect>
                        <rect x="5.9" y="1" width="2.6" height="8" rx="0.8" fill="#FFFFFF"></rect>
                      </svg>
                    </span>
                    <div className="wv">
                      <div className="wave base" aria-hidden="true">
                        <span style={{ height: "8px" }}></span>
                        <span style={{ height: "14px" }}></span>
                        <span style={{ height: "22px" }}></span>
                        <span style={{ height: "12px" }}></span>
                        <span style={{ height: "26px" }}></span>
                        <span style={{ height: "18px" }}></span>
                        <span style={{ height: "10px" }}></span>
                        <span style={{ height: "24px" }}></span>
                        <span style={{ height: "16px" }}></span>
                        <span style={{ height: "9px" }}></span>
                        <span style={{ height: "20px" }}></span>
                        <span style={{ height: "13px" }}></span>
                        <span style={{ height: "7px" }}></span>
                        <span style={{ height: "17px" }}></span>
                        <span style={{ height: "11px" }}></span>
                        <span style={{ height: "19px" }}></span>
                        <span style={{ height: "8px" }}></span>
                        <span style={{ height: "14px" }}></span>
                      </div>
                      <div className="wave done" aria-hidden="true">
                        <span style={{ height: "8px" }}></span>
                        <span style={{ height: "14px" }}></span>
                        <span style={{ height: "22px" }}></span>
                        <span style={{ height: "12px" }}></span>
                        <span style={{ height: "26px" }}></span>
                        <span style={{ height: "18px" }}></span>
                        <span style={{ height: "10px" }}></span>
                        <span style={{ height: "24px" }}></span>
                        <span style={{ height: "16px" }}></span>
                        <span style={{ height: "9px" }}></span>
                        <span style={{ height: "20px" }}></span>
                        <span style={{ height: "13px" }}></span>
                        <span style={{ height: "7px" }}></span>
                        <span style={{ height: "17px" }}></span>
                        <span style={{ height: "11px" }}></span>
                        <span style={{ height: "19px" }}></span>
                        <span style={{ height: "8px" }}></span>
                        <span style={{ height: "14px" }}></span>
                      </div>
                    </div>
                  </div>
                  <span className="pill wide" aria-hidden="true">
                    Choose a gift
                  </span>
                </div>
              </div>
            </div>
            <button type="button" className="pz fr" onClick={v.togglePause} aria-label={v.pzLabel}>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
                <g className="pz-i" style={{ opacity: v.pzPO }}>
                  <rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="#111111"></rect>
                  <rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="#111111"></rect>
                </g>
                <path className="pz-i" style={{ opacity: v.pzYO }} d="M3 1.5 L10.5 6 L3 10.5Z" fill="#111111"></path>
              </svg>
            </button>
          </div>
          <div className="tile t-mid">
            <div className="mesh m2" aria-hidden="true">
              <div className="solid"></div>
              <img
                src="/landing/wash-73f2292b.svg"
                alt=""
                className="wc"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                aria-hidden="true"
                decoding="async"
              />
              <div className="dots"></div>
              <svg aria-hidden="true" className="grain" width="100%" height="100%">
                <filter id="glp_12">
                  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="12"></feTurbulence>
                  <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.07  0 0 0 0.14 0"></feColorMatrix>
                </filter>
                <rect width="100%" height="100%" filter="url(#glp_12)"></rect>
              </svg>
            </div>
            <div className="mid-in">
              <div className="art" style={{ opacity: "1" }}>
                <img
                  src="/landing/art-c7cb12d4.svg"
                  alt="A stack of wrapped gifts with ribbon bows and a SendEbun to/from stamp"
                  style={{ display: "block", height: "100%", width: "auto", overflow: "visible" }}
                  decoding="async"
                />
              </div>
            </div>
          </div>
          <div className="tile t-side tR">
            <div className="mesh m3" aria-hidden="true">
              <div className="solid"></div>
              <img
                src="/landing/wash-c0a1d9a2.svg"
                alt=""
                className="wc"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                aria-hidden="true"
                decoding="async"
              />
              <div className="dots"></div>
              <svg aria-hidden="true" className="grain" width="100%" height="100%">
                <filter id="glp_13">
                  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="13"></feTurbulence>
                  <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.07  0 0 0 0.14 0"></feColorMatrix>
                </filter>
                <rect width="100%" height="100%" filter="url(#glp_13)"></rect>
              </svg>
            </div>
            <div className="wmask">
              <span className="wpill fr" aria-hidden="true" style={{ width: `${v.pillW}px` }}></span>
              <div className="wtrack" style={{ transform: `translateY(${v.wY})` }}>
                <ul
                  ref={listRef}
                  className="words"
                  aria-label="What you can send"
                  aria-hidden={"false"}
                  style={{ opacity: "1", visibility: "visible" }}
                >
                  <li style={{ opacity: v.wo0, filter: v.wf0 }}>
                    <span>Cakes</span>
                  </li>
                  <li style={{ opacity: v.wo1, filter: v.wf1 }}>
                    <span>Spa days</span>
                  </li>
                  <li style={{ opacity: v.wo2, filter: v.wf2 }}>
                    <span>Cinema nights</span>
                  </li>
                  <li style={{ opacity: v.wo3, filter: v.wf3 }}>
                    <span>Dinners</span>
                  </li>
                  <li style={{ opacity: v.wo4, filter: v.wf4 }}>
                    <span>Treat boxes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
