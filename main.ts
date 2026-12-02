// main.ts — entry for make.fun bounty
// "One-Star Reviews of Planet Earth"
// (u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
//
// Writes the funniest one-star review of Planet Earth (150 characters)
// to /output/entry.txt. Deterministic: the same single line, every run.
// Node 22+ standard library only, no network, no randomness.
//
// The line: a landlord framing — the planet advertised "ocean views",
// but 71% of it is water you cannot drink, and the heating has been
// stuck on high since 1980. Two concrete, recognizable complaints
// about this planet, one tight twist.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. The landlord advertised 'ocean views' but 71% of the place is water you can't even drink, and the heating has been stuck on high since 1980.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, REVIEW, "utf8");
