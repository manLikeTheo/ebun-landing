"use client";

// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
// The artwork is SVG (watercolour washes, illustrations). next/image serves SVG
// unoptimised, so plain <img> with explicit loading hints is the honest choice.
/* eslint-disable @next/next/no-img-element */
import { PrimaryCta } from "./Cta";
import { companyStartUrl } from "@/lib/links";
import { useLaunched } from "../hooks/useLaunchClock";

export default function FinalCall() {
  const launched = useLaunched();
  return (
    <div className="fin">
      <div className="fin-band">
        <img
          src="/landing/wash-ac6b8c74.svg"
          alt=""
          className="paint"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
      </div>
      <h2 className="fin-h">SOMEONE DESERVES TO FEEL CELEBRATED.</h2>
      <p className="fin-s">
        {launched
          ? "It takes minutes to send. It lasts much longer than that. We’re live. Send the first one."
          : "It takes minutes to send. It lasts much longer than that. Join early access and send the first one."}
      </p>
      <div className="fin-b">
        <PrimaryCta className="cta" placement="final_cta" />
        <a href={companyStartUrl("corporate")} className="pillbtn">
          SendEbun for business
        </a>
      </div>
      <div className="fin-art">
        <div className="fa1">
          <img
            src="/landing/art-c7cb12d4.svg"
            alt="A stack of wrapped gifts with ribbon bows and a SendEbun to/from stamp"
            style={{ display: "block", height: "100%", width: "auto", overflow: "visible" }}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="fa2">
          <img
            src="/landing/art-df9b0413.svg"
            alt="A wrapped gift seen from above, with painted stripes, a tied ribbon bow and SendEbun stamps"
            style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
