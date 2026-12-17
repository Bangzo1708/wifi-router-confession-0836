// One Line: Your Wi-Fi Router Finally Confesses
//
// Three candidate confessions, written for this brief:
//
// Variant 1:
// "I don't drop at 9:47pm; I wait until your movie asks the killer's name, because you have restarted me 214 times and called it fixing me."
//
// Variant 2:
// "Every night I die during the final boss because you blame me for lag, then microwave fish beside my antenna and expect loyalty."
//
// Variant 3:
// "I cut out when the plot twists because for three years you've unplugged me mid-sentence, so now I return the favor."
//
// Selection: Variant 1 wins. It sticks closest to the brief (the router
// confesses it chooses the worst moment on purpose), it is the most
// specific (9:47pm, the killer's name, 214 restarts), it avoids the
// "I need rest" cliche entirely, and the deadpan punchline — being
// restarted 214 times and having that called "fixing me" — lands as
// quiet revenge from a router that survived every movie night.

import { writeFileSync } from "node:fs";

const entry =
  "I don't drop at 9:47pm; I wait until your movie asks the killer's name, because you've restarted me 214 times and called that 'fixing me.'";

// Gate: UTF-8 text, 1-280 characters, exactly one line.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
writeFileSync(outputPath, entry, "utf8");

console.log(entry.length);
