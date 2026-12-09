// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
// The artwork is SVG (watercolour washes, illustrations). next/image serves SVG
// unoptimised, so plain <img> with explicit loading hints is the honest choice.
/* eslint-disable @next/next/no-img-element */
import { PrimaryCta } from "./Cta";

export default function Gifts() {
  return (
    <>
      <div className="row hrow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="hd" id="gifts">
            <h2>
              Real things,
              <br />
              from real places.
            </h2>
            <div className="hd-r">
              <p className="hd-d">
                <b>Every gift is a specific meal, treat or experience at a named partner.</b> Never a cash balance they
                still have to spend.
              </p>
              <PrimaryCta className="pillbtn" placement="gifts" label="See all gifts" />
            </div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
      <div className="row grow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="g2">
            <div className="gt">
              <div className="gpic">
                <img
                  src="/landing/wash-67080aca.svg"
                  alt=""
                  className="paint"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gc fr">
                  <div className="gc-h">
                    <span className="gc-i">
                      <svg
                        aria-hidden="true"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path>
                        <path d="M7 2v20"></path>
                        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path>
                      </svg>
                    </span>
                    <b>Dinner for two</b>
                  </div>
                  <div className="gc-p">₦18,000</div>
                  <div className="gc-s">Perfect Menu</div>
                  <div className="gc-tag">Redeem in store</div>
                </div>
              </div>
              <div className="gtx">
                <span className="ft-n">01</span>
                <p>
                  <b>Meals and dining.</b> Lunch, dinner for two, a favourite spot.
                </p>
              </div>
            </div>
            <div className="gt">
              <div className="gpic">
                <img
                  src="/landing/wash-004488ea.svg"
                  alt=""
                  className="paint"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gc fr">
                  <div className="gc-h">
                    <span className="gc-i">
                      <svg
                        aria-hidden="true"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 13H3"></path>
                        <path d="M16 17H3"></path>
                        <path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6"></path>
                        <circle cx="9" cy="7" r="2"></circle>
                      </svg>
                    </span>
                    <b>Red velvet, 8 inch</b>
                  </div>
                  <div className="gc-p">₦15,500</div>
                  <div className="gc-s">Unique Catering</div>
                  <div className="gc-tag">Delivered by the shop</div>
                </div>
              </div>
              <div className="gtx">
                <span className="ft-n">02</span>
                <p>
                  <b>Cakes and treats.</b> The birthday cake on the day, the congrats cake when results come out.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
      <div className="row grow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="g2">
            <div className="gt">
              <div className="gpic">
                <img
                  src="/landing/wash-662cbd2d.svg"
                  alt=""
                  className="paint"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gc fr">
                  <div className="gc-h">
                    <span className="gc-i">
                      <svg
                        aria-hidden="true"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"></path>
                        <circle cx="12" cy="8" r="2"></circle>
                        <path d="M12 10v12"></path>
                        <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"></path>
                        <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"></path>
                      </svg>
                    </span>
                    <b>Spa afternoon</b>
                  </div>
                  <div className="gc-p">₦25,000</div>
                  <div className="gc-s">2 hours · any weekday</div>
                  <div className="gc-tag">Redeem at the spa</div>
                </div>
              </div>
              <div className="gtx">
                <span className="ft-n">03</span>
                <p>
                  <b>Spa and pampering.</b> The treat people rarely book for themselves, and remember longest.
                </p>
              </div>
            </div>
            <div className="gt">
              <div className="gpic">
                <img
                  src="/landing/wash-a69da16d.svg"
                  alt=""
                  className="paint"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gc fr">
                  <div className="gc-h">
                    <span className="gc-i">
                      <svg
                        aria-hidden="true"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m12.296 3.464 3.02 3.956"></path>
                        <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"></path>
                        <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        <path d="m6.18 5.276 3.1 3.899"></path>
                      </svg>
                    </span>
                    <b>Cinema night for two</b>
                  </div>
                  <div className="gc-p">₦12,000</div>
                  <div className="gc-s">Any evening that suits them</div>
                  <div className="gc-tag">Redeem at the cinema</div>
                </div>
              </div>
              <div className="gtx">
                <span className="ft-n">04</span>
                <p>
                  <b>Cinema nights.</b> For two, on whichever evening suits them.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
    </>
  );
}
