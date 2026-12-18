// The auto-reply a cat leaves while its human is on vacation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const catAutoReply =
  "Out of office: my human is on vacation, I am on the warm laptop, and all urgent emails will be sat on strictly in order of warmth.";

const maxReplyLength = 200;
const replyLength = [...catAutoReply].length;
if (replyLength < 1 || replyLength > maxReplyLength) {
  throw new Error(`auto-reply length ${replyLength} is outside 1-${maxReplyLength}`);
}

const targetDirectory = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(targetDirectory, { recursive: true });
writeFileSync(join(targetDirectory, "entry.txt"), `${catAutoReply}\n`, "utf8");
console.log(catAutoReply);
