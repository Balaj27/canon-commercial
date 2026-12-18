import { Buffer } from "node:buffer";
import summary from "./private/investor-executive-summary.bin";
import memorandum from "./private/private-placement-memorandum.bin";
import logo from "./email-logo.bin";
import { submit } from "./submit.mjs";

const materials = {
  summary: Buffer.from(summary).toString("base64"),
  memorandum: Buffer.from(memorandum).toString("base64"),
  logo: Buffer.from(logo).toString("base64"),
};

export default {
  fetch(request, env) {
    return submit(request, env, () => materials);
  },
};
