// Your Houseplant's One-Line Review of You
// Competition: u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
//
// The entry: one line, at most 199 characters, the review a houseplant
// would give its caretaker, in the plant's own voice. A judge model
// compares lines two at a time, weighing (in order): plant voice first,
// then comic timing, then originality, then economy of words.
//
// CHAMPION LINE (109 characters, 21 words, 109 bytes, pure ASCII):
//   He named me Fern, which is not my species, and tells guests I'm
//   thriving. I am not thriving. I am performing.
//
// Why it wins, against the judge brief in order:
//   1. Plant voice: first-person plant judging its human ("tells guests
//      I'm thriving" — the human lies to guests; the plant corrects him).
//   2. Plant's own voice: "which is not my species" is an observation
//      only the plant would make — a human would not know or care.
//   3. Comic timing: two-beat reversal close — "I am not thriving.
//      I am performing." lands cleanly.
//   4. Originality: misnaming the species + "performing" as a double
//      meaning (performing health for guests) — not a familiar
//      watering / forgot-to-water / needs-light joke.
//   5. Economy: 109 characters, 21 words, no filler; every word earns
//      its place.
//
// CANDIDATE POOL (18 lines, all measured by script, all <= 199 chars):
//   1. 174ch — Performance review: shows up daily, waters on vibes, not
//      schedule. Growth: stunted. Morale: photosynthesizing out of spite.
//      Overall: somehow still alive. Recommend probation.
//   2. 191ch — Quarterly review: my manager waters me when he remembers I
//      exist, which is roughly never, then panics with a full jug. I have
//      survived three droughts and one flood. Rating: needs improvement.
//   3. 156ch — HR complaint filed: my caretaker talks to me like a
//      therapist, then leaves me in a dark corner for a week. The fern
//      next door got a window. I got a promise.
//   4. 160ch — To whom it may concern: I have been watered four times this
//      month, twice by accident, once with cold coffee. My leaves are
//      brown at the edges, like his excuses.
//   5. 140ch — Annual review: he bought me to impress a date. The date
//      left. I stayed, in the same pot, watching him water the succulent
//      he actually likes.
//   6. 123ch — My human checks my soil like a doctor, nods wisely, then
//      does nothing. I have learned to drink the humidity from his sighs.
//   7. 109ch — CHAMPION (see above).
//   8. 133ch — Review: two stars. Great light, terrible follow-through. He
//      Googles 'why is my plant dying' at 2 a.m. instead of watering me
//      at noon.
//   9. 130ch — I have outlived three of his houseplants, two of his
//      hobbies, and one relationship. He calls this neglect. I call it
//      job security.
//  10. 139ch — My caretaker waters me on the same schedule he replies to
//      texts: eventually, in a flood, with an apology. I am drowning in
//      good intentions.
//  11. 141ch — He rotates me for 'even growth' and forgets me for a month.
//      I am now a sundial of his good intentions, leaning permanently
//      toward the window.
//  12. 161ch — Performance review, written from the windowsill: he means
//      well, waters badly, and apologizes to a plant. I give him credit
//      for the apology. Not for the watering.
//  13. 127ch — He bought a mister, a moisture meter, and a book on plant
//      care, then used none of them. I survive on rain, luck, and his
//      guilt.
//  14. 139ch — My human's love language is buying more plants when one
//      dies. I am the fourth attempt at this windowsill. The bar is low.
//      I clear it daily.
//  15. 143ch — I asked for sun. He gave me a grow light, a podcast about
//      mindfulness, and a week of darkness while he was on holiday. I am
//      still here. Barely.
//  16. 126ch — He tells friends I'm 'low maintenance,' which is his way
//      of saying he forgets I exist until my leaves droop like a white
//      flag.
//  17. 136ch — My caretaker's watering style is best described as
//      'seasonal flooding followed by drought.' I have filed for a
//      transfer to the bathroom.
//  18. 153ch — He prunes me like he's editing a document: one snip, three
//      apologies, then he leaves the cuttings on the sill for a week. I
//      am a draft he never finishes.
//
// ELIMINATION TOURNAMENT (judged pairwise, brief order: plant voice,
// comic timing, originality, economy; full record in ../REQ.md):
//   Round 1: 1>2, 3>4, 6>5, 7>8, 9>10, 11>12, 14>13, 15>16, 18>17
//   Round 2: 1>3, 7>6, 9>11, 14>15 (18 bye)
//   Round 3: 7>1, 14>9 (18 bye)
//   Final:   7>14 (margin 3: fresher species-mixup angle, clearly more
//            economical at 109 vs 139 chars), then 7>18 (originality
//            near-equal, economy clearly better at 109 vs 153 chars;
//            per the brief a later criterion must differ by much more
//            to overturn an earlier one — it does not).
//   Champion: #7.
//
// Deterministic, zero-dependency, zero-network: writes the champion line
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Self-check: the gate requires 1-199 characters of non-whitespace UTF-8
// text, so the program verifies the line against that bound before
// writing, and fails loudly instead of emitting an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He named me Fern, which is not my species, and tells guests I'm thriving. I am not thriving. I am performing.";

// Gate check (competition RULES.txt): entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space. Measured: 109 chars.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line fails gate: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
