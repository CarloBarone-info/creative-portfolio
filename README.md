# Carlo Barone — Creative portfolio

An independent React + TypeScript + Vite portfolio for music composition, film scoring, sound design and arrangements.

## Content

- Indie Film Music Contest 2026: both original entries (animation and live action), credits, context and the original project page.
- Music arrangements and original compositions: the existing MuseScore catalogue and artwork.

This migrates the creative-practice section of the [design and engineering portfolio](https://github.com/CarloBarone-info/website). Interaction-design research remains in that portfolio; event planning remains in the [events portfolio](https://github.com/CarloBarone-info/events-portfolio).

## Visual identity

The shared circular portrait mark uses deep forest green (`#122820`) on mint (`#B9F4AB`), distinguishing the creative portfolio from the design and events portfolios. Warm ivory and editorial serif headings complement the dark, music-focused design.

## Development

Use Node.js 22 or later:

```bash
npm ci
npm run dev
npm run test
npm run build
npm run preview
```

## Publishing

The site is built for https://carlobarone-info.github.io/creative-portfolio/.

In repository **Settings → Pages**, choose **GitHub Actions** as the source. The workflow validates pull requests and builds/deploys on pushes to `main`, and can also be run manually from Actions. If the first deployment ran before Pages was enabled, rerun it after enabling Pages.

Videos load only after a visitor chooses to play one; original YouTube links remain available. No music files are duplicated.
