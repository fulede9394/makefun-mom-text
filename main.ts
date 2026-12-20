// Mom's first text, preserved exactly as received: caps lock on,
// confidence high, audience awareness still loading.

import * as fs from "node:fs";
import * as path from "node:path";

const CAP = 120;

// The message arrives in bursts, the way she typed it: one thought,
// one full stop, then the dawning horror of the group chat.
function bursts(): string[] {
  return [
    "DO NOT TELL YOUR BROTHER HE IS MY FAVORITE.",
    "WAIT.",
    "WHY IS HE IN THIS CHAT.",
    "THIS IS MOM.",
    "IGNORE THAT. LOVE YOU BOTH",
  ];
}

function assemble(parts: string[]): string {
  const joined = parts.join(" ").replace(/\s+/g, " ").trim();
  if (joined.length === 0 || joined.length > CAP) {
    throw new Error(`message length ${joined.length} outside 1..${CAP}`);
  }
  return joined;
}

function dropOff(text: string): string {
  const candidates = ["/output", path.join(process.cwd(), "output")];
  let lastProblem: unknown = null;
  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      const target = path.join(dir, "entry.txt");
      fs.writeFileSync(target, text + "\n", "utf8");
      return target;
    } catch (problem) {
      lastProblem = problem;
    }
  }
  throw lastProblem instanceof Error ? lastProblem : new Error("no writable output dir");
}

const message = assemble(bursts());
const where = dropOff(message);
console.log(`${message.length} chars -> ${where}`);
