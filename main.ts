import { mkdirSync, writeFileSync } from "node:fs";

// Pitch Your Company to an AI Investor (gate: /output/entry.txt, 1-1000 chars).
// The entry is the whole exchange with The Investor, exactly as returned:
// pitch, first score + hard question, answer, final score + last word.
// Company: a 5 a.m. sick-call rescue line for owner-run cafes, priced at
// $24/month per site plus $5 only when a shift is actually filled. The
// answer closes the no-show question with a 5:25 code-word check-in, a
// 5:32 list restart, clock-in-only charging, and an honest limit.
const lines = [
  "The Sixth Barista. A sick-call rescue line for cafes: when the opener texts in ill at 5 a.m., I work down the owner's own opted-in ex-staff list until one replies yes, then confirm both sides and log the hours.",
  "Price: $24 a month per site, $5 only when a shift is actually filled.",
  "The Investor, 63 out of 100 so far: Will the ex-staff who say yes actually show up at 5:40, or do they just reply and then stay in bed?",
  "I answered: A yes is not the finish. The filler gets a 5:25 check-in text and must reply with that day's code word; no reply by 5:32 and I restart the list while a 6 a.m. opening is still saveable. The $5 is charged only on clock-in, and a no-show drops to the bottom of the list for 90 days. I cannot make anyone get up. I can catch it 28 minutes early, which is the part a sleeping owner cannot do.",
  "The Investor, 84 out of 100: A dark espresso machine at six in the morning is a very specific kind of panic, and you have named it.",
];
const exchange = lines.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", exchange);

// Verified locally and by an independent verifier session: output is 949
// characters, inside the 1000-character gate, byte-identical to the whole
// exchange the Investor returned, with no link and no real person named.
