import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata = {
  title: "Terms and Disclosures",
  alternates: { canonical: "/disclosures/" },
  description: "Terms and disclosures for Cannon Commercial Holdings, Inc. investor presentation materials.",
};

export default function DisclosuresPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <article aria-labelledby="disclosures-title">
          <header className="disclosures-heading">
            <div className="container disclosures-width">
              <h1 id="disclosures-title">Terms and Disclosures</h1>
            </div>
          </header>
          <div className="container disclosures-width disclosures-copy">
            <p>Cannon Commercial Holdings, Inc. (“<strong><em>CCH</em></strong>”) has prepared, or will be preparing, a Confidential Private Placement Memorandum for the offering to which these presentation materials relate. Before subscribing to purchase any of our securities, you should read the Private Placement Memorandum, together with all other documents included therewith, in their entirety.</p>

            <p>These presentation materials and any oral statements made in connection with these presentation materials contain “forward-looking statements” (as defined in the Private Securities Litigation Reform Act of 1995) regarding CCH. For example, statements concerning projections, predictions, expectations, estimates or forecasts and statements that describe our objectives, future performance, plans or goals are, or may be, forward-looking statements. These forward-looking statements reflect management’s current expectations concerning future results and events, and can generally be identified by the use of such words as “believe,” “expect,” “anticipate,” “intend,” “project,” “plan,” “estimate,” “foresee” or words of similar meaning, or future conditional words such as “will,” “would,” “should,” “could” or “may.”</p>

            <p>Forward-looking statements involve known and unknown risks, uncertainties and other factors, as well as projections or macroeconomic and industry trends, which are inherently unreliable due to the multiple factors that impact economic trends, that may cause our actual results, performance or achievements to materially differ from any future results, performance and achievements expressed or implied by these statements.</p>

            <p>You should not place undue reliance on forward-looking statements, which speak only as of the date on which the forward-looking statements are made. We assume no obligation to update or revise any forward-looking statements or to update the reasons why actual results could differ from those projected in the forward-looking statements. Other factors not identified above, including those described in the Private Placement Memorandum, may also cause actual results to differ materially from those described in our forward-looking statements. You should understand that it is not possible to predict or identify all such risks and uncertainties. Consequently, you should not consider these risks and uncertainties, or any other risks described herein, to be a complete discussion of all potential risks and uncertainties associated with CCH or our securities.</p>

            <p>These presentation materials may include industry and trade association data, forecasts and information based, in part, upon data, forecasts and information obtained from independent trade associations, industry publications and surveys, government agencies and other information available to us, which information may be specific to particular markets or geographic locations. Some data may also be based on our good faith estimates, which are derived from management’s knowledge of the industry and independent sources. Industry publications, surveys and forecasts generally state that the information contained therein has been obtained from sources believed to be reliable. Although we believe these sources are reliable, we have not independently verified the information. While we are not aware of any misstatements regarding any industry data presented herein, our estimates involve risks and uncertainties and are subject to change based on various factors, including those discussed in the Private Placement Memorandum. Similarly, we believe our internal research is reliable, even though such research has not been verified by any independent sources.</p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
