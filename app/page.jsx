import Image from "next/image";
import { ArrowDown, ArrowRight, Building2, Compass, MapPin, UsersRound } from "lucide-react";
import BoardOfDirectors from "./board-of-directors";
import InvestorForm from "./investor-form";
import Newsroom from "./newsroom";
import { SiteFooter, SiteHeader } from "./site-chrome";

const executives = [
  {
    initials: "CV",
    name: "Chip Voss",
    role: "President & Chief Executive Officer",
    bio: "Chip brings more than two decades of banking and finance experience, including serving as president and chief credit officer of a Houston commercial bank.",
    focus: "Strategy, culture, risk and operations",
  },
  {
    initials: "JE",
    name: "Jimmy Echols",
    role: "Chief Banking Officer",
    bio: "Jimmy brings more than two decades of banking, finance and real estate investing experience, with deep relationships across Houston and Texas.",
    focus: "Revenue growth, banking teams and client relationships",
  },
];

const directors = [
  { name: "Nadeem Abassi", bio: "Co-owner of Aria Developers, with roughly 30 years in business and real estate. He leads the firm’s financing and capital activities." },
  { name: "Aaslam Nazarali", bio: "Co-owner of Aria Developers and co-founder of Graywood Properties. He oversees property operations and financial performance." },
  { name: "Daniel Ron", bio: "Co-founder and managing partner of Scarlet Capital, with investment and asset management experience at Starwood Capital Group." },
  { name: "Clifton “Cappy” Payne", bio: "Texas community banker and certified public accountant who spent 40 years with Guaranty Bank & Trust and Guaranty Bancshares." },
  { name: "Christin Chandler", bio: "Houston entrepreneur and founder of Stratos Legal. She co-founded Stratos Title, where she oversees operations and business development." },
  { name: "Tony Hernandez", bio: "President and CEO of Amistad Bank, where he oversees business development, credit administration and mortgage operations." },
];

const priorities = [
  { icon: Building2, title: "Commercial by design", text: "Specialized lending, deposit and treasury services for small and mid-sized Texas businesses." },
  { icon: UsersRound, title: "Local relationships", text: "Bankers with decision-making authority, clear communication and a direct line to the people they serve." },
  { icon: Compass, title: "Rooted in Texas", text: "A plan to build a Houston-area headquarters and preserve Amistad Bank’s presence in Del Rio." },
];

export default function Home() {
  return (
    <>
      <SiteHeader home />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <Image className="hero-image" src="/houston-skyline.webp" alt="" fill preload sizes="100vw" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Texas commercial banking</p>
              <h1 id="hero-title">A sharper focus.<br /><em>A stronger bank.</em></h1>
              <p className="hero-description">Local decisions, disciplined execution and a banking team built around Texas businesses.</p>
              <a href="#leadership" className="hero-link"><span><ArrowDown size={17} aria-hidden="true" /></span> Meet the leadership</a>
            </div>
            <InvestorForm />
          </div>
        </section>

        <div className="location-band">
          <div className="container location-inner">
            <span><MapPin size={17} aria-hidden="true" /> Houston, Texas</span>
            <span className="location-line" aria-hidden="true" />
            <span><MapPin size={17} aria-hidden="true" /> Del Rio, Texas</span>
          </div>
        </div>

        <section id="leadership" className="leadership section-space" aria-labelledby="leadership-title">
          <div className="container">
            <div className="section-heading leadership-heading">
              <div>
                <p className="eyebrow">Leadership</p>
                <h2 id="leadership-title">Built by <em>bankers.</em></h2>
              </div>
              <p>Chip Voss and Jimmy Echols met in graduate school at Texas A&amp;M and have worked together since 2013.</p>
            </div>
            <div className="executive-grid">
              {executives.map((person) => (
                <article className="executive-card" key={person.name}>
                  <span className="monogram" aria-hidden="true">{person.initials}</span>
                  <h3>{person.name}</h3>
                  <p className="executive-role">{person.role}</p>
                  <p className="executive-bio">{person.bio}</p>
                  <p className="executive-focus"><ArrowRight size={16} aria-hidden="true" /> {person.focus}</p>
                </article>
              ))}
            </div>
            <BoardOfDirectors directors={directors} />
          </div>
        </section>

        <section id="about" className="about section-space" aria-labelledby="about-title">
          <div className="container about-inner">
            <div className="about-visual">
              <Image src="/commercial-architecture.webp" alt="" fill sizes="(max-width: 780px) 100vw, 40vw" />
            </div>
            <div className="section-heading about-copy">
              <p className="eyebrow">About Canon Commercial</p>
              <h2 id="about-title">Commercial banking.<br /><em>Closer to home.</em></h2>
              <p>Our plan is to build on Amistad Bank’s Texas community banking roots and develop a commercial bank serving businesses in Houston and Del Rio.</p>
              <ul className="priorities">
                {priorities.map(({ icon: Icon, title, text }) => (
                  <li key={title}>
                    <span className="priority-icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                    <div><h3>{title}</h3><p>{text}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Newsroom />
      </main>

      <SiteFooter home />
    </>
  );
}
