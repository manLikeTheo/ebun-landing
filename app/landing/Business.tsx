// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
// The artwork is SVG (watercolour washes, illustrations). next/image serves SVG
// unoptimised, so plain <img> with explicit loading hints is the honest choice.
/* eslint-disable @next/next/no-img-element */
import { companyStartUrl } from "@/lib/links";

export default function Business() {
  return (
    <>
      <div className="row hrow">
        <div className="gl" aria-hidden="true"></div>
        <div className="m ">
          <div className="hd" id="business">
            <h2>
              SendEbun for business.
              <br />
              Rewards people
              <br />
              actually use.
            </h2>
            <div className="hd-r">
              <p className="hd-d">
                <b>Issue gifts to staff, customers or campaign winners.</b> Track every one, from sent to redeemed.
                Partners handle fulfilment.
              </p>
              <a href={companyStartUrl("corporate")} className="pillbtn">
                See SendEbun for business
              </a>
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
              src="/landing/wash-5c7c59c9.svg"
              alt=""
              className="paint"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <div className="chips fr">
              <span>
                See SendEbun for business{" "}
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
            <div className="bp fr">
              <div className="rep-h">
                <b>End-of-year rewards</b>
                <span className="rep-live">
                  <i></i>Live
                </span>
              </div>
              <div className="rep-g">
                <div>
                  <span>Vouchers</span>
                  <b>42</b>
                </div>
                <div>
                  <span>Redeemed</span>
                  <b>31</b>
                </div>
                <div>
                  <span>Opened</span>
                  <b>8</b>
                </div>
              </div>
              <div className="bp-r">
                <span className="bp-av">NA</span>
                <div>
                  <b>Ngozi A.</b>
                  <span>Spa afternoon</span>
                </div>
                <i className="bp-s on">Redeemed</i>
              </div>
              <div className="bp-r">
                <span className="bp-av">KB</span>
                <div>
                  <b>Kunle B.</b>
                  <span>Dinner for two</span>
                </div>
                <i className="bp-s op">Opened</i>
              </div>
              <div className="bp-r">
                <span className="bp-av">AO</span>
                <div>
                  <b>Amaka O.</b>
                  <span>Cinema night</span>
                </div>
                <i className="bp-s ">Sent</i>
              </div>
              <div className="rep-f">
                Unredeemed vouchers <b>credited back</b>
              </div>
            </div>
            <span className="pz2 fr" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12">
                <rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="#111111"></rect>
                <rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="#111111"></rect>
              </svg>
            </span>
          </div>
          <div className="fts" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
            <div className="ft">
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
                  <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path>
                  <path d="m21.854 2.147-10.94 10.939"></path>
                </svg>
              </span>
              <span className="ft-n">01</span>
              <p>
                <b>Issue in one go.</b> Add your list. Each person gets a gift voucher on WhatsApp.
              </p>
            </div>
            <div className="ft">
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
                  <path d="M12 19v3"></path>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                  <rect x="9" y="2" width="6" height="13" rx="3"></rect>
                </svg>
              </span>
              <span className="ft-n">02</span>
              <p>
                <b>One message.</b> Record it once. Everyone hears it before they see their gift.
              </p>
            </div>
            <div className="ft">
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
                  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>
                </svg>
              </span>
              <span className="ft-n">03</span>
              <p>
                <b>Track every reward.</b> See who opened and who redeemed, as it happens.
              </p>
            </div>
            <div className="ft">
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
                  <path d="M12 17V7"></path>
                  <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"></path>
                  <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"></path>
                </svg>
              </span>
              <span className="ft-n">04</span>
              <p>
                <b>One invoice.</b> Pay once. Vouchers nobody redeems are credited back.
              </p>
            </div>
          </div>
        </div>
        <div className="gr" aria-hidden="true"></div>
      </div>
    </>
  );
}
