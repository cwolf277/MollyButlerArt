# mollybutler.art

Portfolio site for Molly Butler, children's book illustrator. Built with [Astro](https://astro.build), hosted on Vercel.

## Updating the site

Everything you'd want to change is in **`src/data/content.ts`**: her name, email, Instagram, the
project groupings, and every piece of artwork with its title and caption.

**To add a new piece of art:**

1. Put the image in the `artwork/` folder (the biggest, best-quality version you have).
2. In `src/data/content.ts`, copy one of the entries in `artwork` and change `file`, `title`,
   `caption` and `project`.
3. Commit. Vercel rebuilds the site automatically and makes the small, fast image sizes for you.

**The walk on the home page** is built from the same file: each project is a stop with a signpost
(`sign`), and the characters standing along the path are listed under `beside` and `after`, each with
what they say when tapped. Their drawings live in `artwork/friends/`. The bunny guide and the signpost
at the end are set in `walk`. If someone wants a plain grid, `/work` shows every piece grouped by theme.

You can do all of this on the GitHub website: open the file, click the pencil icon to edit, and use
"Add file → Upload files" in the `artwork` folder.

## Running it on a computer (optional)

Needs [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # builds the finished site into dist/
```

## The PDF portfolio

`public/molly-butler-portfolio.pdf` is linked from the All work and About pages. To change which pieces are
in it, edit the `picks` list in `scripts/make-portfolio.mjs`, then run
`node --experimental-strip-types scripts/make-portfolio.mjs` (needs Playwright with Chromium installed).
