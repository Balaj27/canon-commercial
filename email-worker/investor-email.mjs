const introduction = [
  "Thank you for your interest in Cannon Commercial Holdings, Inc.",
  "Attached for your review are the Executive Summary and Private Placement Memorandum (PPM), which provide an overview of the investment opportunity.",
];

const closing = [
  "Please don't hesitate to reply to this email or contact Chip or Jimmy directly with any questions, comments, or requests for additional information. We would also be happy to provide PDF copies of the Subscription Agreements.",
  "We welcome the opportunity to meet with you in person or schedule a Teams call to discuss the opportunity in greater detail and answer any questions you may have.",
  "Thank you again for your interest and we hope to speak with you soon.",
  "Kind regards,",
];

const signatures = [
  ["Chip Voss", "832-278-8701", "cvoss@cannon-commercial.com"],
  ["Jimmy Echols", "713-304-3446", "jechols@cannon-commercial.com"],
];

const logoId = "cannon-commercial-logo";

function subscriptionLink(value) {
  if (!value || !URL.canParse(value)) return null;
  const url = new URL(value);
  return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
}

export function investorEmail(env, { summary, memorandum, logo }) {
  const subscriptions = [
    { name: "Individual Investor", description: "For investments held in your individual name.", url: subscriptionLink(env.INDIVIDUAL_SUBSCRIPTION_URL) },
    { name: "Entity Investor", description: "For investments made through an entity, such as an LLC, LP, or IRA.", url: subscriptionLink(env.ENTITY_SUBSCRIPTION_URL) },
  ];
  const subscriptionIntro = subscriptions.every(({ url }) => url)
    ? "If you decide to move forward with an investment, you may use the appropriate link below to complete the subscription process:"
    : "If you decide to move forward with an investment, you may use the appropriate link below when available or reply to this email for help with the subscription process:";
  const textOptions = subscriptions.map(({ name, description, url }) =>
    `- ${name}: ${description} ${url ?? "Reply to request the subscription link."}`
  );
  const htmlOptions = subscriptions.map(({ name, description, url }) => {
    const link = url
      ? `<a href="${url.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}">Complete subscription</a>`
      : "Reply to request the subscription link.";
    return `<li><strong>${name}:</strong> ${description} ${link}</li>`;
  });

  return {
    subject: "Cannon Commercial Holdings, Inc. | Investor materials",
    text: [
      ...introduction,
      subscriptionIntro,
      textOptions.join("\n"),
      ...closing,
      ...signatures.map((lines) => lines.join("\n")),
    ].join("\n\n"),
    html: [
      ...introduction.map((paragraph) => `<p>${paragraph}</p>`),
      `<p>${subscriptionIntro}</p><ul>${htmlOptions.join("")}</ul>`,
      ...closing.map((paragraph) => `<p>${paragraph}</p>`),
      ...signatures.map(([name, phone, email]) => `<p><strong>${name}</strong><br><a href="tel:+1-${phone}">${phone}</a><br><a href="mailto:${email}">${email}</a></p>`),
      `<p><img src="cid:${logoId}" alt="Cannon Commercial Holdings, Inc." width="140" style="display:block;height:auto"></p>`,
    ].join("\n"),
    attachments: [
      { filename: "Cannon Investor Executive Summary.pdf", content: summary },
      { filename: "Cannon Commercial Holdings - Private Placement Memorandum.pdf", content: memorandum },
      { filename: "cannon-commercial-logo.png", content: logo, content_id: logoId },
    ],
  };
}
