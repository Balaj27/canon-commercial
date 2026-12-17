const MAX_BODY_BYTES = 4096;
const PHONE = /^\([0-9]{3}\) [0-9]{3}-[0-9]{4}$/;
const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function readSubmission(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;

  const bytes = new Uint8Array(MAX_BODY_BYTES);
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (length + value.byteLength > bytes.length) {
      await reader.cancel();
      return null;
    }
    bytes.set(value, length);
    length += value.byteLength;
  }

  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, length)));
}

function validName(value) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= 100;
}

function validSubmission(data) {
  return data?.termsAccepted === true
    && validName(data.firstName)
    && validName(data.lastName)
    && typeof data.phone === "string" && PHONE.test(data.phone)
    && typeof data.email === "string" && data.email.length <= 254 && EMAIL.test(data.email)
    && typeof data.requestId === "string" && UUID.test(data.requestId);
}

export async function submit(request, env, getAttachment, { path = "/investor-request", ipHeader = "CF-Connecting-IP" } = {}) {
  const headers = new Headers({ "Cache-Control": "no-store", Vary: "Origin" });
  const origin = request.headers.get("Origin");
  const allowedOrigins = env.ALLOWED_ORIGINS?.split(",").map((value) => value.trim());
  if (origin && allowedOrigins?.includes(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  }

  function reply(status, error) {
    return Response.json(error ? { error } : { ok: true }, { status, headers });
  }

  if (new URL(request.url).pathname.replace(/\/$/, "") !== path) return reply(404, "Not found.");
  if (!headers.has("Access-Control-Allow-Origin")) return reply(403, "Origin not allowed.");
  if (request.method === "OPTIONS") {
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    headers.set("Access-Control-Max-Age", "600");
    return new Response(null, { status: 204, headers });
  }
  if (request.method !== "POST") {
    headers.set("Allow", "POST, OPTIONS");
    return reply(405, "Method not allowed.");
  }
  if (!env.RESEND_API_KEY || !env.RESEND_FROM) return reply(503, "Email delivery is unavailable.");
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415, "Expected a JSON request.");
  }

  try {
    const ip = request.headers.get(ipHeader);
    if (!ip || !(await env.IP_LIMIT.limit({ key: ip })).success) {
      return reply(429, "Too many requests.");
    }

    const data = await readSubmission(request).catch(() => null);
    if (!validSubmission(data)) return reply(400, "Invalid form submission.");

    const key = new TextEncoder().encode(data.email.toLowerCase());
    const digest = await crypto.subtle.digest("SHA-256", key);
    const recipientHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    if (!(await env.RECIPIENT_LIMIT.limit({ key: recipientHash })).success) {
      return reply(429, "Too many requests.");
    }

    const attachment = await getAttachment();
    if (!attachment) return reply(503, "Email delivery is unavailable.");
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `investor-summary/${data.requestId}/${recipientHash}`,
      },
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        from: env.RESEND_FROM,
        to: [data.email],
        subject: "Cannon Commercial Holdings, Inc. | Investor materials",
        text: [
          "Thank you for requesting investor materials from Cannon Commercial Holdings, Inc.",
          "The investor summary you requested is attached.",
          "Cannon Commercial Holdings, Inc.",
        ].join("\n\n"),
        attachments: [{
          filename: "Cannon Commercial Holdings, Inc. - Investor Summary.pdf",
          content: attachment,
        }],
      }),
    });

    if (!result.ok) {
      const failure = await result.json().catch(() => null);
      const code = typeof failure?.name === "string" && /^[a-z_]{1,60}$/.test(failure.name) ? failure.name : undefined;
      console.error("Resend rejected an investor email", { status: result.status, code });
      return reply(502, "Email delivery is temporarily unavailable.");
    }
    return reply(200);
  } catch {
    console.error("Investor email request failed");
    return reply(502, "Email delivery is temporarily unavailable.");
  }
}
