// Usage: npm run project:images -- my-project ./screenshots [more.png ...]
// Converts screenshots to WebP in public/projects/<slug>/. Originals are left untouched.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SUPPORTED = /\.(png|jpe?g|webp|avif)$/i;
const MAX_WIDTH = 1920;

function fail(message) {
  console.error(message);
  process.exit(1);
}

const [slug, ...inputs] = process.argv.slice(2);
if (!slug || !inputs.length) fail("Usage: npm run project:images -- my-project path/to/screenshots");
if (!fs.existsSync(path.join(root, "content/projects", `${slug}.ts`))) fail(`content/projects/${slug}.ts does not exist. Create it with npm run project:new.`);

const files = inputs.flatMap((input) => {
  if (!fs.existsSync(input)) fail(`Not found: ${input}`);
  if (fs.statSync(input).isDirectory()) {
    return fs.readdirSync(input).filter((name) => SUPPORTED.test(name)).sort().map((name) => path.join(input, name));
  }
  if (!SUPPORTED.test(input)) fail(`Unsupported image type: ${input}`);
  return [input];
});
if (!files.length) fail("No PNG, JPG, WebP, or AVIF images found.");

// sharp ships with Next.js. Without it, images are copied as they are.
const sharp = await import("sharp").then((mod) => mod.default).catch(() => null);
const outDir = path.join(root, "public/projects", slug);
fs.mkdirSync(outDir, { recursive: true });

for (const file of files) {
  const ext = path.extname(file);
  const name = path.basename(file, ext).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "image";
  const outName = name + (sharp ? ".webp" : ext.toLowerCase());
  const out = path.join(outDir, outName);
  if (fs.existsSync(out)) {
    console.warn(`Skipped ${file}: public/projects/${slug}/${outName} already exists.`);
    continue;
  }
  let size = "";
  if (sharp) {
    const info = await sharp(file).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 88 }).toFile(out);
    size = `  // ${info.width} / ${info.height}`;
  } else {
    fs.copyFileSync(file, out);
  }
  console.log(`img("${slug}/${sharp ? name : outName}", "TODO: Describe the screenshot"),${size}`);
}
