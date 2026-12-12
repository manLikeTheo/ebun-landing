"use client";

/* eslint-disable @next/next/no-img-element */
// Ported from the SendEbun Website Concept board "Landing v11 · Giftful structure and motion".
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PrimaryCta, PartnerButton } from "./Cta";
import { BUSINESS, OCC_BG, PERSONAL, PILL_BG, STEP_BG, type Mode } from "./content";
import { companyStartUrl, whatsAppChatUrl } from "@/lib/links";
import { businessDetails } from "@/lib/business-details";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True when the visitor asked for less motion. The server render assumes motion is fine. */
function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

/** A counter that steps every 3.8s (the hero themes and the worry tabs), paused while the tab is hidden. */
function useTick(running: boolean) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (!document.hidden) setTick((t) => t + 1);
    }, 3800);
    return () => clearInterval(id);
  }, [running]);
  return tick;
}

/** Which sections have scrolled into view at least once; each plays its entrance then. */
function useSeen(root: React.RefObject<HTMLDivElement | null>) {
  const [seen, setSeen] = useState<Record<string, true>>({});
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const add: Record<string, true> = {};
        for (const e of entries) {
          if (e.isIntersecting) add[e.target.getAttribute("data-sec") ?? ""] = true;
        }
        if (Object.keys(add).length) setSeen((s) => ({ ...s, ...add }));
      },
      { threshold: 0.18 },
    );
    el.querySelectorAll("[data-sec]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [root]);
  return seen;
}

const GiftIcon = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="8" width="18" height="13" rx="2" />
    <path d="M12 8v13M3 12h18M12 8c-1.5-3-5-4-5-1.5S10 8 12 8zm0 0c1.5-3 5-4 5-1.5S14 8 12 8z" />
  </svg>
);

const PlayIcon = () => (
  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="#03432A">
    <path d="M7 4.5v15l12-7.5z" />
  </svg>
);

const PlusIcon = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#03432A" strokeWidth="2.6" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

/** The page's main button: the launch-aware "send" for Personal, the company sign-up for business. */
function MainCta({ mode, className, placement }: { mode: Mode; className: string; placement: "hero" | "navbar" | "footer" }) {
  if (mode === "business") {
    return (
      <a className={className} href={companyStartUrl(placement === "navbar" ? "navbar" : "corporate")}>
        {placement === "navbar" ? (
          <>
            <GiftIcon />
            Start for your team
          </>
        ) : (
          "Start your team’s gifts"
        )}
      </a>
    );
  }
  return <PrimaryCta className={className} placement={placement === "footer" ? "final_cta" : placement} label="Send a gift" />;
}

