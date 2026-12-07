# EQL Forge website

The website for [EQL Forge](https://github.com/LokiRothbrook/EQLForge), the EverQuest Legends UI builder: what it does, screenshots, getting started, FAQ and downloads.

Built with Next.js as a fully static site (`out/`), so it can be hosted anywhere.

## Working on it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static site in out/
pnpm lint
```

## How it's put together

| Path | What |
|---|---|
| `src/app/page.tsx` | The whole page, section by section |
| `src/app/globals.css` | The look: stone, gold, ornate frames, responsive layout |
| `src/app/layout.tsx` | Fonts (Cinzel, Cinzel Decorative, Alegreya Sans) and page metadata |
| `src/components/` | Interactive pieces: nav, ember sparks, look tabs, neon/fantasy close-ups, screenshot gallery, downloads |
| `src/lib/site.ts` | Links (GitHub, Ko-fi, policy) and the fallback version |
| `src/lib/release.ts` | Reads the newest release from GitHub and sorts its files by system |
| `public/img/` | Screenshots and renders from the EQL Forge repository |

### Downloads always point at the newest release

The download buttons ask the GitHub API for the newest published release when the page opens and link straight to its files (the `.exe`, `.msi`, `.AppImage`, `.deb`, `.rpm` and `.dmg`; update signatures and `latest.json` are left out). The visitor's system is detected so the main button offers the right file. If GitHub can't be reached, every button goes to the releases page instead. Nothing needs changing on the site when a new version comes out.

### Updating screenshots

Screenshots come from the EQL Forge repository's `docs/screenshots` (made with its `scripts/screenshots.mjs`). Convert new ones to WebP, for example:

```bash
cwebp -q 82 -resize 1440 0 ../eqlforge/docs/screenshots/forge-colors.png -o public/img/app/forge-colors.webp
```

## Deploying

The live site is **https://eqlforge.lokisoft.xyz**, hosted on Vercel: every push to `main` deploys it. The build is plain static files, so any host works.

**GitHub Pages:** push this repository to GitHub, then in **Settings → Pages** set the source to **GitHub Actions**. `.github/workflows/pages.yml` builds and publishes on every push to `main`, setting the right sub-folder (`/eqlforgewebsite`) on its own. With a custom domain, the sub-folder is left out automatically.

**Vercel or Netlify:** import the repository. Build command `pnpm build`, output folder `out`.

**Any web server:** run `pnpm build` and upload the contents of `out/`. To host it in a sub-folder, build with that folder as the base path:

```bash
NEXT_PUBLIC_BASE_PATH=/eqlforge pnpm build
```

Set `NEXT_PUBLIC_SITE_URL` to the site's full address (for example `https://eqlforge.example.com`) so link previews on Discord, Reddit and social media show the right image.

## License

[MIT](LICENSE) © 2026 Lokisoft

EverQuest and EverQuest Legends are trademarks of Daybreak Game Company LLC. EQL Forge is a fan-made tool and is not made, endorsed or supported by Daybreak.
