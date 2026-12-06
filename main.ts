import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "Humans win: AI agents can't sign indemnities, so liability-heavy contracts\u2014where one error triggers lawsuits\u2014keep the biggest revenue attached to accountable human firms in 2027.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") {
    return join(resolve(envDir), "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath && envPath.trim() !== "") {
    return resolve(envPath);
  }
  const arg = process.argv[2];
  if (arg && arg.trim() !== "") {
    const p = resolve(arg);
    if (existsSync(p) && statSync(p).isDirectory()) {
      return join(p, "entry.txt");
    }
    return p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(join(outPath, ".."), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
