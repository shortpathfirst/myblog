# Personal Blog

[![Next.js](https://img.shields.io/github/package-json/dependency-version/shortpathfirst/myblog/next?logo=next.js&label=Next.js)](https://nextjs.org)
[![GitHub last commit](https://img.shields.io/github/last-commit/shortpathfirst/myblog?logo=github)](https://github.com/shortpathfirst/myblog/commits/main)
[![GitHub repo size](https://img.shields.io/github/repo-size/shortpathfirst/myblog?logo=github)](https://github.com/shortpathfirst/myblog)


Personal blog & portfolio built with Next.js and using MDX  — showcasing data science, web dev and ML projects.

![Preview image](/public/preview.png)
<sup>Open graph image</sup>

## Installation

This is a [Next.js](https://nextjs.org) project
First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

# Design
## Color Palette
<p style="background-image:linear-gradient(  in oklch to right,#588ef3,#cd3232)"> Oklch Palette </p>

**Walk the hue wheel to pick distinct, harmonious stops**



|                                 Swatch                                 | Role                  | Color     | OKLCH                   | Color Name  |
| :--------------------------------------------------------------------: | --------------------- | --------- | ----------------------- | ----------- |
| ![#fafafa](https://img.shields.io/badge/-%20-fafafa?style=flat-square) | Background            | `#fafafa` |                         | white       |
| ![#dfeaf8](https://img.shields.io/badge/-%20-dfeaf8?style=flat-square) | Navigation/background | `#dfeaf8` |
| ![#588ef3](https://img.shields.io/badge/-%20-588ef3?style=flat-square) | Blog                  | `#588ef3` | `oklch(0.65 0.165 262)` | azure blue  |
| ![#cd3232](https://img.shields.io/badge/-%20-cd3232?style=flat-square) | Projects              | `#cd3232` | `oklch(0.56 0.194 27)`    | crimson red |





## Folder structure
```
src/
├── app/                  ← Pages & routes
│   ├── layout.tsx
│   ├── page.tsx
│   ├── blog/
│   │   └── [slug]/       ← MDX blog posts
│   ├── projects/
│   └── resume/
├── components/
│   ├── Navbar.tsx
│   ├── Chart.tsx 
│   └── Footer.tsx
├── _posts/               ← MDX content + post components
├── content/              ← Static JSON/TS content (projects, tech stack…)
├── lib/                  ← Fetching & helpers (posts.ts, projects.ts…)
└── styles/
    └── globals.css       ← Design tokens & typography

```
## MDX

```bash
npm install next-mdx-remote
```
- `next-mdx-remote` (classic) gives you:
  - full support for static generation (SSG)
  - compatibility with `serialize()`
  - predictable MDX processing at build time

### Remark Rehype
| Tool     | Role                            | Example Use                                 |
| -------- | ------------------------------- | ------------------------------------------- |
| `remark` | Parses & transforms Markdown    | Add support for GitHub-style tables         |
| `rehype` | Transforms HTML (post-Markdown) | Syntax highlight code blocks, sanitize HTML |

Plugins used in [posts.ts](src/lib/posts.ts):

| Plugin                     | Type   | Role                                                                   |
| -------------------------- | ------ | ---------------------------------------------------------------------- |
| `remark-gfm`               | remark | GitHub-flavored Markdown: tables, strikethrough, task lists, autolinks |
| `remark-math`              | remark | Parses `$…$` / `$$…$$` math syntax into mdast nodes                    |
| `rehype-katex`             | rehype | Renders parsed math nodes to KaTeX HTML                                |
| `rehype-slug`              | rehype | Adds `id` slugs to headings                                            |
| `rehype-pretty-code`       | rehype | Syntax highlighting for code blocks (`github-dark` theme)              |
| `rehype-autolink-headings` | rehype | Wraps headings in anchor links (`behavior: 'wrap'`)                    |

- **Code Highlight** using `rehype-pretty-code`
- **Frontmatter** parsed via `next-mdx-remote`'s `parseFrontmatter: true`
- **Math** rendering via `remark-math` + `rehype-katex`

## SEO
### Robot
```ts
// robot.ts
import { baseUrl } from 'app/sitemap'

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
```
### Sitemap 
```ts
export default function sitemap(): MetadataRoute.Sitemap {
  
const postsDirectory = path.join(process.cwd(), "src", "_posts");
const mdxFiles = fs.readdirSync(postsDirectory).filter((file) => ['.md', '.mdx'].includes(path.extname(file)));
const slugs = mdxFiles.map((file) => path.basename(file, path.extname(file)));

  const notes = slugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    priority: 1,
    lastModified: new Date().toISOString(),
  }));

  const routes = ['blog', 'projects', 'resume'].map((route) => ({
    url: `${baseUrl}/${route}`,
    priority: 0.8,
    lastModified: new Date().toISOString(),
  }));

  return [
    ...routes,
    ...notes,
  ];
}

```
