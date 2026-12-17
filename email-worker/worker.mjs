import { Buffer } from "node:buffer";
import pdf from "./private/investor-summary.bin";
import { submit } from "./submit.mjs";

const attachment = Buffer.from(pdf).toString("base64");

export default {
  fetch(request, env) {
    return submit(request, env, () => attachment);
  },
};
