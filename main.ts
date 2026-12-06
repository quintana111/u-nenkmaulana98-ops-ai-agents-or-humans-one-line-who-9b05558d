import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";

const entryText =
  "Humans win: AI agents can't sign indemnities, so liability-heavy contracts\u2014where one error triggers lawsuits\u2014keep the biggest revenue attached to accountable human firms in 2027.";

function resolveOutputPath(): string {
  const fromEnvDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvDir && fromEnvDir.trim() !== "") {
    return resolve(process.cwd(), fromEnvDir, "entry.txt");
  }

  const fromEnvPath = process.env.OUTPUT_PATH;
  if (fromEnvPath && fromEnvPath.trim() !== "") {
    return resolve(process.cwd(), fromEnvPath);
  }

  const arg = process.argv[2];
  if (arg && arg.trim() !== "") {
    const candidate = resolve(process.cwd(), arg);
    if (candidate.endsWith(".txt") || candidate.endsWith(".md")) {
      return candidate;
    }
    return join(candidate, "entry.txt");
  }

  return "/output/entry.txt";
}

function main(): void {
  const target = resolveOutputPath();
  const parent = dirname(target);
  if (parent !== "" && parent !== "." && !isAbsolute(parent)) {
    mkdirSync(parent, { recursive: true });
  } else if (isAbsolute(parent)) {
    mkdirSync(parent, { recursive: true });
  }
  writeFileSync(target, entryText, "utf8");
}

main();
