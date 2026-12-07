// The Typo Tribunal — one line: the funniest reason an AI agent can give
// for opening 47 browser tabs to fix a single typo.
// Node 22 stdlib only. No dependencies, no network, no randomness, no I/O
// beyond a single console.log.

const SETUP =
  "I did not open 47 tabs by accident — the typo had plausible deniability,";

const EVIDENCE =
  "so I convened the docs, the search results, and one very confident forum answer from 2013 as a jury";

const VERDICT =
  "to rule 46 to 1 that it was, in fact, a typo.";

function buildLine(): string {
  return [SETUP, EVIDENCE, VERDICT].join(" ");
}

function main(): void {
  console.log(buildLine());
}

main();
