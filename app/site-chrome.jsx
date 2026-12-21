import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { companyName, contactEmail } from "./brand";
import MobileNavigation from "./mobile-navigation";

function Brand({ home }) {
  return (
    <a href={home ? "#top" : "/"} className="brand" aria-label={`${companyName} Home`}>
      <Image src="/cannon-wordmark.png" width={925} height={316} alt="" />
    </a>
  );
}

function Navigation({ home, footer = false }) {
  const prefix = home ? "" : "/";

  return (
    <nav aria-label={footer ? "Footer navigation" : "Main navigation"}>
      <a href={`${prefix}#about`}>About</a>
      <a href={`${prefix}#leadership`}>Leadership</a>
      <a href={`${prefix}#newsroom`}>Newsroom</a>
      <a className={footer ? undefined : "nav-button"} href={`${prefix}#investor-access`}>
        Investor Access <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </nav>
  );
}

export function SiteHeader({ home = false }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="container header-inner">
          <Brand home={home} />
          <Navigation home={home} />
          <MobileNavigation><Navigation home={home} /></MobileNavigation>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ home = false }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <Brand home={home} />
          <Navigation home={home} footer />
          <a className="back-to-top" href="#top" aria-label="Back to top"><ArrowUp size={19} aria-hidden="true" /></a>
        </div>
        <div className="footer-contact">
          <span>Houston, Texas</span>
          <span>Del Rio, Texas</span>
          <span>Contact: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></span>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} {companyName}</small>
          <a href="/disclosures/" aria-current={home ? undefined : "page"}>Terms &amp; Disclosures <ArrowUpRight size={13} aria-hidden="true" /></a>
          <small className="footer-credit">
            Built by
            <a href="https://primedeskgroup.com" target="_blank" rel="noopener noreferrer">
              <Image src="/primedesk-logo.webp" width={300} height={59} alt="PrimeDesk (opens in a new tab)" />
            </a>
          </small>
        </div>
      </div>
    </footer>
  );
}
