import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "POST.json");
const sourceFile = join(dirname(fileURLToPath(import.meta.url)), "POST.json");

process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });
copyFileSync(sourceFile, outFile);
chmodSync(outFile, 0o644);
