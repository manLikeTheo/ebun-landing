"use client";

// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
// The artwork is SVG (watercolour washes, illustrations). next/image serves SVG
// unoptimised, so plain <img> with explicit loading hints is the honest choice.
/* eslint-disable @next/next/no-img-element */
import { useHowItWorks } from "./hooks";

export default function HowItWorks() {
  const v = useHowItWorks();
  return (
    <>
      <div className="row hrow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="hd" id="how">
            <h2>
              Your part is quick.
              <br />
              Theirs is the good part.
            </h2>
            <div className="hd-r">
              <p className="hd-d">
                <b>The thought is yours. The rest is ours.</b> You pick the exact gift, so they don’t have to. It
                reaches them as a prepaid voucher.
              </p>
            </div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
      <div className="row srow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m stagecell sf">
          <div className="stage">
            <img
              src="/landing/wash-dc4c6362.svg"
              alt=""
              className="paint"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <div className="chips fr">
              <span>See the gifts</span>
              <i></i>
              <span>
                How a reveal works{" "}
                <svg
                  aria-hidden="true"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </span>
            </div>
            <div className="phone">
              <div className="isl"></div>
              <div className="scr">
                <div className="sb">
                  <span>9:41</span>
                  <span className="sb-i">
                    <svg width="17" height="11" viewBox="0 0 17 11">
                      <rect x="0" y="7" width="3" height="4" rx="1" fill="#111111"></rect>
                      <rect x="4.5" y="5" width="3" height="6" rx="1" fill="#111111"></rect>
                      <rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="#111111"></rect>
                      <rect x="13.5" y="0" width="3" height="11" rx="1" fill="#111111"></rect>
                    </svg>
                    <svg width="25" height="12" viewBox="0 0 25 12">
                      <rect
                        x="0.5"
                        y="0.5"
                        width="21"
                        height="11"
                        rx="3.5"
                        fill="none"
                        stroke="#111111"
                        opacity="0.4"
                      ></rect>
                      <rect x="2.5" y="2.5" width="15" height="7" rx="2" fill="#111111"></rect>
                      <rect x="23" y="4" width="1.6" height="4" rx="0.8" fill="#111111" opacity="0.4"></rect>
                    </svg>
                  </span>
                </div>
                <div className="pscrs">
                  <div
                    className={`pscr ${v.hs0}`}
                    aria-hidden={v.hH0}
                    style={{ opacity: v.hO0, visibility: v.hV0, transform: `translateY(${v.hY0})` }}
                  >
                    <div className="ps-t">Pick a treat for Mum</div>
                    <div className="opt sel">
                      <span className="sq" style={{ width: "54px", height: "54px" }}>
                        <svg className="sq-bg" viewBox="0 0 48 48" aria-hidden="true">
                          <path
                            d="M24 0C40.6 0 48 7.4 48 24S40.6 48 24 48 0 40.6 0 24 7.4 0 24 0Z"
                            fill="#FDE6A1"
                          ></path>
                        </svg>
                        <svg className="sq-g" viewBox="0 0 24 24" aria-hidden="true" fill="#111111">
                          <rect x="4.2" y="2" width="1.9" height="7" rx="0.95"></rect>
                          <rect x="7.05" y="2" width="1.9" height="7" rx="0.95"></rect>
                          <rect x="9.9" y="2" width="1.9" height="7" rx="0.95"></rect>
                          <rect x="4.2" y="7" width="7.6" height="4.2" rx="2.1"></rect>
                          <rect x="6.6" y="9" width="2.8" height="13" rx="1.4"></rect>
                          <path d="M15.6 2.1c3.3.4 4.9 3.9 4.9 8.6v1.8c0 .6-.5 1-1 1h-1.6v7.1a1.45 1.45 0 0 1-2.9 0V3.4c0-.8.7-1.4 1.5-1.3Z"></path>
                        </svg>
                      </span>
                      <span className="opt-n">
                        <b>Dinner for two</b>
                        <span>₦18,000 · Perfect Menu</span>
                      </span>
                      <span className="opt-c">
                        <svg
                          aria-hidden="true"
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5"></path>
                        </svg>
                      </span>
                    </div>
                    <div className="opt">
                      <span className="sq" style={{ width: "54px", height: "54px" }}>
                        <svg className="sq-bg" viewBox="0 0 48 48" aria-hidden="true">
                          <path
                            d="M24 0C40.6 0 48 7.4 48 24S40.6 48 24 48 0 40.6 0 24 7.4 0 24 0Z"
                            fill="#FAD4E2"
                          ></path>
                        </svg>
                        <svg className="sq-g" viewBox="0 0 24 24" aria-hidden="true" fill="#111111">
                          <defs>
                            <mask id="cakegap" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                              <rect width="24" height="24" fill="#FFFFFF"></rect>
                              <path
                                d="M3.6 13.8c1.4 0 1.6 2.4 3.1 2.4s1.6-2.4 3.1-2.4 1.6 3 3.2 3 1.6-3 3.1-3 1.6 2.4 3.1 2.4 1.5-2.4 1.6-2.4"
                                fill="none"
                                stroke="#000000"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </mask>
                          </defs>
                          <path d="M12 .7c1.2 1.3 1.8 2.3 1.8 3.1a1.8 1.8 0 0 1-3.6 0c0-.8.6-1.8 1.8-3.1Z"></path>
                          <rect x="10.9" y="6.2" width="2.2" height="4.6" rx="1.1"></rect>
                          <rect x="3.4" y="10.2" width="17.2" height="9.6" rx="3.2" mask="url(#cakegap)"></rect>
                          <rect x="1.6" y="20.6" width="20.8" height="2.6" rx="1.3"></rect>
                        </svg>
                      </span>
                      <span className="opt-n">
                        <b>Red velvet cake</b>
                        <span>₦15,500 · Unique Catering</span>
                      </span>
                      <span className="opt-c">
                        <svg
                          aria-hidden="true"
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5"></path>
                        </svg>
                      </span>
                    </div>
                    <div className="opt">
                      <span className="sq" style={{ width: "54px", height: "54px" }}>
                        <svg className="sq-bg" viewBox="0 0 48 48" aria-hidden="true">
                          <path
                            d="M24 0C40.6 0 48 7.4 48 24S40.6 48 24 48 0 40.6 0 24 7.4 0 24 0Z"
                            fill="#D9C8FA"
                          ></path>
                        </svg>
                        <svg className="sq-g" viewBox="0 0 24 24" aria-hidden="true" fill="#111111">
                          <defs>
                            <mask id="lotusgap" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                              <rect width="24" height="24" fill="#FFFFFF"></rect>
                              <path
                                d="M10.6 4.2c.8-.8 2-.8 2.8 0 2.1 2.1 3.3 4.7 3.3 7.7 0 3.3-1.7 6-4.7 7.7-3-1.7-4.7-4.4-4.7-7.7 0-3 1.2-5.6 3.3-7.7Z"
                                fill="#000000"
                                stroke="#000000"
                                strokeWidth="3.2"
                                strokeLinejoin="round"
                              ></path>
                            </mask>
                          </defs>
                          <g mask="url(#lotusgap)">
                            <path d="M2.6 9.4c-.1-.7.4-1.3 1.1-1.2 3.4.5 6 2.6 7.1 5.9.7 2.1.8 4 .4 5.7-3.4-.1-6.3-1.9-7.6-5-.6-1.4-.9-3-1-4.4Z"></path>
                            <path d="M21.4 9.4c.1-.7-.4-1.3-1.1-1.2-3.4.5-6 2.6-7.1 5.9-.7 2.1-.8 4-.4 5.7 3.4-.1 6.3-1.9 7.6-5 .6-1.4.9-3 1-4.4Z"></path>
                          </g>
                          <path d="M10.6 4.2c.8-.8 2-.8 2.8 0 2.1 2.1 3.3 4.7 3.3 7.7 0 3.3-1.7 6-4.7 7.7-3-1.7-4.7-4.4-4.7-7.7 0-3 1.2-5.6 3.3-7.7Z"></path>
                          <rect x="3" y="20.2" width="18" height="3" rx="1.5"></rect>
                        </svg>
                      </span>
                      <span className="opt-n">
                        <b>Spa afternoon</b>
                        <span>₦25,000 · 2 hours</span>
                      </span>
                      <span className="opt-c">
                        <svg
                          aria-hidden="true"
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5"></path>
                        </svg>
                      </span>
                    </div>
                    <span className="tdot t1" aria-hidden="true"></span>
                    <span className="ps-btn">Continue</span>
                  </div>
                  <div
                    className={`pscr ${v.hs1}`}
                    aria-hidden={v.hH1}
                    style={{ opacity: v.hO1, visibility: v.hV1, transform: `translateY(${v.hY1})` }}
                  >
                    <div className="ios">
                      <div className="ps-top">
                        <span className="ps-back">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 56 56" fill="currentColor">
                            <path d="M 35.8047 47.7226 C 36.2031 48.1211 36.7187 48.3555 37.3281 48.3555 C 38.5469 48.3555 39.4609 47.4414 39.4609 46.2226 C 39.4609 45.6367 39.2266 45.0976 38.8515 44.6992 L 21.7891 28.0117 L 38.8515 11.3242 C 39.2266 10.9258 39.4609 10.3633 39.4609 9.8007 C 39.4609 8.5820 38.5469 7.6445 37.3281 7.6445 C 36.7187 7.6445 36.2031 7.8789 35.8047 8.2773 L 17.2422 26.4414 C 16.7969 26.8164 16.5391 27.4023 16.5391 28.0117 C 16.5391 28.5976 16.7969 29.1367 17.2422 29.5820 Z"></path>
                          </svg>
                        </span>
                        <span className="ps-step">Step 2 of 3</span>
                      </div>
                      <div className="ps-t">Add your voice</div>
                      <div className="ios-seg">
                        <span className="on">Voice</span>
                        <span>Video</span>
                        <span>Note</span>
                      </div>
                      <div className="vm">
                        <div className="vm-rec">
                          <div className="vm-wave">
                            <i className="vm-base"></i>
                            <div className="vm-strip">
                              <div className="vm-bars thk">
                                <span style={{ height: "25%" }}></span>
                                <span style={{ height: "63%" }}></span>
                                <span style={{ height: "89%" }}></span>
                                <span style={{ height: "92%" }}></span>
                                <span style={{ height: "68%" }}></span>
                                <span style={{ height: "56%" }}></span>
                                <span style={{ height: "40%" }}></span>
                                <span style={{ height: "67%" }}></span>
                                <span style={{ height: "89%" }}></span>
                                <span style={{ height: "81%" }}></span>
                                <span style={{ height: "53%" }}></span>
                                <span style={{ height: "30%" }}></span>
                                <span style={{ height: "44%" }}></span>
                                <span style={{ height: "60%" }}></span>
                                <span style={{ height: "102%" }}></span>
                                <span style={{ height: "77%" }}></span>
                                <span style={{ height: "52%" }}></span>
                                <span style={{ height: "25%" }}></span>
                                <span style={{ height: "69%" }}></span>
                                <span style={{ height: "90%" }}></span>
                                <span style={{ height: "106%" }}></span>
                                <span style={{ height: "85%" }}></span>
                                <span style={{ height: "35%" }}></span>
                                <span style={{ height: "25%" }}></span>
                                <span style={{ height: "62%" }}></span>
                                <span style={{ height: "74%" }}></span>
                                <span style={{ height: "107%" }}></span>
                                <span style={{ height: "70%" }}></span>
                                <span style={{ height: "28%" }}></span>
                                <span style={{ height: "47%" }}></span>
                              </div>
                            </div>
                            <i className="vm-head"></i>
                          </div>
                          <div className="vm-time">
                            <i className="vm-dot"></i>
                            <span className="vm-clock"></span>
                          </div>
                          <div className="vm-btns">
                            <span className="vm-b stop">
                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 56 56" fill="#000000">
                                <path d="M 8.8984 41.9219 C 8.8984 45.1797 10.8672 47.1016 14.1719 47.1016 L 41.8281 47.1016 C 45.1328 47.1016 47.1016 45.1797 47.1016 41.9219 L 47.1016 14.0781 C 47.1016 10.8203 45.1328 8.8984 41.8281 8.8984 L 14.1719 8.8984 C 10.8672 8.8984 8.8984 10.8203 8.8984 14.0781 Z"></path>
                              </svg>
                              <span className="tdot t2" aria-hidden="true"></span>
                            </span>
                            <span className="vm-b pause">
                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 56 56" fill="#FFFFFF">
                                <path d="M 16.8320 47.0898 L 22.1523 47.0898 C 24.2148 47.0898 25.2695 46.0117 25.2695 43.9492 L 25.2695 12.0273 C 25.2695 9.8945 24.2148 8.9102 22.1523 8.9102 L 16.8320 8.9102 C 14.7695 8.9102 13.6914 9.9883 13.6914 12.0273 L 13.6914 43.9492 C 13.6914 46.0117 14.7695 47.0898 16.8320 47.0898 Z M 33.8477 47.0898 L 39.1679 47.0898 C 41.2305 47.0898 42.3086 46.0117 42.3086 43.9492 L 42.3086 12.0273 C 42.3086 9.8945 41.2305 8.9102 39.1679 8.9102 L 33.8477 8.9102 C 31.7852 8.9102 30.7305 9.9883 30.7305 12.0273 L 30.7305 43.9492 C 30.7305 46.0117 31.7852 47.0898 33.8477 47.0898 Z"></path>
                              </svg>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`pscr ${v.hs2}`}
                    aria-hidden={v.hH2}
                    style={{ opacity: v.hO2, visibility: v.hV2, transform: `translateY(${v.hY2})` }}
                  >
                    <div className="ph-h">
                      <span className="ph-av">T</span>
                      <div>
                        <b>A gift from Tolu</b>
                        <span>Just now</span>
                      </div>
                    </div>
                    <div className="rv">
                      <div className="rv-pic">
                        <img
                          src="/landing/wash-4d852fc2.svg"
                          alt=""
                          className="paint"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="rv-gift">
                          <img
                            src="/landing/art-df9b0413.svg"
                            alt="A wrapped gift seen from above, with painted stripes, a tied ribbon bow and SendEbun stamps"
                            style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <span className="rv-tag fr">Dinner for two</span>
                      </div>
                      <div className="ios vp3">
                        <div className="vp-h">
                          <span className="vp-i">
                            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 56 56" fill="#000000">
                              <path d="M 16.8320 47.0898 L 22.1523 47.0898 C 24.2148 47.0898 25.2695 46.0117 25.2695 43.9492 L 25.2695 12.0273 C 25.2695 9.8945 24.2148 8.9102 22.1523 8.9102 L 16.8320 8.9102 C 14.7695 8.9102 13.6914 9.9883 13.6914 12.0273 L 13.6914 43.9492 C 13.6914 46.0117 14.7695 47.0898 16.8320 47.0898 Z M 33.8477 47.0898 L 39.1679 47.0898 C 41.2305 47.0898 42.3086 46.0117 42.3086 43.9492 L 42.3086 12.0273 C 42.3086 9.8945 41.2305 8.9102 39.1679 8.9102 L 33.8477 8.9102 C 31.7852 8.9102 30.7305 9.9883 30.7305 12.0273 L 30.7305 43.9492 C 30.7305 46.0117 31.7852 47.0898 33.8477 47.0898 Z"></path>
                            </svg>
                          </span>
                          <b>Tolu’s voice note</b>
                          <span className="vp-d">6s</span>
                        </div>
                        <div className="vm-wave rvw">
                          <i className="vm-base"></i>
                          <div className="vm-strip">
                            <div className="vm-bars thk">
                              <span style={{ height: "25%" }}></span>
                              <span style={{ height: "65%" }}></span>
                              <span style={{ height: "95%" }}></span>
                              <span style={{ height: "108%" }}></span>
                              <span style={{ height: "87%" }}></span>
                              <span style={{ height: "61%" }}></span>
                              <span style={{ height: "25%" }}></span>
                              <span style={{ height: "65%" }}></span>
                              <span style={{ height: "104%" }}></span>
                              <span style={{ height: "96%" }}></span>
                              <span style={{ height: "84%" }}></span>
                              <span style={{ height: "25%" }}></span>
                              <span style={{ height: "40%" }}></span>
                              <span style={{ height: "66%" }}></span>
                              <span style={{ height: "93%" }}></span>
                              <span style={{ height: "89%" }}></span>
                              <span style={{ height: "44%" }}></span>
                              <span style={{ height: "25%" }}></span>
                              <span style={{ height: "44%" }}></span>
                              <span style={{ height: "96%" }}></span>
                              <span style={{ height: "102%" }}></span>
                              <span style={{ height: "69%" }}></span>
                              <span style={{ height: "62%" }}></span>
                              <span style={{ height: "25%" }}></span>
                              <span style={{ height: "66%" }}></span>
                              <span style={{ height: "74%" }}></span>
                              <span style={{ height: "74%" }}></span>
                              <span style={{ height: "87%" }}></span>
                              <span style={{ height: "30%" }}></span>
                              <span style={{ height: "26%" }}></span>
                            </div>
                          </div>
                          <i className="vm-head"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`pscr ${v.hs3}`}
                    aria-hidden={v.hH3}
                    style={{ opacity: v.hO3, visibility: v.hV3, transform: `translateY(${v.hY3})` }}
                  >
                    <div className="ps-top">
                      <span className="ps-back">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 56 56" fill="currentColor">
                          <path d="M 35.8047 47.7226 C 36.2031 48.1211 36.7187 48.3555 37.3281 48.3555 C 38.5469 48.3555 39.4609 47.4414 39.4609 46.2226 C 39.4609 45.6367 39.2266 45.0976 38.8515 44.6992 L 21.7891 28.0117 L 38.8515 11.3242 C 39.2266 10.9258 39.4609 10.3633 39.4609 9.8007 C 39.4609 8.5820 38.5469 7.6445 37.3281 7.6445 C 36.7187 7.6445 36.2031 7.8789 35.8047 8.2773 L 17.2422 26.4414 C 16.7969 26.8164 16.5391 27.4023 16.5391 28.0117 C 16.5391 28.5976 16.7969 29.1367 17.2422 29.5820 Z"></path>
                        </svg>
                      </span>
                      <span className="ps-step paidc">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 56 56" fill="#1E6B49">
                          <path d="M 23.6641 52.3985 C 26.6172 55.375 29.3594 55.3516 32.3126 52.3985 L 35.9219 48.8125 C 36.2969 48.4610 36.6250 48.3203 37.1172 48.3203 L 42.1797 48.3203 C 46.3749 48.3203 48.3204 46.3985 48.3204 42.1797 L 48.3204 37.1172 C 48.3204 36.625 48.4610 36.2969 48.8124 35.9219 L 52.3749 32.3125 C 55.3749 29.3594 55.3514 26.6172 52.3749 23.6641 L 48.8124 20.0547 C 48.4610 19.7031 48.3204 19.3516 48.3204 18.8829 L 48.3204 13.7969 C 48.3204 9.625 46.3985 7.6563 42.1797 7.6563 L 37.1172 7.6563 C 36.6250 7.6563 36.2969 7.5391 35.9219 7.1875 L 32.3126 3.6016 C 29.3594 .6250 26.6172 .6485 23.6641 3.6016 L 20.0547 7.1875 C 19.7032 7.5391 19.3516 7.6563 18.8828 7.6563 L 13.7969 7.6563 C 9.6016 7.6563 7.6563 9.5782 7.6563 13.7969 L 7.6563 18.8829 C 7.6563 19.3516 7.5391 19.7031 7.1876 20.0547 L 3.6016 23.6641 C .6251 26.6172 .6485 29.3594 3.6016 32.3125 L 7.1876 35.9219 C 7.5391 36.2969 7.6563 36.625 7.6563 37.1172 L 7.6563 42.1797 C 7.6563 46.3750 9.6016 48.3203 13.7969 48.3203 L 18.8828 48.3203 C 19.3516 48.3203 19.7032 48.4610 20.0547 48.8125 Z M 24.0391 39.7891 C 23.3126 39.7891 22.8438 39.5547 22.4923 39.1563 L 14.6641 30.4609 C 14.3360 30.0860 14.1485 29.6172 14.1485 29.125 C 14.1485 28.0234 14.9923 27.2031 16.1876 27.2031 C 16.8204 27.2031 17.2891 27.4141 17.7110 27.8594 L 23.9219 34.7266 L 35.9923 17.7344 C 36.4610 17.0547 36.9297 16.7734 37.7501 16.7734 C 38.8985 16.7734 39.7188 17.6172 39.7188 18.7188 C 39.7188 19.1172 39.5547 19.5860 39.2969 19.9609 L 25.6328 39.0625 C 25.2813 39.5078 24.7423 39.7891 24.0391 39.7891 Z"></path>
                        </svg>
                        Prepaid voucher
                      </span>
                    </div>
                    <div className="ps-t">Redeem at the counter</div>
                    <div className="pass2">
                      <div className="p2-h">
                        <span className="sq" style={{ width: "44px", height: "44px" }}>
                          <svg className="sq-bg" viewBox="0 0 48 48" aria-hidden="true">
                            <path
                              d="M24 0C40.6 0 48 7.4 48 24S40.6 48 24 48 0 40.6 0 24 7.4 0 24 0Z"
                              fill="#FDE6A1"
                            ></path>
                          </svg>
                          <svg className="sq-g" viewBox="0 0 24 24" aria-hidden="true" fill="#111111">
                            <rect x="4.2" y="2" width="1.9" height="7" rx="0.95"></rect>
                            <rect x="7.05" y="2" width="1.9" height="7" rx="0.95"></rect>
                            <rect x="9.9" y="2" width="1.9" height="7" rx="0.95"></rect>
                            <rect x="4.2" y="7" width="7.6" height="4.2" rx="2.1"></rect>
                            <rect x="6.6" y="9" width="2.8" height="13" rx="1.4"></rect>
                            <path d="M15.6 2.1c3.3.4 4.9 3.9 4.9 8.6v1.8c0 .6-.5 1-1 1h-1.6v7.1a1.45 1.45 0 0 1-2.9 0V3.4c0-.8.7-1.4 1.5-1.3Z"></path>
                          </svg>
                        </span>
                        <div>
                          <b>Dinner for two</b>
                          <span>Perfect Menu</span>
                        </div>
                      </div>
                      <div className="p2-b">
                        <img
                          src="/landing/art-2712e3fe.svg"
                          alt=""
                          className="qr"
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                        />
                        <b>9WD · 3HN</b>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="wa fr" style={{ opacity: v.waO, transform: `translateY(${v.waY})` }}>
              <span className="wa-i">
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
                  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path>
                </svg>
              </span>
              <div>
                <b>Tolu sent you a gift</b>
                <span>Tap to open · no app needed</span>
              </div>
            </div>
            <button type="button" className="pz2 fr" onClick={v.hwToggle} aria-label={v.hwLabel}>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
                <g style={{ opacity: v.hwPO }}>
                  <rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="#111111"></rect>
                  <rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="#111111"></rect>
                </g>
                <path style={{ opacity: v.hwYO }} d="M3 1.5 L10.5 6 L3 10.5Z" fill="#111111"></path>
              </svg>
            </button>
          </div>
          <div className="fts" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
            <button type="button" className={`ft fbtn ${v.fa0}`} onClick={v.hw0}>
              <span className="ft-bar">
                <i></i>
              </span>
              <span className="ft-i" style={{ background: "#FDE6A1" }}>
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 7v14"></path>
                  <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"></path>
                  <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"></path>
                  <rect x="3" y="7" width="18" height="4" rx="1"></rect>
                </svg>
              </span>
              <span className="ft-n">01</span>
              <p>
                <b>Choose a gift.</b> A specific gift from a place they love, like dinner for two or a cake, at the
                counter price. Not an amount: the actual thing.
              </p>
            </button>
            <button type="button" className={`ft fbtn ${v.fa1}`} onClick={v.hw1}>
              <span className="ft-bar">
                <i></i>
              </span>
              <span className="ft-i" style={{ background: "#FAD4E2" }}>
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12"></path>
                  <path d="M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5"></path>
                  <circle cx="16" cy="7" r="5"></circle>
                </svg>
              </span>
              <span className="ft-n">02</span>
              <p>
                <b>Add your message.</b> Record a voice or video note and pay once. Know their address? Add it if the
                shop delivers.
              </p>
            </button>
            <button type="button" className={`ft fbtn ${v.fa2}`} onClick={v.hw2}>
              <span className="ft-bar">
                <i></i>
              </span>
              <span className="ft-i" style={{ background: "#E2D3FB" }}>
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path>
                  <path d="M20 2v4"></path>
                  <path d="M22 4h-4"></path>
                  <circle cx="4" cy="20" r="2"></circle>
                </svg>
              </span>
              <span className="ft-n">03</span>
              <p>
                <b>They open it.</b> On WhatsApp, no app needed. They hear you first, then see their gift and its
                voucher.
              </p>
            </button>
            <button type="button" className={`ft fbtn ${v.fa3}`} onClick={v.hw3}>
              <span className="ft-bar">
                <i></i>
              </span>
              <span className="ft-i" style={{ background: "#CFE4FB" }}>
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 12v4a1 1 0 0 1-1 1h-4"></path>
                  <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
                  <path d="M17 8V7"></path>
                  <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
                  <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
                  <path d="M7 17h.01"></path>
                  <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
                  <rect x="7" y="7" width="5" height="5" rx="1"></rect>
                </svg>
              </span>
              <span className="ft-n">04</span>
              <p>
                <b>They redeem it.</b> They show the code at the shop or venue, or the shop brings it to their door.
              </p>
            </button>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
    </>
  );
}
