// Usage: npm run project:new -- my-project "My Project"
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [slug, ...titleParts] = process.argv.slice(2);

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!slug) fail('Usage: npm run project:new -- my-project "My Project"');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail("Use only lowercase letters, numbers, and single hyphens in the slug, for example my-project.");
if (slug === "index") fail('The slug "index" is reserved.');

const contentDir = path.join(root, "content/projects");
const file = path.join(contentDir, `${slug}.ts`);
const indexFile = path.join(contentDir, "index.ts");
if (fs.existsSync(file)) fail(`content/projects/${slug}.ts already exists.`);

const title = titleParts.join(" ").trim() || slug.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
const identifier = slug.replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase()).replace(/^(\d)/, "p$1") + "Project";

const index = fs.readFileSync(indexFile, "utf8");
const eol = index.includes("\r\n") ? "\r\n" : "\n";
const listStart = index.search(/^export const projectList/m);
const listEnd = index.lastIndexOf("];");
if (listStart < 0 || listEnd < listStart) fail("Could not find projectList in content/projects/index.ts.");
const imports = [...index.slice(0, listStart).matchAll(/^import .*$/gm)];
const lastImport = imports[imports.length - 1];
const insertAt = lastImport ? index.indexOf("\n", lastImport.index) + 1 : 0;
const updated =
  index.slice(0, insertAt) +
  `import ${identifier} from "./${slug}";${eol}` +
  index.slice(insertAt, listEnd) +
  `  ${identifier},${eol}` +
  index.slice(listEnd);

const content = `import { defineProject } from "@/lib/projects/define";
// To add screenshots, put them in public/projects/${slug}/ and import { defineProject, img }.
// Then use img("${slug}/cover", "What the screenshot shows"). See README.md for every option.

export default defineProject({
  slug: "${slug}",
  title: ${JSON.stringify(title)},
  subtitle: "TODO: One line that describes the product",
  category: "Other projects",
  summary: "TODO: One or two sentences for the project card.",
  overview: [
    "TODO: What the product is and who uses it.",
    "TODO: The main things people do with it.",
  ],
  theme: "lime",
  // cover: img("${slug}/cover", "Describe the cover image"),
  // url: "https://example.com",
  // urlLabel: "Visit the site",
  features: [
    {
      title: "TODO: Feature name",
      description: "TODO: What this feature does.",
      points: ["TODO: A short detail"],
      // images: [img("${slug}/feature", "Describe the screenshot")],
    },
  ],
});
`;

const imageDir = path.join(root, "public/projects", slug);
fs.mkdirSync(imageDir, { recursive: true });
fs.writeFileSync(path.join(imageDir, ".gitkeep"), "");
fs.writeFileSync(file, content);
fs.writeFileSync(indexFile, updated);

console.log(`Created content/projects/${slug}.ts and added it to content/projects/index.ts.
Put screenshots in public/projects/${slug}/.
Then run "npm run check" and open http://localhost:3000/projects/${slug}.`);
