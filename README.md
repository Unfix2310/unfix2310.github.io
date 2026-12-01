# Luna Keep

Independent product website: https://lunakeep.github.io/

- Home: `/`
- Privacy policy: `/privacy/`
- Support: `/support/`

All three pages include English and Traditional Chinese content (`#zh`). Styles, icons, and images are stored in this repository; no assets are loaded from the studio website.

## Local development

This is a plain HTML/CSS site with no package dependencies or build step. From this directory run:

```sh
python3 -m http.server 3001 --bind 0.0.0.0
```

Check `/`, `/privacy/`, and `/support/`, including the Chinese links, stylesheet, and icons.

## GitHub Pages

Enable GitHub Pages for `lunakeep/lunakeep.github.io` using **Deploy from a branch**, branch `main`, folder `/ (root)`. The `.nojekyll` file enables direct static publishing at `https://lunakeep.github.io/`.

Publish this site before deploying the studio redirects. The studio links and legacy redirects target `https://lunakeep.github.io/`.

## Website decisions

See [ADR 0001](docs/adr/0001-website-marketing-and-macaron.md) for the marketing candidate list, accepted six-card scope, Macaron color tokens, and app image provenance. Deferred ideas require a separate decision.
