// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
import { PrimaryCta, PartnerButton } from "./Cta";
import { companyStartUrl, whatsAppChatUrl } from "@/lib/links";
import { businessDetails } from "@/lib/business-details";

export default function Footer() {
  return (
    <footer className="ft2">
      <div className="ft2-in">
        <div className="ft2-cols">
          <div>
            <b>SendEbun</b>
            <a href="#how">How it works</a>
            <a href="#gifts">Gifts</a>
            <a href={companyStartUrl("corporate")}>SendEbun for business</a>
            <PartnerButton>Become a partner</PartnerButton>
          </div>
          <div>
            <b>Get in touch</b>
            <a href={`mailto:${businessDetails.email}`}>{businessDetails.email}</a>
            <a href={`tel:${businessDetails.phone}`}>+234 816 862 8936</a>
            <a href={whatsAppChatUrl()} target="_blank" rel="noopener noreferrer">
              WhatsApp chat
            </a>
            <a
              href={`https://www.instagram.com/${businessDetails.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram · @{businessDetails.instagram}
            </a>
          </div>
          <div>
            <b>The business behind it</b>
            <span>
              We’re building gifting and rewards infrastructure: businesses, campaigns and partners issue trackable
              rewards, and merchants handle fulfilment.
            </span>
            <span>SendEbun is a product of TadecLabs Innovations, registered in Nigeria.</span>
            <span>Part of the iDICE Startup Bridge Founders Lab, Cohort 2.</span>
          </div>
          <div className="ft2-tag">
            <b>Gift like you’re there.</b>
            <PrimaryCta className="join" placement="footer" />
          </div>
        </div>
        <div className="ft2-word" aria-hidden="true">
          sendebun
        </div>
        <div className="ft2-base">
          <span>© {new Date().getFullYear()} TadecLabs Innovations · ebun.com.ng · Nigeria</span>
          <span>
            <a href="/survey">Survey</a>
            <a href={`mailto:${businessDetails.email}`}>Contact</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
