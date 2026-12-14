import { ArrowUpRight } from "lucide-react";

const noticeSource = "https://830times.com/wp-content/uploads/2026/12/830-times-12-11-web.pdf#page=21";

export default function Newsroom() {
  return (
    <section id="newsroom" className="newsroom section-space" aria-labelledby="newsroom-title">
      <div className="container newsroom-inner">
        <div className="section-heading">
          <h2 id="newsroom-title">Newsroom</h2>
        </div>
        <article className="notice" aria-labelledby="notice-title">
          <header className="notice-header">
            <div className="notice-meta">
              <span className="eyebrow">Public Notice</span>
              <time dateTime="2026-12-11">December 11, 2026</time>
            </div>
            <h3 id="notice-title">Notice of Application for Formation of Bank Holding Company</h3>
          </header>
          <p>Cannon Commercial Holdings, Inc., Rosenberg, Texas (the “Company”) has applied to the Federal Reserve Board (the “Federal Reserve”) for permission to form a bank holding company with respect to Amistad Bank, Del Rio, Texas (“Amistad Bank”). The Company intends to acquire 100 percent of the outstanding capital stock of Amistad Bank from Patrons Holdings, Inc., Dallas, Texas, which currently controls Amistad Bank. The Federal Reserve considers a number of factors in deciding whether to approve the application including the record of performance of banks we own in helping to meet local credit needs.</p>
          <p>You are invited to submit comments in writing on this application to the Federal Reserve Bank of Dallas, P.O. Box 655906, Dallas, Texas 75265-5906 or via email to comments.applications@dal.frb.org. The comment period will not end before January 10, 2027, and may be somewhat longer. The Board’s procedures for processing applications may be found at 12 C.F.R. Part 262. Procedures for processing protested applications may be found at 12 C.F.R. 262.25. To obtain a copy of the Federal Reserve Board’s procedures, or if you need more information about how to submit your comments on the application, contact Lindsey Wieck, Director, Mergers &amp; Acquisitions, at (214) 490-2183. The Federal Reserve will consider your comments and any request for a public meeting or formal hearing on the application if they are received in writing by the Federal Reserve Bank on or before the last day of the comment period.</p>
          <footer className="notice-footer">
            <a href={noticeSource}>Source: The 830 Times, p. 21 (PDF) <ArrowUpRight size={15} aria-hidden="true" /></a>
          </footer>
        </article>
      </div>
    </section>
  );
}
