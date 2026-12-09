// Ported from the SendEbun Website Concept board "Landing page v4 · Clear messaging".
import Link from "next/link";
import { PrimaryCta, PartnerButton } from "./Cta";

export default function Header() {
  return (
    <header className="nav">
      <nav aria-label="Main" className="nav-in">
        <div className="nav-l">
          <Link href="/" className="logo" aria-label="SendEbun home">
            sendebun
          </Link>
          <a href="#how" className="ln">
            How it works
          </a>
          <a href="#gifts" className="ln">
            Gifts
          </a>
          <a href="#business" className="ln">
            For business
          </a>
          <PartnerButton className="ln">Become a partner</PartnerButton>
        </div>
        <div className="nav-r">
          <a href="#faq" className="help" aria-label="Questions">
            <svg
              aria-hidden="true"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path>
            </svg>
          </a>
          <PrimaryCta className="join" placement="navbar" />
        </div>
      </nav>
    </header>
  );
}
