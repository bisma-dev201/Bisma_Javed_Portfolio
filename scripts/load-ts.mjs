import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const nodeRequire = createRequire(import.meta.url);
const cache = new Map();

function resolve(from, id) {
  const base = id.startsWith("@/") ? path.join(root, id.slice(2)) : id.startsWith(".") ? path.resolve(path.dirname(from), id) : null;
  if (!base) return null;
  const found = [base, `${base}.ts`, path.join(base, "index.ts")].find((file) => fs.existsSync(file) && fs.statSync(file).isFile());
  if (!found) throw new Error(`Cannot find "${id}" imported from ${path.relative(root, from)}`);
  return found;
}

/** Loads a TypeScript content module in plain Node, following "@/..." imports. */
export function loadTs(file) {
  const full = path.resolve(root, file);
  if (cache.has(full)) return cache.get(full).exports;
  const mod = { exports: {} };
  cache.set(full, mod);
  const { outputText } = ts.transpileModule(fs.readFileSync(full, "utf8"), {
    fileName: full,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  });
  const localRequire = (id) => {
    const target = resolve(full, id);
    return target ? loadTs(target) : nodeRequire(id);
  };
  new Function("exports", "require", "module", outputText)(mod.exports, localRequire, mod);
  return mod.exports;
}
