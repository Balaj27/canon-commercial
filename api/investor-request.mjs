import { Buffer } from "node:buffer";
import { readFile } from "node:fs/promises";
import { submit } from "../email-worker/submit.mjs";

const productionOrigins = [
  "https://cannon-commercial.vercel.app",
  "https://cannon-commercial.com",
  "https://www.cannon-commercial.com",
].join(",");
const sender = "Cannon Commercial Investor Relations <info@cannon-commercial.com>";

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

class AttachmentError extends Error {}

async function loadPdf(variable) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const configuredUrl = process.env[variable] ?? "";
  const attachmentUrl = URL.canParse(configuredUrl) ? new URL(configuredUrl) : null;
  if (!token) throw new AttachmentError("BLOB_READ_WRITE_TOKEN is missing.");
  if (attachmentUrl?.protocol !== "https:" || !attachmentUrl.hostname.endsWith(".private.blob.vercel-storage.com")
    || attachmentUrl.username || attachmentUrl.password || attachmentUrl.port) {
    throw new AttachmentError(`${variable} must be a private Vercel Blob URL.`);
  }

  const result = await fetch(attachmentUrl, {
    headers: { Authorization: `Bearer ${token}` },
    redirect: "error",
    signal: AbortSignal.timeout(8_000),
  });
  if (!result.ok) throw new AttachmentError(`Private Blob for ${variable} returned HTTP ${result.status}.`);

  const pdf = Buffer.from(await result.arrayBuffer());
  if (pdf.subarray(0, 5).toString("ascii") !== "%PDF-") {
    throw new AttachmentError(`The private Blob for ${variable} must contain a PDF.`);
  }
  return pdf.toString("base64");
}

export function createInvestorRequestHandler(getMaterials) {
  return (request) => {
    return submit(request, {
      ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS || productionOrigins,
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      RESEND_FROM: process.env.RESEND_FROM || sender,
      INDIVIDUAL_SUBSCRIPTION_URL: process.env.INDIVIDUAL_SUBSCRIPTION_URL,
      ENTITY_SUBSCRIPTION_URL: process.env.ENTITY_SUBSCRIPTION_URL,
      IP_LIMIT: ipLimit,
      RECIPIENT_LIMIT: recipientLimit,
    }, getMaterials, {
      path: "/api/investor-request",
      ipHeader: "x-vercel-forwarded-for",
    });
  };
}

export default {
  fetch: createInvestorRequestHandler(async () => {
    try {
      const [summary, memorandum, logo] = await Promise.all([
        loadPdf("INVESTOR_EXECUTIVE_SUMMARY_BLOB_URL"),
        loadPdf("INVESTOR_PPM_BLOB_URL"),
        readFile(new URL("../email-worker/email-logo.bin", import.meta.url)),
      ]);
      return { summary, memorandum, logo: logo.toString("base64") };
    } catch (error) {
      console.error("Investor attachments unavailable", error instanceof AttachmentError ? error.message : "Unable to load the PDF or email logo.");
      return null;
    }
  }),
};
