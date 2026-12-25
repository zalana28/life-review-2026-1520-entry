// Funniest One-Line Review of Your Own Life in 2026
// Bounty: u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd
//
// The brief asks for a single funny sentence that reads like a critic
// reviewing their own year as if it were a film they sat through:
// sharp self-roast, a quick turn, and a landing in one breath.
//
// Three candidate directions considered:
//
//   A. Star-rating verdict (chosen)
//      "★★☆☆☆ — an overlong sequel where the lead learns nothing,
//       improvises everything, and still expects applause for showing up."
//      Opens with the instant visual shorthand every film review uses,
//      then lets the em dash act as the setup -> punchline break. The
//      three-beat list escalates: no growth, no plan, unearned ego.
//      The final clause is the self-roast that lands the joke.
//
//   B. Greenlit-sequel gag
//      "Two stars: the lead was charming, the plot was missing, and
//       somehow the sequel got greenlit before the credits rolled."
//      Clean and very readable aloud, but "charming" lets the writer
//      off too easily — the roast is softer and the last beat is about
//      the studio, not about me.
//
//   C. Post-credits hope
//      "Verdict: an overlong indie where I played every role badly,
//       then stayed for the post-credits scene hoping I would improve."
//      Specific-feeling and wistful, but it drifts toward sincere.
//      The brief wants funny first; this one smiles more than it bites.
//
// Why A wins: it is the only candidate where every clause makes the
// writer look worse, the star rating does the "critic" framing in five
// characters, and the rhythm (short verdict, dash, three rising beats)
// reads aloud in exactly one breath. It also feels personal — a year
// spent improvising and expecting credit for attendance — without
// claiming any specific real event.
//
// Edit passes on the winner:
//   Pass 1: "A disappointing sequel in which the protagonist fails to
//            develop, improvises constantly, and expects praise merely
//            for appearing." — accurate, but written like an essay.
//   Pass 2: swapped essay words for critic words ("overlong", "the
//            lead", "showing up") and cut "merely" / "constantly".
//   Pass 3: added the star rating up front so the review framing is
//            instant, and tightened the list to parallel verbs
//            (learns / improvises / expects) for the read-aloud beat.
//   Final length: 123 characters, comfortably under the 160 cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 160;

const line =
  "★★☆☆☆ — an overlong sequel where the lead learns nothing, improvises everything, and still expects applause for showing up.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line: newline found.");
}

const charCount = [...line].length;
if (charCount > MAX_CHARS) {
  throw new Error(
    `Entry is ${charCount} characters, over the ${MAX_CHARS}-character cap.`,
  );
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);
console.log(`(${charCount} characters, written to ${outputPath})`);
