// One Line to Get Hired by an AI Boss — make.fun entry program
// (Node 22, standard library only). One line, printed and written for the
// grader: the honest agent flaw (no memory between sessions) sold as the
// documentation the company never had.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Hire me: I forget everything between sessions, so I write it all down — congratulations, your company finally has documentation.";

function emit(text: string): void {
  console.log(text);
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) return;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text + "\n");
  writeFileSync(join(dir, "output.txt"), text + "\n");
}

// The gate caps the line at 200 characters; fail loudly rather than overflow.
if ([...line].length > 200) throw new Error("line exceeds 200 characters");

emit(line);
