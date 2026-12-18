import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { Readable } from "node:stream";
import { createInvestorRequestHandler } from "../api/investor-request.mjs";

const require = createRequire(import.meta.url);
const webPort = Number(process.env.LOCAL_WEB_PORT || 3000);
const [summary, memorandum, logo] = await Promise.all([
  readFile(new URL("../email-worker/private/investor-executive-summary.bin", import.meta.url)),
  readFile(new URL("../email-worker/private/private-placement-memorandum.bin", import.meta.url)),
  readFile(new URL("../email-worker/email-logo.bin", import.meta.url)),
]);

if (!Number.isInteger(webPort) || webPort < 1 || webPort > 65_535) {
  throw new Error("LOCAL_WEB_PORT must be a valid TCP port.");
}
if (!process.env.RESEND_API_KEY || [summary, memorandum].some((pdf) => pdf.subarray(0, 5).toString("ascii") !== "%PDF-")) {
  throw new Error("Local email testing requires a Resend API key and both investor PDFs.");
}

process.env.ALLOWED_ORIGINS ||= `http://localhost:${webPort},http://127.0.0.1:${webPort}`;
const materials = { summary: summary.toString("base64"), memorandum: memorandum.toString("base64"), logo: logo.toString("base64") };
const handleRequest = createInvestorRequestHandler(() => materials);
const server = createServer(async (incoming, outgoing) => {
  try {
    const headers = new Headers(incoming.headers);
    headers.set("x-vercel-forwarded-for", incoming.socket.remoteAddress);
    const hasBody = incoming.method !== "GET" && incoming.method !== "HEAD";
    const request = new Request(new URL(incoming.url, "http://127.0.0.1"), {
      method: incoming.method,
      headers,
      body: hasBody ? Readable.toWeb(incoming) : undefined,
      duplex: "half",
    });
    const response = await handleRequest(request);
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    outgoing.writeHead(500, { "Content-Type": "application/json" });
    outgoing.end(JSON.stringify({ error: "Local email request failed." }));
  }
});

server.listen(0, "127.0.0.1");
await once(server, "listening");
const apiOrigin = `http://127.0.0.1:${server.address().port}`;
console.log(`Local investor email endpoint is ready at ${apiOrigin}/api/investor-request`);

const next = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", "--port", String(webPort)], {
  env: {
    ...process.env,
    INVESTOR_EMAIL_LOCAL_DEV_PORT: String(webPort),
    NEXT_PUBLIC_INVESTOR_FORM_ENDPOINT: `${apiOrigin}/api/investor-request`,
  },
  stdio: "inherit",
});

next.once("error", (error) => {
  console.error(error);
  server.close();
  process.exitCode = 1;
});
next.once("exit", (code) => {
  server.close();
  process.exitCode = code ?? 0;
});