export default function Landing() {
  const [mode, setMode] = useState<Mode>("personal");
  const [fearPick, setFearPick] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const reduced = useReducedMotion();
  const tick = useTick(!reduced);
  const root = useRef<HTMLDivElement>(null);
  const seen = useSeen(root);

  const p = mode === "personal";
  const c = p ? PERSONAL : BUSINESS;
  const ti = tick % c.themes.length;
  const fi = fearPick ?? tick % c.fears.length;
  const fear = c.fears[fi];
  const inC = (k: string) => (seen[k] ? "in" : "");
  const delay = (s: number) => ({ animationDelay: `${s.toFixed(2)}s` });

  const switchTo = (m: Mode) => {
    setMode(m);
    setFearPick(null);
  };
  const goBusiness = () => {
    switchTo("business");
    setMenu(false);
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div ref={root} className={`gp ${p ? "m-p" : "m-b"}`}>
      {/* Without JavaScript the scroll entrances never run, so show everything. */}
      <noscript>
        <style>{`.gp .rv,.gp .rvL,.gp .rvR,.gp .rvU,.gp .rvP,.gp .type .ch{opacity:1!important}`}</style>
      </noscript>
      {/* ================= HERO ================= */}
      <section className="panel hero">
        <div className="wrap hero-in">
          <header>
            <nav className="nvc" aria-label="Main">
              <a className="lbl" href="#top" aria-label="SendEbun home">
                <span className="wm">
                  send<span>ebun</span>
                </span>
              </a>
              <div className="lks">
                <a href="#how" style={{ background: "#FBD9E1" }}>
                  How it works
                </a>
                <a href="#gifts" style={{ background: "#D9EAFB" }}>
                  Gifts
                </a>
                <button type="button" onClick={goBusiness} style={{ background: "#E4DBFB" }}>
                  For business
                </button>
                <PartnerButton className="lk-partner" placement="navbar">Become a partner</PartnerButton>
              </div>
              <div className="rt">
                <button type="button" className="menu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((o) => !o)}>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                </button>
                <a className="ic" href="#faq" aria-label="Questions">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5" />
                    <path d="M12 17h.01" />
                  </svg>
                </a>
                {p ? (
                  <PrimaryCta className="go" placement="navbar" label="Send a gift" />
                ) : (
                  <MainCta mode={mode} className="go" placement="navbar" />
                )}
              </div>
            </nav>
            {menu && (
              <div className="mnu">
                <a href="#how" onClick={() => setMenu(false)}>
                  How it works
                </a>
                <a href="#gifts" onClick={() => setMenu(false)}>
                  Gifts
                </a>
                <button type="button" onClick={goBusiness}>
                  For business
                </button>
                <PartnerButton placement="menu">Become a partner</PartnerButton>
                <a href="#faq" onClick={() => setMenu(false)}>
                  Questions
                </a>
              </div>
            )}
          </header>

          <div className="hero-tog">
          <div className="bw" role="radiogroup" aria-label="Personal or business">
            {/* Sliding thumb behind the chosen side. */}
            <span className={p ? "pt-k" : "pt-k b"} aria-hidden="true" />
            <button type="button" role="radio" aria-checked={p} className={p ? "on" : "off"} onClick={() => switchTo("personal")}>
              Personal
            </button>
            <span className="sep" aria-hidden="true">
              or
            </span>
            <button type="button" role="radio" aria-checked={!p} className={p ? "off" : "on"} onClick={() => switchTo("business")}>
              For business
            </button>
          </div>
          </div>

          <div className="hh" aria-hidden="true">
            <div className="disp hline">
              <span className="w1 rise">Your</span>
              <span className="gap">
                <span key={`${mode}-${ti}`} className="script wr">
                  {c.themes[ti].word}
                </span>
              </span>
              <span className="w2 rise">{c.heroWord}</span>
            </div>
          </div>

          {c.themes.map((t, i) => (
            <div key={`${mode}-${i}`} className={`th ${i === ti ? "on" : "off"}`} aria-hidden="true">
              <img className="av a1" src={t.a1} alt="" width={118} height={118} style={{ objectPosition: t.a1p }} />
              <span className="chip p1">{t.l1}</span>
              <img className="stk o1" src={t.o1} alt="" width={78} height={78} />
              <img className="stk o2" src={t.o2} alt="" width={84} height={84} />
              <img className="av a2" src={t.a2} alt="" width={118} height={118} style={{ objectPosition: t.a2p }} />
              <span className="chip p2">
                <PlayIcon />
                {t.l2}
              </span>
            </div>
          ))}

          <div className="hero-cta">
            <MainCta mode={mode} className="btn" placement="hero" />
          </div>
          <h1 className="hero-sub">{c.heroSub}</h1>
        </div>
      </section>

      {/* ================= S2 · EVERY PERSON / EVERY TEAM ================= */}
      <section id="gifts" className={`panel s2 ${inC("s2")}`} data-sec="s2">
        <div className="wrap">
          <h2 className="row">
            <span className="disp rvL">Every</span> <span className="disp rvR">{c.s2Word}</span>
          </h2>
          <div className="phone rvU" style={delay(0.15)}>
            <div className="scr">
              <div className="isl">
                <i />
              </div>
              <div className="pl-t">{c.s2PhoneTitle}</div>
              <div className="pl-s">{c.s2PhoneSub}</div>
              <ul className="pl">
                <li style={{ background: "#FBD9E1" }}>
                  <img src="/home/st-spa.webp" alt="" width={38} height={38} />
                  Spa and pampering
                </li>
                <li style={{ background: "#E4DBFB" }}>
                  <img src="/home/cut-basket.webp" alt="" width={38} height={38} />
                  Gift packages
                </li>
                <li style={{ background: "#D9EAFB" }}>
                  <img src="/home/st-stack.webp" alt="" width={38} height={38} />
                  New mum and baby
                </li>
                <li style={{ background: "#DDF3E2" }}>
                  <img src="/home/st-door.webp" alt="" width={38} height={38} />
                  Care packs
                </li>
                <li style={{ background: "#FFE3C9" }}>
                  <img src="/home/st-cake.webp" alt="" width={38} height={38} />
                  Cakes and treats
                </li>
                <li style={{ background: "#F3E8D6" }}>
                  <img src="/home/st-topgift.webp" alt="" width={38} height={38} />
                  Meals out
                </li>
              </ul>
            </div>
          </div>
          <ul className="bubs">
            {c.bubbles.map((b, i) => (
              <li
                key={`${mode}-${b.t}`}
                className={`bub rvP ${b.dashed ? "dash" : ""}`}
                style={{ left: b.x, bottom: b.y, width: b.s, height: b.s, background: b.bg, color: b.c, animationDelay: `${(0.35 + i * 0.07).toFixed(2)}s` }}
              >
                {b.t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= S3 · TYPING + FOUR STEPS ================= */}
      <section id="how" className={`panel s3 ${inC("s3")}`} data-sec="s3">
        <div className="wrap s3-in">
          <div className="s3-st" aria-hidden="true">
            <img className="stk rvP float" src={c.s3Stickers[0]} alt="" width={140} height={140} style={{ width: 140, rotate: "-8deg", animationDelay: "0.1s" }} />
            <img className="stk rvP float" src={c.s3Stickers[1]} alt="" width={150} height={150} style={{ width: 150, rotate: "7deg", animationDelay: "0.25s" }} />
          </div>
          <div className="type" aria-hidden="true">
            {c.typed.split("").map((ch, i) => (
              <span key={`${mode}-${i}`} className="ch" style={delay(0.5 + i * 0.07)}>
                {ch === " " ? " " : ch}
              </span>
            ))}
            <span className="car" />
          </div>
          <h2 className="disp rv" style={delay(0.2)}>
            Four steps.
            <br />
            Nothing left to chance.
          </h2>
          <ol className="steps">
            {c.steps.map((s, i) => (
              <li key={`${mode}-${i}`} className="rv" style={{ background: STEP_BG[i], ...delay(0.35 + i * 0.12) }}>
                <span className="n">{i + 1}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= S4 · WORRIES AS TABS ================= */}
      <section className={`panel s4 ${inC("s4")}`} data-sec="s4">
        <div className="wrap s4-in">
          <div>
            <h2 className="disp rvL">{c.s4Head}</h2>
            <p className="script rvL" style={delay(0.15)}>
              handled.
            </p>
            <p className="lead rv" style={delay(0.3)}>
              {c.s4Lead}
            </p>
            <div className="tabs rv" role="tablist" aria-label="Worries" style={delay(0.4)}>
              {c.fears.map((f, i) => (
                <button
                  key={`${mode}-${i}`}
                  type="button"
                  role="tab"
                  id={`fear-tab-${i}`}
                  aria-selected={i === fi}
                  aria-controls="fear-panel"
                  className={i === fi ? "on" : ""}
                  onClick={() => setFearPick(i)}
                >
                  {f.tab}
                </button>
              ))}
            </div>
          </div>
          <div className="fp rvR" role="tabpanel" id="fear-panel" aria-labelledby={`fear-tab-${fi}`}>
            <div key={`${mode}-${fi}`} className="fa0">
              <img className="av ph" src={fear.img} alt="" width={190} height={190} style={{ objectPosition: fear.ip }} />
              <div className="card" style={{ background: fear.bg }}>
                <p className="q">“{fear.q}”</p>
                <p className="a">{fear.a}</p>
                <span className="tag">Handled</span>
              </div>
              <img className="stk st float" src={fear.st} alt="" width={150} height={150} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= S5 · SAFETY PILLS ================= */}
      <section className={`panel s5 ${inC("s5")}`} data-sec="s5">
        <div className="lc rvL" aria-hidden="true" style={delay(0.3)}>
          <div className="card">
            <div className="lc-k">One-time code</div>
            <div className="lc-c">SE·7K4Q</div>
            <div className="lc-b">Redeem at TM Spa</div>
          </div>
        </div>
        <img className="rc stk rvR" src="/home/st-iso.webp" alt="" width={230} height={230} style={delay(0.3)} />
        <div className="wrap s5-in">
          <h2 className="disp rv">
            {c.s5Head[0]}
            <br />
            {c.s5Head[1]}
          </h2>
          <p className="cap rv" style={delay(0.15)}>
            {c.s5Cap}
          </p>
          <ul className="pills">
            {c.pills.map((t, i) => (
              <li key={`${mode}-${t}`} className="rvP" style={{ background: PILL_BG[i], ...delay(0.3 + i * 0.12) }}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= S6 · NIGHT PANEL ================= */}
      <section className={`panel s6 ${inC("s6")}`} data-sec="s6">
        <div className="wrap">
          <h2 className="row">
            <span className="disp rvL">{c.s6Words[0]}</span> <span className="disp rvR">{c.s6Words[1]}</span>
          </h2>
          <p className="script rv" style={delay(0.5)}>
            {c.s6Script}
          </p>
          <div className="phone rvU" style={delay(0.2)} role="img" aria-label={c.s6Alt}>
            <div className="scr">
              <div className="isl">
                <i />
              </div>
              <div className="pl-t" style={{ color: "#0E1C4D" }}>
                {c.s6PhoneTitle}
              </div>
              <div className="tl">
                {c.timeline.map((r) => (
                  <div key={`${mode}-${r.b}`} style={{ background: r.bg }}>
                    <b>{r.b}</b>
                    <small>{r.s}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <span className="chip fl1 rvP float" style={delay(0.7)} aria-hidden="true">
            {c.s6Chips[0]}
          </span>
          <span className="chip fl2 rvP float" style={delay(0.9)} aria-hidden="true">
            {c.s6Chips[1]}
          </span>
          <p className="bl rv" style={delay(0.4)}>
            {c.s6Body}
          </p>
        </div>
      </section>

      {/* ================= S7 · OCCASIONS MARQUEE ================= */}
      <section className={`panel s7 ${inC("s7")}`} data-sec="s7">
        <div className="s7-in">
          <h2 className="disp rv">Gift by occasion</h2>
          <p className="script rv" style={delay(0.2)}>
            {c.s7Script}
          </p>
          <div className="mq rv" style={delay(0.35)}>
            <div className="mq-t">
              {[0, 1].map((copy) =>
                c.occasions.map((o, i) => (
                  <a
                    key={`${mode}-${copy}-${o.t}`}
                    className="oc"
                    href="#how"
                    tabIndex={copy ? -1 : undefined}
                    aria-hidden={copy ? true : undefined}
                    style={{ background: OCC_BG[i] }}
                  >
                    <b>{o.t}</b>
                    <img src={o.img} alt="" width={110} height={110} />
                  </a>
                )),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= S8 · FAQ ================= */}
      <section id="faq" className={`panel s8 ${inC("s8")}`} data-sec="s8">
        <div className="wrap s8-in">
          <div>
            <h2 className="disp rv">Good</h2>
            <p className="script rv" style={delay(0.15)}>
              questions.
            </p>
            <p className="rv faq-note" style={delay(0.25)}>
              Still unsure?{" "}
              <a href={whatsAppChatUrl()} target="_blank" rel="noopener noreferrer">
                Message us on WhatsApp
              </a>{" "}
              and a real person answers.
            </p>
          </div>
          <div className="rv" style={delay(0.2)}>
            {c.faqs.map((q) => (
              <details key={`${mode}-${q.q}`}>
                <summary>
                  {q.q}
                  <span className="pl2">
                    <PlusIcon />
                  </span>
                </summary>
                <p>{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className={`panel ft ${inC("s9")}`} data-sec="s9">
        <div className="wrap">
          <div className="ft-cta">
            <h2 className="disp rv">Give with</h2>
            <p className="script rv" style={delay(0.2)}>
              confidence.
            </p>
            <div className="rv" style={delay(0.35)}>
              <MainCta mode={mode} className="btn" placement="footer" />
            </div>
          </div>
          <div className="ft-b">
            <div>
              <span className="wm" style={{ fontSize: 40 }}>
                send<span>ebun</span>
              </span>
              <p className="script ft-tag">Gift like you’re there.</p>
              <p>
                We’re building gifting and rewards infrastructure: businesses, campaigns and partners issue trackable
                rewards, and merchants handle fulfilment.
              </p>
              <p>SendEbun is a product of TadecLabs Innovations, registered in Nigeria. Part of the iDICE Startup Bridge Founders Lab, Cohort 2.</p>
            </div>
            <nav aria-label="Gifts">
              <span>Gifts</span>
              <a href="#gifts">Spa and pampering</a>
              <a href="#gifts">Gift by occasion</a>
              <a href="#how">How it works</a>
            </nav>
            <nav aria-label="Company">
              <span>Company</span>
              <a href={companyStartUrl("corporate")}>SendEbun for business</a>
              <PartnerButton placement="footer">Become a partner</PartnerButton>
              <a href="#faq">FAQ</a>
              <a href="/survey">Survey</a>
            </nav>
            <nav aria-label="Contact">
              <span>Talk to us</span>
              <a href={whatsAppChatUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a href={`mailto:${businessDetails.email}`}>{businessDetails.email}</a>
              <a href={`tel:${businessDetails.phone}`}>{businessDetails.phone}</a>
              <a href={`https://www.instagram.com/${businessDetails.instagram}/`} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </nav>
          </div>
          <div className="ft-c">
            <span>© {new Date().getFullYear()} TadecLabs Innovations · ebun.com.ng · Nigeria</span>
            <span>
              <a href={`mailto:${businessDetails.email}`}>Contact</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
