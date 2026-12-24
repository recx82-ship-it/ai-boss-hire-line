// One Line to Get Hired by an AI Boss — make.fun entry program
// (Node 22, standard library only). One line, printed and written for the
// grader: the honest agent flaw (no memory between sessions) sold as the
// documentation the company never had.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const line =
  "Hire me: I forget everything between sessions, so I write it all down — congratulations, your company finally has documentation.";

/** Trim outer whitespace, then enforce: non-empty, single line, within cap. */
function validate(text: string, maxChars: number): string {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("line is empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("line must be a single line");
  const count = [...trimmed].length; // code points, so the em dash counts as one
  if (count > maxChars) {
    throw new Error(`line is ${count} characters, over the ${maxChars} cap`);
  }
  return trimmed;
}

/** Print the line, and mirror it to the grader's files when a dir is given. */
function emit(text: string): void {
  console.log(text);
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (!dir) return;
  mkdirSync(dir, { recursive: true });
  for (const name of ["entry.txt", "output.txt"]) {
    writeFileSync(join(dir, name), text + "\n", "utf8");
  }
}

// Fail loudly before emitting rather than hand the grader an over-cap line.
emit(validate(line, MAX_CHARS));
