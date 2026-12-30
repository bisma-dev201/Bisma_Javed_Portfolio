/** Filter categories, in the order they appear above the project grid. */
export const categories = ["Education", "Recruitment", "Business & operations", "Other projects"] as const;
export type Category = (typeof categories)[number];

/** Card colors. Each one needs a matching `.theme-<name>` rule in app/globals.css. */
export const themes = ["lime", "blue", "lavender", "orange", "pink", "teal", "sand", "red"] as const;
export type Theme = (typeof themes)[number];

/** Width and height as a CSS aspect ratio, for example "1920 / 1080". */
export type AspectRatio = `${number} / ${number}`;

export type ProjectImage = {
  /** Path inside `public`, starting with "/". */
  src: string;
  /** Describes what the screenshot shows. Also used as the caption when enlarged. */
  alt: string;
  /** Overrides the gallery ratio for this image. Use it for tall, full-page screenshots. */
  ratio?: AspectRatio;
  /** Serves the original file in the gallery and enlarged view, without resizing or recompressing it. */
  unoptimized?: boolean;
};

export type Feature = {
  title: string;
  description: string;
  /** Short bullet points shown under the description. */
  points?: string[];
  /** Screenshots for this feature. */
  images?: ProjectImage[];
  /** Walkthrough layout only: consecutive steps with the same phase are grouped under this heading. */
  phase?: string;
};

/** The shape of one file in `content/projects`. */
export type ProjectInput = {
  /** URL segment: `/projects/<slug>`. Lowercase letters, numbers, and hyphens. */
  slug: string;
  /** Full name shown on the project card. */
  title: string;
  /** Shorter name for the case study heading. Defaults to `title`. */
  shortTitle?: string;
  subtitle: string;
  category: Category;
  /** One or two sentences for the project card and search results. */
  summary: string;
  /** Paragraphs for the overview section. The first one is shown larger. */
  overview: string[];
  /** Card background color. Defaults to "lime". */
  theme?: Theme;
  /** Card and header image. Without one, a decorative placeholder is shown. */
  cover?: ProjectImage;
  /** Shows the whole cover at this ratio instead of cropping it to 16:10. */
  coverFit?: AspectRatio;
  /** Live site. Without one, no button is shown. */
  url?: string;
  /** Label for the live site button. Defaults to "Visit <shortTitle>". */
  urlLabel?: string;
  /** Small print under the overview, such as access restrictions. */
  note?: string;
  /** Extra fact shown in the case study header. */
  architecture?: string;
  /**
   * "gallery" (default): feature cards followed by a screenshot gallery.
   * "walkthrough": each feature is a step with its screenshots beside the text.
   */
  layout?: "gallery" | "walkthrough";
  /** Shape of gallery tiles. Defaults to "16 / 10". */
  galleryRatio?: AspectRatio;
  features?: Feature[];
};

/** A project with every default filled in. */
export type Project = ProjectInput & Required<Pick<ProjectInput, "shortTitle" | "theme" | "urlLabel" | "layout" | "features">>;

/** The fields the project grid needs in the browser. */
export type ProjectCardData = Pick<Project, "slug" | "title" | "shortTitle" | "category" | "summary" | "theme" | "cover" | "coverFit"> & {
  number: number;
};
