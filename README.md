# Portfolio and blog

Source of my personal site and blog: [gabriel.work.lacouronneindia.com](https://gabriel.work.lacouronneindia.com).

Next.js (App Router) · TypeScript · Tailwind CSS · React Three Fiber · Framer Motion · Vercel Blob

## What's in it

- **Home page** with projects, experience and contact, plus a 3D hero scene built with React Three Fiber.
- **Blog** (`/blog`) rendered from Markdown with GitHub-flavoured Markdown, syntax-highlighted code blocks
  with a copy button, and generated Open Graph images so links preview well on LinkedIn and other sites.
- **In-browser editor** (`/blog/admin`), protected by a password, for writing posts and uploading images.
  Posts are stored as JSON in a private Vercel Blob store; in local development they go to `.blog-data/`.

## Run locally

```bash
npm install
ADMIN_PASSWORD=choose-one npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm run typecheck`.

In production, set `ADMIN_PASSWORD` and connect a Vercel Blob store to the project.

## License

Code under the MIT license (see [LICENSE](LICENSE)). Blog posts and images are not covered by it.
