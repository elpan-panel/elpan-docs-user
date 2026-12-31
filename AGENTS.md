# elpan-docs-user

The domain user docs of Elpan (Astro and Starlight), served at
<https://elpan.io/docs/user/>. The reader is a *domain user*: a person
with an address and a sign-in on a domain of a hosting account, who signs
in at the sign-in portal (`https://accounts.<domain>/`), reads mail in
webmail (`https://mail.<domain>/`) or a mail app, and signs in to other
apps with that identity. They did not set up the server or the account,
and most are not technical.
elpan-website builds and publishes them with Elpan's brand (its README,
"The documentation sets"). The repository itself is a standalone site that
licensees fork and white-label (CC BY 4.0; `README.md`, "White-labeling",
elpan-issues `plans/docs-astro.md`, `plans/docs-user.md`).

Read `STYLE.md` before you write or change a page, and follow it. The rules
broken most often:

- **Only what a domain user sees and does.** How an administrator sets a
  user up, sets policies or helps a user back in is the account docs'
  (`elpan-docs-account`, its **Domain users** section); never explain it
  here. Say "your administrator" (the portal's own words) for whoever
  manages the user's address, and when a screen depends on their settings,
  say so ("if your administrator allows it") and stop.
- **Never "account owner", "hosting provider", "server" or Elpan** in a
  page: the reader knows none of them, and a white-labeled copy shows its
  own name. Say "the sign-in portal", "webmail", "your administrator".
  The one exception is the main page's title, "Elpan for domain users".
- **Nothing only the developers need**, and **nothing that will soon be
  obsolete** (STYLE.md).
- **Don't restate the UI.** Explain only what the screen can't show: a
  cause, a timing, a consequence, what to do.
- **Say it once.** No summary of what a table or a list already says.
- **Use UI labels word for word**, in bold, checked against the code, not
  guessed: the portal in `elpan-panel` `packages/app-auth/` (templates and
  `translations/`), mail setup in `packages/app-system/`; webmail is
  Roundcube with Elpan's plugins (`elpan-spec` `pkgs/elpan-webmail/`), and
  the labels of its stock plugins (filters, vacation, calendar, contacts)
  are checked on a running webmail before they are quoted.
- **Mock names.** The reader is Alice Tan, `alice@tambora-supply.test`, at
  Tambora Supply; a colleague is Budi Santoso (`budi@`), and somebody
  elsewhere `dewi@karimata-freight.test`. Neutral `example.com` where prose
  needs no brand; never `Northwind`, `Acme`, `Contoso`, or `Fernhollow`. The
  full table is in elpan-dev's `AGENTS.md` ("Mock names").
- **Screenshots.** A screenshot of the panel is a saved page, not an image:
  `panel/screens/<name>.html`, drawn in the brand's theme when the docs are
  built, light and dark. Take it with the `panel-screenshot` skill
  (`.agents/skills/panel-screenshot/SKILL.md` in `elpan-dev`) and link it from
  the page as `src/assets/screens/rendered/<name>.png`, by its relative path.
  Never edit a saved page by hand, nor `theme/` and `panel/rules/`, which are
  copies. This repository is public: a saved page holds only what it shows.
- **No Elpan look in the repository.** It ships Starlight's default look
  and a neutral `src/brand/` for licensees to replace; Elpan's own brand
  for elpan.io is elpan-website `docs-brand/`. Keep `src/brand/` small and
  stable: every change there is a conflict in a licensee's rebase.
- **Links** to another page are to its file (`../email/webmail.md`), to
  another documentation set `docset:<set>/<path>`, never an elpan.io URL
  (STYLE.md, "Structure").

`npm run build` checks the links and headings; run it before you commit.
