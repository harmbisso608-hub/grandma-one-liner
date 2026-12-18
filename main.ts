// Grandma's funniest one-line text message.
// Writes it to /output/entry.txt; the gate allows 1 to 120 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Compliment first, then the sweetly devastating question about
// the girl in the photo, routed through her parents for extra
// politeness. Classic grandma, zero malice, total damage.
const line =
  "Liked your photo, very handsome. Who is the girl, and do her parents know what her shorts are doing?";

const limit = 120;
if (line.length < 1 || line.length > limit) {
  throw new Error(`grandma text is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("grandma text must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the text we sent");
}
console.log(`grandma one-liner verified: ${line.length}/${limit} chars`);
