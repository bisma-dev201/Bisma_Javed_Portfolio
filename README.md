# Bisma Javed — Portfolio

Personal portfolio site for Bisma Javed, built with Next.js, React, and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If port 3000 is already in use, run `npx next dev --port 3002`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks project content, then builds the site |
| `npm run start` | Serves the production build |
| `npm run lint` | Lints the code |
| `npm run typecheck` | Checks TypeScript |
| `npm run check` | Runs the content check, type check, and lint together |
| `npm run project:new -- <slug> "<title>"` | Creates a new project |
| `npm run project:images -- <slug> <folder or files>` | Converts screenshots to WebP for a project |
| `npm run project:check` | Checks project content and images |

## Where things live

```text
content/
  projects/        One file per project, plus index.ts for display order
  profile.ts       Name, contact links, experience, education, scrolling tech banner
  skills.ts        Skills and skill tabs
public/projects/   Project screenshots
app/               Pages and global styles
components/        Reusable UI
lib/projects/      Project types, categories, themes, and helpers
scripts/           Commands for adding and checking projects
```

## Add a project

1. Create the project. The slug becomes its address, `/projects/my-project`.

   ```bash
   npm run project:new -- my-project "My Project"
   ```

2. Add screenshots. This saves WebP copies in `public/projects/my-project/` and prints a line for each one to paste into the project file.

   ```bash
   npm run project:images -- my-project "C:\path\to\screenshots"
   ```

3. Edit `content/projects/my-project.ts` and replace the `TODO:` text. Import `img` when you add images:

   ```ts
   import { defineProject, img } from "@/lib/projects/define";

   export default defineProject({
     slug: "my-project",
     title: "My Project",
     subtitle: "A short description",
     category: "Business & operations",
     summary: "One or two sentences for the project card.",
     overview: ["What the product is.", "What people do with it."],
     theme: "blue",
     cover: img("my-project/cover", "My Project dashboard"),
     url: "https://example.com",
     features: [
       {
         title: "Dashboard",
         description: "What the dashboard shows.",
         points: ["A short detail", "Another detail"],
         images: [img("my-project/dashboard", "Dashboard with weekly totals")],
       },
     ],
   });
   ```

4. Run `npm run check`. It reports missing images, duplicate slugs, invalid links, and leftover `TODO:` text.

To add a project by hand, copy an existing file in `content/projects/` and add it to `content/projects/index.ts`.

### Reorder or remove a project

- **Reorder:** move its line in `content/projects/index.ts`.
- **Remove:** delete its file, its two lines in `index.ts`, and its images.
- **Rename a slug:** add a redirect in `next.config.ts` so old links keep working.

### Project options

| Option | Required | Purpose |
| --- | --- | --- |
| `slug`, `title`, `subtitle`, `category`, `summary`, `overview` | Yes | Identity and main text |
| `shortTitle` | No | Shorter heading. Defaults to `title` |
| `theme` | No | Card color. Defaults to `lime` |
| `cover` | No | Card image. A decorative placeholder is used without it |
| `coverFit` | No | Shows the full cover at this ratio, such as `"1024 / 504"`, without cropping |
| `url`, `urlLabel` | No | Live link and button text. Without `url`, no button is shown |
| `note` | No | Small print under the overview |
| `architecture` | No | Extra fact in the case study header |
| `layout` | No | `"gallery"` (default) or `"walkthrough"` |
| `galleryRatio` | No | Shape of gallery tiles, such as `"1920 / 1002"`. Defaults to 16:10 |
| `features` | No | List of `{ title, description, points?, images?, phase? }` |

The `walkthrough` layout shows each feature as a step with its screenshots. Use `phase` to group consecutive steps under a heading. `content/projects/econtract.ts` is a full example.

### Images

- `img("my-project/home", "...")` loads `public/projects/my-project/home.webp`.
- To use another format directly, include the extension: `img("my-project/home.png", "...")`.
- For a tall screenshot, pass a ratio: `img("my-project/full", "...", "746 / 1024")`.
- The gallery shows the cover first, then feature images in order, skipping repeats. An even number fills both columns on desktop.
- When replacing an image, give the new file a new name so browsers don't show a cached copy.

### Categories and themes

Edit the `categories` and `themes` lists in `lib/projects/types.ts`. A new theme also needs a color in `app/globals.css`, for example `.theme-mint { --card: #b8f0d0; }`.

## Deployment

The site deploys to Vercel or any host that runs Next.js. Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the public address so social previews use the right domain.
