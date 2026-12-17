import { Buffer } from "node:buffer";
import { submit } from "../email-worker/submit.mjs";

const productionOrigins = [
  "https://canon-commercial.vercel.app",
  "https://cannon-commercial.com",
  "https://www.cannon-commercial.com",
].join(",");
const sender = "Cannon Commercial Investor Relations <investors@cannon-commercial.com>";

// These counters are scoped to the current function instance.
function rateLimiter(maxRequests) {
  const counts = new Map();
  let resetAt = 0;

  return {
    limit({ key }) {
      const now = Date.now();
      if (now >= resetAt) {
        counts.clear();
        resetAt = now + 60_000;
      }
      const count = counts.get(key) ?? 0;
      if (count >= maxRequests || counts.size >= 5000) return { success: false };
      counts.set(key, count + 1);
      return { success: true };
    },
  };
}

const ipLimit = rateLimiter(8);
const recipientLimit = rateLimiter(3);

async function loadAttachment() {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const attachmentUrl = new URL(process.env.INVESTOR_PDF_BLOB_URL);
  if (!token || attachmentUrl.protocol !== "https:" || !attachmentUrl.hostname.endsWith(".private.blob.vercel-storage.com")
    || attachmentUrl.username || attachmentUrl.password || attachmentUrl.port) {
    throw new Error("A private Vercel Blob URL and token are required.");
  }

  const result = await fetch(attachmentUrl, {
    headers: { Authorization: `Bearer ${token}` },
    redirect: "error",
    signal: AbortSignal.timeout(8_000),
  });
  if (!result.ok) throw new Error("Unable to read the investor PDF.");

  const pdf = Buffer.from(await result.arrayBuffer());
  if (pdf.subarray(0, 5).toString("ascii") !== "%PDF-") {
    throw new Error("The attachment must be a PDF.");
  }
  return pdf.toString("base64");
}

export function createInvestorRequestHandler(getAttachment) {
  return (request) => {
    return submit(request, {
      ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS || productionOrigins,
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      RESEND_FROM: process.env.RESEND_FROM || sender,
      IP_LIMIT: ipLimit,
      RECIPIENT_LIMIT: recipientLimit,
    }, getAttachment, {
      path: "/api/investor-request",
      ipHeader: "x-vercel-forwarded-for",
    });
  };
}

export default {
  fetch: createInvestorRequestHandler(loadAttachment),
};
