import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { companyName } from "./brand";
import MobileNavigation from "./mobile-navigation";

function Brand({ home }) {
  return (
    <a href={home ? "#top" : "/"} className="brand" aria-label={`${companyName} Home`}>
      <span className="brand-mark"><Image src="/cannon-mark.png" width={76} height={70} alt="" /></span>
      <span className="brand-type">Cannon Commercial<span> Holdings, Inc.</span></span>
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
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} {companyName}</small>
          <a href="/disclosures/" aria-current={home ? undefined : "page"}>Terms &amp; Disclosures <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
