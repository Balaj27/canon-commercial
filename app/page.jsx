import Image from "next/image";
import { ArrowRight, Building2, Compass, MapPin, UsersRound } from "lucide-react";
import InvestorForm from "./investor-form";
import Newsroom from "./newsroom";
import { SiteFooter, SiteHeader } from "./site-chrome";

const executives = [
  {
    name: "Chip Voss",
    role: "President & Chief Executive Officer",
    bio: "Chip brings more than two decades of banking and finance experience, including serving as President and Chief Credit Officer of a Houston commercial bank.",
    focus: "Strategy, culture, risk and operations",
  },
  {
    name: "Jimmy Echols",
    role: "Chief Banking Officer",
    bio: "Jimmy brings more than two decades of banking, finance and real estate investing experience, with deep relationships across Houston and Texas.",
    focus: "Revenue growth, banking teams and client relationships",
  },
];

const directors = [
  "Nadeem Abassi", "Daniel Ron",
  "Aaslam Nazarali", "Christin Chandler",
  "Cappy Payne", "Tony Hernandez",
];

const priorities = [
  { icon: Building2, title: "Commercial by design", text: "Specialized lending, deposit and treasury services for small and mid-sized Texas businesses." },
  { icon: UsersRound, title: "Local relationships", text: "Bankers with decision-making authority, clear communication and a direct line to the people they serve." },
  { icon: Compass, title: "Rooted in Texas", text: "A plan to build a Houston-area headquarters and preserve Amistad Bank’s presence in Del Rio." },
];

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <SiteHeader home />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <Image className="hero-image" src="/houston-skyline.webp" alt="Downtown Houston’s skyline at dusk" fill preload sizes="100vw" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Texas Commercial Banking</p>
              <h1 id="hero-title">A sharper focus.<br /><em>A stronger bank.</em></h1>
              <p className="hero-description">Local decisions by subject matter experts, disciplined execution, and a banking team built around Texas businesses.</p>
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

        <section id="about" className="about section-space" aria-labelledby="about-title">
          <div className="container about-inner">
            <figure className="about-figure">
              <div className="about-visual">
                <Image src="/houston-pennzoil-place.webp" alt="Looking up between the towers of Pennzoil Place in downtown Houston" fill sizes="(max-width: 780px) 100vw, 40vw" />
              </div>
              <figcaption>Pennzoil Place. Photo by <a href="https://commons.wikimedia.org/wiki/File:2024-0109-Pennzoil_Place_gap.jpg">Bobak Ha’Eri</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. Resized and framed to fit.</figcaption>
            </figure>
            <div className="section-heading about-copy">
              <h2 id="about-title">Commercial banking.<br /><em>Closer to home.</em></h2>
              <p>Our plan is to build on Amistad Bank’s Texas community banking roots to develop a commercial bank serving businesses in Houston and Del Rio.</p>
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

        <section id="leadership" className="leadership section-space" aria-labelledby="leadership-title">
          <div className="container">
            <div className="section-heading leadership-heading">
              <h2 id="leadership-title">Built by <em>bankers.</em></h2>
              <p>Chip Voss and Jimmy Echols have worked together since 2013.</p>
            </div>
            <div className="executive-grid">
              {executives.map((person) => (
                <article className="executive-card" key={person.name}>
                  <h3>{person.name}</h3>
                  <p className="executive-role">{person.role}</p>
                  <p className="executive-bio">{person.bio}</p>
                  <p className="executive-focus"><ArrowRight size={16} aria-hidden="true" /> {person.focus}</p>
                </article>
              ))}
            </div>
            <section className="board" aria-labelledby="board-title">
              <h3 id="board-title">Board of Directors</h3>
              <ul className="board-names" role="list">
                {directors.map((name) => <li key={name}>{name}</li>)}
              </ul>
            </section>
          </div>
        </section>
        <Newsroom />
      </main>

      <SiteFooter home />
    </>
  );
}
