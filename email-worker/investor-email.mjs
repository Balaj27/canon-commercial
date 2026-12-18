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
const paragraphStyle = "margin:0 0 18px;line-height:1.65";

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
  const textOptions = subscriptions.map(({ name, description }) => `- ${name}: ${description}`);
  const htmlOptions = subscriptions.map(({ name, description, url }) =>
    `<tr><td style="padding:0 0 20px">
      <p style="margin:0 0 10px;color:#465267;font-size:14px;line-height:1.5">${description}</p>
      ${url ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td bgcolor="#182d46" style="border-radius:6px"><a href="${url.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}" style="display:inline-block;padding:12px 18px;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none;line-height:20px">${name}</a></td>
      </tr></table>` : `<p style="margin:0"><strong>${name}:</strong> Reply to request the subscription link.</p>`}
    </td></tr>`
  );

  return {
    subject: "Cannon Commercial Holdings, Inc. | Investor materials",
    text: [
      ...introduction,
      "If you decide to move forward with an investment, open the formatted email to use the subscription buttons or reply for the appropriate link.",
      textOptions.join("\n"),
      ...closing,
      ...signatures.map((lines) => lines.join("\n")),
    ].join("\n\n"),
    html: `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Investor Materials</title></head>
<body style="margin:0;background-color:#edf1f5">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#edf1f5">
    <tr><td align="center" style="padding:24px 12px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:620px;border:1px solid #dce3eb;border-radius:12px">
        <tr><td bgcolor="#0b1a2c" style="padding:25px 26px;border-top:4px solid #a32323;border-radius:11px 11px 0 0">
          <p style="margin:0 0 7px;color:#dce3eb;font:14px/1.4 Arial,sans-serif">Cannon Commercial Holdings, Inc.</p>
          <h1 style="margin:0;color:#ffffff;font:normal 34px/1.15 Georgia,serif">Investor Materials</h1>
        </td></tr>
        <tr><td style="padding:26px;color:#182b43;font:16px/1.65 Arial,sans-serif">
          ${introduction.map((paragraph) => `<p style="${paragraphStyle}">${paragraph}</p>`).join("\n")}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f6f9" style="border-left:3px solid #a32323;margin-bottom:22px">
            <tr><td style="padding:18px 18px 0;color:#182b43;font:15px/1.55 Arial,sans-serif">
              <p style="${paragraphStyle}">${subscriptionIntro}</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${htmlOptions.join("\n")}</table>
            </td></tr>
          </table>
          ${closing.map((paragraph) => `<p style="${paragraphStyle}">${paragraph}</p>`).join("\n")}
          ${signatures.map(([name, phone, email]) => `<p style="margin:0 0 15px;font-size:14px;line-height:1.55"><strong style="font-size:16px">${name}</strong><br><a href="tel:+1-${phone}" style="color:#182d46">${phone}</a><br><a href="mailto:${email}" style="color:#182d46;overflow-wrap:anywhere">${email}</a></p>`).join("\n")}
          <div style="border-top:1px solid #dce3eb;margin-top:20px;padding-top:16px">
            <img src="cid:${logoId}" alt="Cannon Commercial Holdings, Inc." width="106" style="display:block;width:106px;height:auto;border:0">
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
    attachments: [
      { filename: "Cannon Investor Executive Summary.pdf", content: summary },
      { filename: "Cannon Commercial Holdings - Private Placement Memorandum.pdf", content: memorandum },
      { filename: "cannon-commercial-logo.png", content: logo, content_id: logoId },
    ],
  };
}
