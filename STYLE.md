# Writing guidelines

These docs cover **being a domain user**: signing in at the sign-in portal
(`https://accounts.<domain>/`) and keeping that sign-in safe, reading and
sending mail in webmail (`https://mail.<domain>/`) or a mail app, calendar
and contacts, and signing in to other apps and AI apps with the same
identity.

The reader is a person with an address on a domain, such as
`alice@tambora-supply.test`: an employee, a member, a family member. Someone
else set up their address and manages it. Most are not technical, read a
page to get one thing done, and often read it on a phone. Write for them.

Address the reader as "you". Call whoever manages their address **your
administrator**, as the sign-in portal does ("Ask your administrator").
Never "account owner", "hosting provider", "server administrator" or
"server": the reader has never met those words.

The other tiers have their own docs; link there only to help an
administrator reading along, never to send the reader:

- **Account owners** (`elpan-docs-account`, <https://elpan.io/docs/account/>):
  creating domain users, their authentication policy, groups, mail
  policies, helping a user back in. Its **Domain users** section is the
  other side of these pages.
- **Hosting providers** (`elpan-docs-provider`) and **server operators**
  (`elpan-docs-admin`): nothing a domain user needs.

## Who the page is for

Tell the reader only what they see and do in the sign-in portal, webmail,
their mail and calendar apps, and the apps that sign in with their
identity. Keep out:

- what the administrator sets and how (say that a screen depends on it, "if
  your administrator allows it", and stop);
- how the server or the panel works inside;
- developer internals (packages, protocols' details, design rationale that
  changes nothing the reader does).

### Nothing only the developers need

Information that only helps the people who build Elpan (the panel's
developers, us) never goes in these docs, however accurate it is: put it in
the dev docs, elpan-panel `docs/`. If you are documenting a feature you
just built, most of what you know about it is of this kind.

### Nothing that will soon be obsolete

Document the product as it is and will stay. Leave out what stops being
true or useful within a release or two: a deprecation or a migration in
progress, a one-time event at an upgrade, "since release X", "no longer",
"used to", a workaround for a defect about to be fixed.

## Voice

Plain, direct, short, and kind. Say what a thing is and what to do, then
stop.

- **Lead with the task.** Open a page with one sentence that says what it
  lets the reader do. Most pages are a short explanation, then numbered
  steps.
- **Cut the throat-clearing.** No "This page explains", "It is important
  to understand".
- **Say it once.** Don't restate a sentence in other words, and don't end a
  section by summarizing it.
- **Everyday words.** "sign in", "app", "phone", "computer", "code"; no
  "authenticate", "client", "credential", "OIDC", "TOTP", "FIDO2" unless
  the screen shows the word, and then explain it in a few words the first
  time on a page. "Passkey", "two-step sign-in", "app password" and
  "authenticator app" are the words to use.
- **Short sentences.** Split a sentence that grows past ~25 words.
- **Imperatives for steps** ("Open **Security & Sign-In**", not "You
  should open …"). One action per step.
- **Name the device.** Say what to do on the phone and what on the
  computer when a step crosses devices.
- **Concrete over abstract.** Use `alice@tambora-supply.test` for the reader,
  `tambora-supply.test` for the domain (`accounts.tambora-supply.test`,
  `mail.tambora-supply.test`), or neutral `example.com`.
- **No idioms that don't translate.** Avoid wordplay and culture-bound
  idioms.
- **Inform, don't exclaim.** No exclamation marks. No "simply", "just",
  "easy", "obviously", "of course".
- **Describe only what the product does.** Check every label against the
  code (below), and every step on a running portal or webmail when you
  can.

## Tone and asides

- Don't restate the screen's own labels, badges, buttons or columns in a
  gloss table. Explain only what the screen can't show: a cause, a timing,
  a consequence, what to do next.
- **Asides hold the traps** (Starlight's four kinds; a title in brackets,
  `:::caution[Title]`, is optional):
  - `:::danger` — Loss of mail, loss of access, or a security hole (losing
    the last way to sign in, sharing a code someone asked for).
  - `:::caution` — The common mistake or what cannot be undone (a setup
    link that works once, backup codes shown once).
  - `:::tip` — The shortcut or the safer choice (a passkey instead of a
    password, a second passkey on another device).
  - `:::note` — A limit, or that a screen depends on your administrator.

## Terminology

Use UI labels word for word in **bold**, checked against the code:

- the sign-in portal: `elpan-panel` `packages/app-auth/templates/` and
  `packages/app-auth/translations/` (the English source strings);
- mail setup and automatic setup: `packages/app-auth/templates/home/` and
  `packages/app-system/`;
- webmail: Roundcube with Elpan's plugins, `elpan-spec`
  `pkgs/elpan-webmail/` (`sources/config.inc.php` says which plugins are
  on). The stock plugins' labels (filters, vacation reply, forwarding,
  calendar, contacts) are not in our repositories: check them on a running
  webmail before you quote them.

| Term | Meaning |
| --- | --- |
| domain user | The reader: a person with an address and a sign-in on a domain. Used in the docs' title and where the reader needs a name for what they are; in a page, "you". |
| your administrator | Whoever manages the reader's address: creates it, sets its sign-in rules, helps them back in. |
| sign-in portal | `https://accounts.<domain>/`: where the reader signs in, and their own pages (security, sessions, apps, profile, activity). |
| webmail | `https://mail.<domain>/`: mail, filters, calendar and contacts in the browser. |
| setup link | The single-use link (or the address and PIN) the reader gets to set up their sign-in. |
| passkey | A sign-in that uses the phone's or computer's screen lock, or a security key, instead of a password. |
| two-step sign-in | A second step after the password: a code from an authenticator app, a backup code, or approving on another device. |
| app password | A password made for one mail, calendar or file app, used instead of the real sign-in. |
| connected app | An app the reader allowed to use their identity or their mailbox. |

## Titles and casing

Page titles, headings, and `_category_.json` labels use **sentence
case**, except when a page title names a screen word for word (such as
**Security & Sign-In**, **App Passwords**, **Connected Apps**), which
takes the screen's Title Case. Sidebar categories are always sentence
case. Prefer a task as a title ("Set up a mail app", "Add a passkey").

## Structure

- One page per task or feature. Keep each page under ~1,000 words.
- A page is `src/content/docs/<group>/<page>.md`. Its front matter holds
  `title` (shown as the page's heading: the body has no `#` heading of its
  own), `description`, and `sidebar: {order: N}` (its place in its group).
- A group is a directory with a `_category_.json` (`label`, and `position`
  among its siblings) and an `index.mdx`: the group's page, its
  description and a card for each page in it (`<CategoryIndex />`).
- **Default hostnames.** `accounts.<domain>` and `mail.<domain>` are
  defaults, not fixed names. Say "by default" where a page gives one as the
  address of something; an example ("such as", "e.g.") and a command need
  no such words. Say that a name can be changed only where the product has
  a way to change it.
- **Links.** Link another page of these docs by its file, relative to the
  page (`[App passwords](../email/app-passwords.md#make-one)`); the build
  turns it into the page's URL and fails on a missing page or heading.
  Link the other documentation sets with `docset:` and the path of the page
  there, never a URL (`[Domain users](docset:account/domain-users/)`): a
  white-labeled copy points them at its own sites (README.md,
  "White-labeling").
- **The product's name.** Never name Elpan in a page: the reader sees
  their administrator's brand. Say "the sign-in portal" and "webmail".
  The one exception is the main page's title, "Elpan for domain users",
  which matches the other documentation sets'.
- Never depend on position ("as shown above", "the image below"), so pages
  translate cleanly.
