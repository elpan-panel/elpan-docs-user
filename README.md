# elpan-docs-user

The domain user documentation for Elpan: signing in at the sign-in portal
(`https://accounts.<domain>/`), passkeys, two-step sign-in and devices,
webmail and mail apps, filters and vacation replies, calendar and contacts,
and signing in to other apps and AI apps with the same identity. Built with
[Astro](https://astro.build/) and
[Starlight](https://starlight.astro.build/), published at
<https://elpan.io/docs/user/>.

The sibling repositories are
[elpan-docs-account](https://github.com/elpan-panel/elpan-docs-account)
(<https://elpan.io/docs/account/>, for account owners),
[elpan-docs-provider](https://github.com/elpan-panel/elpan-docs-provider)
(<https://elpan.io/docs/provider/>, for hosting providers) and
[elpan-docs-admin](https://github.com/elpan-panel/elpan-docs-admin)
(<https://elpan.io/docs/admin/>, for server operators). The four are built
the same way; each has [writing guidelines](STYLE.md) for its reader.

The documentation is licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ([LICENSE](LICENSE)):
you may copy, change and publish it, under your own brand too, if you give
credit.

## Local development

```bash
npm ci
npm run dev
```

The site is at <http://localhost:4321/>; most changes show up live.

## Build

```bash
npm run build
```

Writes the site into `build/`: static files to serve from any web server or
static host. A link to a missing page or heading fails the build. The
environment says where it is served:

| Variable | What | Default |
| --- | --- | --- |
| `DOCS_BASE` | the path it is served at (`/docs/user/`) | `/` |
| `DOCS_SITE` | the origin it is served from (`https://docs.example.com`), for canonical URLs and the sitemap | none |
| `DOCS_BRAND` | a brand directory to use instead of `src/brand/` (below) | `src/brand` |

`npm run preview` serves `build/` locally.

## White-labeling

To publish these docs to your own customers under your own brand, fork this
repository, change the brand, and deploy the build to your own site.

Everything that makes up the brand is in `src/brand/`:

| File | What |
| --- | --- |
| `theme.json` | your theme, the file the control panel exports: the site's name, logo, favicon and accent colour, and the look of the screenshots (below) |
| `fonts/` | the fonts the theme names, when they are not the panel's standard ones (below) |
| `brand.mjs` | the site's title, the header's logo and links, the favicon, `<head>` tags, where the other documentation sets are (`docSets`), and Starlight components to replace with your own |
| `brand.css` | your styles, loaded after Starlight's own: its `--sl-*` custom properties (colours, fonts) or anything else |
| `public/` | files served as they are: the favicon, a logo |

The repository's own brand is Starlight's default look with no logo, theme or
fonts.

**The theme.** One file gives the control panel and these docs the same look.
Export it from the panel (`elpanctl provider theme show server --format=json >
theme.json`) and put it here. What `brand.mjs` and `brand.css` set wins over
it. A theme without a name shows no images, as in the panel.

A theme can name a font that is not one of the panel's standard ones. Copy its
directory (`font.json` and the `.woff2` files) from the server's
`/usr/lib/elpan/fonts/fonts.d/elpan/` into `fonts/`; without it the build warns and uses the
standard font.

**The screenshots.** A page's screenshots of the panel are not images in this
repository but saved pages, in `panel/screens/`. The build draws them in your
theme, light and dark, with Chromium, which it needs only when there are any.
Install it once: `npx playwright install chromium`. The files in `panel/` are
not under CC BY 4.0: you may use them to build and publish these docs, not
for anything else ([panel/LICENSE](panel/LICENSE)).

**The other documentation sets.** A page links into the account docs with a `docset:` link, which goes to the set's URL in `brand.mjs`'s
`docSets`. Point them at your own copies of those sets, or remove a set you
do not publish: its links are then shown as text, without a link.

**The credit.** The licence asks for credit. The footer of every page gives
it ("Based on the Elpan documentation, licensed under CC BY 4.0",
`src/components/Footer.astro`); keep that line, or give the same credit in
another reasonable way. The licence covers the text, not the Elpan name or
logo.

**The pages.** Change any page you like; the fewer you change, the fewer
conflicts when you take our updates. Only the main page's title
(`src/content/docs/index.md`) names Elpan: change it to your own name. The
pages say "the sign-in portal", "webmail" and "your administrator", so they
read as your own.

**Taking our updates.** Our `main` is linear, one commit per change, so
rebase your branch onto it from time to time:

```bash
git remote add upstream https://github.com/elpan-panel/elpan-docs-user.git
git fetch upstream
git rebase upstream/main
npm ci && npm run build
```

We keep `src/brand/` small and rarely touch it, so a conflict there is rare.
To keep your brand out of the repository altogether, put it in a directory
of your own with the same files and build with `DOCS_BRAND=<that
directory>`; then only the pages you change can conflict.
