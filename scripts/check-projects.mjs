// Validates project content. Errors fail the build; warnings are only printed.
import fs from "node:fs";
import path from "node:path";
import { loadTs, root } from "./load-ts.mjs";

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const RATIO = /^\s*(\d*\.?\d+)\s*\/\s*(\d*\.?\d+)\s*$/;
const PLACEHOLDER = "TODO:";

const errors = [];
const warnings = [];

const { projectList } = loadTs("content/projects/index.ts");
const { categories, themes } = loadTs("lib/projects/types.ts");
const { withDefaults, projectImages } = loadTs("lib/projects/helpers.ts");

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });
}

const publicDir = path.join(root, "public");
// Compare against real file names so wrong letter casing fails on Windows too.
const imageFiles = new Set(
  listFiles(path.join(publicDir, "projects"))
    .filter((file) => !path.basename(file).startsWith("."))
    .map((file) => "/" + path.relative(publicDir, file).split(path.sep).join("/")),
);

const css = fs.readFileSync(path.join(root, "app/globals.css"), "utf8");
for (const theme of themes) {
  if (!css.includes(`.theme-${theme} `) && !css.includes(`.theme-${theme}{`)) {
    errors.push(`Theme "${theme}" has no .theme-${theme} rule in app/globals.css`);
  }
}

const contentDir = path.join(root, "content/projects");
for (const file of fs.readdirSync(contentDir)) {
  if (!file.endsWith(".ts") || file === "index.ts") continue;
  const project = loadTs(path.join(contentDir, file)).default;
  if (!project) errors.push(`content/projects/${file} needs "export default defineProject({...})"`);
  else if (!projectList.includes(project)) errors.push(`content/projects/${file} is not listed in content/projects/index.ts`);
}

const slugs = new Set();
const usedImages = new Set();

for (const input of projectList) {
  const project = withDefaults(input);
  const error = (message) => errors.push(`[${project.slug}] ${message}`);
  const warn = (message) => warnings.push(`[${project.slug}] ${message}`);
  const text = (value, name) => {
    if (typeof value !== "string" || !value.trim()) error(`${name} is empty`);
    else if (value.includes(PLACEHOLDER)) warn(`${name} still has placeholder text`);
  };
  const ratio = (value, name) => {
    if (value === undefined) return;
    const match = RATIO.exec(value);
    if (!match || !(Number(match[1]) > 0 && Number(match[2]) > 0)) error(`${name} must look like "1920 / 1080"`);
  };
  const unique = (values, name) => {
    const seen = new Set();
    for (const value of values) {
      if (seen.has(value)) error(`duplicate ${name}: "${value}"`);
      seen.add(value);
    }
  };

  if (!SLUG.test(project.slug ?? "")) error("slug may only contain lowercase letters, numbers, and single hyphens");
  if (slugs.has(project.slug)) error("another project uses the same slug");
  slugs.add(project.slug);

  for (const field of ["title", "shortTitle", "subtitle", "summary", "urlLabel"]) text(project[field], field);
  if (!categories.includes(project.category)) error(`unknown category "${project.category}". Add it to lib/projects/types.ts`);
  if (!themes.includes(project.theme)) error(`unknown theme "${project.theme}"`);
  if (!["gallery", "walkthrough"].includes(project.layout)) error(`unknown layout "${project.layout}"`);
  ratio(project.coverFit, "coverFit");
  ratio(project.galleryRatio, "galleryRatio");
  if (project.coverFit && !project.cover) warn("coverFit has no effect without a cover");

  if (!project.overview?.length) error("overview needs at least one paragraph");
  (project.overview ?? []).forEach((paragraph, i) => text(paragraph, `overview paragraph ${i + 1}`));
  unique(project.overview ?? [], "overview paragraph");

  if (project.url !== undefined) {
    let url;
    try {
      url = new URL(project.url);
    } catch {
      error(`url "${project.url}" is not a valid address`);
    }
    if (url && !["http:", "https:"].includes(url.protocol)) error("url must start with http:// or https://");
    if (url && ["localhost", "127.0.0.1"].includes(url.hostname)) warn(`url ${project.url} only works on your own computer`);
  } else if (input.urlLabel) {
    warn("urlLabel has no effect without a url");
  }

  unique(project.features.map((feature) => feature.title), "feature title");
  for (const feature of project.features) {
    text(feature.title, "feature title");
    text(feature.description, `description of "${feature.title}"`);
    (feature.points ?? []).forEach((point) => text(point, `point in "${feature.title}"`));
    unique(feature.points ?? [], `point in "${feature.title}"`);
    unique((feature.images ?? []).map((image) => image.src), `image in "${feature.title}"`);
    if (feature.phase && project.layout !== "walkthrough") warn(`phase on "${feature.title}" is only shown with layout: "walkthrough"`);
  }

  const allImages = [...(project.cover ? [project.cover] : []), ...project.features.flatMap((feature) => feature.images ?? [])];
  for (const image of allImages) {
    text(image.alt, `alt text for ${image.src}`);
    ratio(image.ratio, `ratio for ${image.src}`);
  }
  for (const image of projectImages(project)) {
    usedImages.add(image.src);
    if (!imageFiles.has(image.src)) error(`image not found: public${image.src}`);
  }
}

for (const file of imageFiles) {
  if (!usedImages.has(file)) warnings.push(`Unused image: public${file}`);
}

for (const message of warnings) console.warn(`warning  ${message}`);
for (const message of errors) console.error(`error    ${message}`);

if (errors.length) {
  console.error(`\n${errors.length} project content error(s) found.`);
  process.exit(1);
}
console.log(`Checked ${projectList.length} projects and ${usedImages.size} images: no errors.`);
