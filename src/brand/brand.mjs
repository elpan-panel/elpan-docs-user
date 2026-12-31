/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// The brand of this documentation site: everything a white-labeled copy
// changes is in this directory (README.md, "White-labeling"). Paths are
// relative to this directory. Beside this file there may be a theme.json, the
// theme your control panel exports: the site takes its name, logo, favicon
// and accent colour from it, and its screenshots the whole look. What is set
// here wins over it.
export default {
  // The site's name: in the header and after every page's title. Without one
  // it is "Domain user docs", after the name in theme.json when there is one.
  title: undefined,
  description: 'Sign in, keep your sign-in safe, and use your email, calendar, contacts and apps',

  // A logo in the header, beside the title or instead of it; without one,
  // theme.json's:
  //   logo: {light: './logo.svg', dark: './logo-dark.svg', alt: 'Bromo Hosting', replacesTitle: true},
  logo: undefined,

  // In public/ (served as is); without one, theme.json's logo, or
  // /favicon.svg.
  favicon: undefined,

  // Icon links in the header (Starlight's `social` option):
  //   social: [{icon: 'external', label: 'Bromo Hosting', href: 'https://bromo.test/'}],
  social: [],

  // Extra tags for every page's <head> (Starlight's `head` option).
  head: [],

  // Where the other documentation sets are. A `docset:<name>/<path>` link in a
  // page goes to <URL><path>; a link to a set with no URL here is shown as
  // its text, without a link.
  docSets: {
    account: 'https://elpan.io/docs/account/',
    provider: 'https://elpan.io/docs/provider/',
    admin: 'https://elpan.io/docs/admin/',
  },

  // Code blocks: Expressive Code's options (https://expressive-code.com/),
  // e.g. one theme for both modes and rounder corners:
  //   expressiveCode: {themes: ['github-dark'], styleOverrides: {borderRadius: '8px'}},
  expressiveCode: undefined,

  // Starlight components to replace with your own (.astro files here):
  //   components: {Header: './Header.astro'},
  components: {},
};
