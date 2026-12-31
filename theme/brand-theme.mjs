/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// The brand's theme.json: the file the control panel exports (`elpanctl
// provider theme show`). It gives the site its name, logo, favicon and accent
// colour, and the screenshots their look (screens.mjs).

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';
import {themeCss, themeFonts, themeValues} from '../panel/rules/theme-document.mjs';

export const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const cacheDir = path.join(root, 'node_modules/.cache/docs-theme');
const rules = JSON.parse(fs.readFileSync(path.join(root, 'panel/rules/theme-data.json'), 'utf8'));

// What follows a font's own family, as in the panel's lib-font.
const fallbacks = {
  sans: rules.fontStacks['system-sans'],
  display: rules.fontStacks['system-sans'],
  serif: rules.fontStacks['system-serif'],
  mono: rules.fontStacks['system-mono'],
};

const types = {
  'image/svg+xml': 'svg',
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
};
const slots = ['logo', 'logoDark', 'wordmark', 'wordmarkDark'];

const sha = (data) => crypto.createHash('sha256').update(data).digest('hex').slice(0, 16);

function warn(message) {
  console.warn(`theme.json: ${message}`);
}

export function brandDirectory() {
  return path.resolve(root, process.env.DOCS_BRAND || 'src/brand');
}

function decodeImage(uri) {
  // themeCss() and the others have checked the document before.
  const [, type, base64] = /^data:([^;,]+);base64,(.*)$/s.exec(uri);
  const extension = types[type];
  const data = Buffer.from(base64, 'base64');
  const file = path.join(cacheDir, 'brand', `${sha(data)}.${extension}`);
  fs.mkdirSync(path.dirname(file), {recursive: true});
  if (!fs.existsSync(file)) fs.writeFileSync(file, data);
  return {file, type, extension};
}

// The fonts of the brand directory's fonts/: one directory each, as in the
// panel's fonts.d (font.json and the woff2 files it names).
function readFonts(brandDir) {
  const dir = path.join(brandDir, 'fonts');
  const fonts = {};
  if (!fs.existsSync(dir)) return fonts;
  for (const name of fs.readdirSync(dir).sort()) {
    const meta = path.join(dir, name, 'font.json');
    if (!fs.existsSync(meta)) continue;
    const font = JSON.parse(fs.readFileSync(meta, 'utf8'));
    const [min, max] = font.weightRange ?? [400, 400];
    if (
      !/^[a-z0-9-]{1,64}$/.test(font.id ?? '') ||
      !/^[A-Za-z0-9 ._-]{1,64}$/.test(font.family ?? '') ||
      !Number.isInteger(min) ||
      !Number.isInteger(max) ||
      !fallbacks[font.category]
    ) {
      throw new Error(`${meta}: not a font of the panel's fonts.d`);
    }
    const files = Object.entries(font.files ?? {}).map(([style, file]) => {
      const full = path.join(dir, name, path.basename(file));
      if (!/^(normal|italic)$/.test(style) || !full.endsWith('.woff2') || !fs.existsSync(full)) {
        throw new Error(`${meta}: no ${style} file ${file}`);
      }
      return {style, file: full};
    });
    fonts[font.id] = {
      family: font.family,
      min,
      max,
      files,
      stack: `'${font.family}', ${fallbacks[font.category]}`,
    };
  }
  return fonts;
}

/** The brand directory's theme, or null without a theme.json. */
export function loadTheme(brandDir = brandDirectory()) {
  const file = path.join(brandDir, 'theme.json');
  if (!fs.existsSync(file)) return null;

  let document;
  try {
    document = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`${file}: ${error.message}`);
  }

  const available = readFonts(brandDir);
  const data = {
    ...rules,
    fonts: Object.fromEntries(Object.entries(available).map(([id, f]) => [id, f.stack])),
  };
  const fonts = [];
  for (const id of new Set(themeFonts(document, data))) {
    if (available[id]) fonts.push(available[id]);
    else if (!rules.fontStacks[id]) warn(`the font "${id}" is not in ${path.join(brandDir, 'fonts')}: the standard one is used`);
  }

  const name = document.name?.trim() || null;
  const images = {};
  for (const slot of slots) {
    if (!document[slot]) continue;
    // As in the panel, a brand without a name shows no image.
    if (name) images[slot] = decodeImage(document[slot]);
    else warn(`"${slot}" is left out, since the theme has no name`);
  }
  images.logoDark ??= images.logo;
  images.wordmarkDark ??= images.wordmark;

  return {
    document,
    name,
    images,
    fonts,
    hasLook: Boolean(document.mode),
    css: (base = 'stock') => themeCss(document, data, base),
    values: (base = 'stock') => themeValues(document, data, base),
  };
}

// Starlight's accent, from the colours the panel gives the same roles.
function accentCss({light, dark}) {
  const block = (selector, low, accent, high) =>
    `${selector}{--sl-color-accent-low:${low};--sl-color-accent:${accent};--sl-color-accent-high:${high}}`;
  return [
    block(':root', dark['accent-pale'], dark.accent, dark['accent-text']),
    block(":root[data-theme='light']", light['accent-pale'], light['accent-text'], light['accent-text']),
    '',
  ].join('\n');
}

// Serves the theme's favicons, which are in no public directory.
function faviconFiles(files, base) {
  return {
    name: 'docs-theme-favicon',
    hooks: {
      'astro:server:setup': ({server}) => {
        server.middlewares.use((request, response, next) => {
          const url = request.url?.split('?')[0] ?? '';
          const found = files.find((f) => url === base + f.name || url === `/${f.name}`);
          if (!found) return next();
          response.setHeader('Content-Type', found.type);
          response.end(fs.readFileSync(found.file));
        });
      },
      'astro:build:done': ({dir}) => {
        for (const f of files) fs.copyFileSync(f.file, path.join(fileURLToPath(dir), f.name));
      },
    },
  };
}

async function favicon(image, name) {
  if (image.extension !== 'webp') return {name: `${name}.${image.extension}`, file: image.file, type: image.type};
  // Not every browser takes a WebP icon.
  const file = image.file.replace(/webp$/, 'png');
  await sharp(image.file).resize(256, 256, {fit: 'contain', background: '#0000'}).png().toFile(file);
  return {name: `${name}.png`, file, type: 'image/png'};
}

/**
 * What the site takes from the theme. Anything brand.mjs sets wins.
 *
 * `set` names the documentation: "Account owner docs".
 */
export async function siteTheme({brandDir, brand, set, base}) {
  const theme = loadTheme(brandDir);
  const name = theme?.name;
  const site = {
    title: brand.title ?? (name ? `${name} ${set[0].toLowerCase()}${set.slice(1)}` : set),
    logo: undefined,
    favicon: brand.favicon ?? '/favicon.svg',
    head: [],
    css: [],
    integrations: [],
  };
  if (!theme) return site;

  const {logo, logoDark, wordmark, wordmarkDark} = theme.images;
  if (logo) site.logo = {light: logo.file, dark: logoDark.file, alt: ''};
  else if (wordmark) site.logo = {light: wordmark.file, dark: wordmarkDark.file, alt: name, replacesTitle: true};

  if (!brand.favicon && logo) {
    const files = [await favicon(logo, 'theme-favicon')];
    site.favicon = `/${files[0].name}`;
    if (logoDark !== logo) {
      const dark = await favicon(logoDark, 'theme-favicon-dark');
      files.push(dark);
      site.head.push({
        tag: 'link',
        attrs: {rel: 'icon', type: dark.type, href: base + dark.name, media: '(prefers-color-scheme: dark)'},
      });
    }
    site.integrations.push(faviconFiles(files, base));
  }

  if (theme.hasLook) {
    const css = accentCss(theme.values());
    const file = path.join(cacheDir, `accent-${sha(css)}.css`);
    fs.mkdirSync(cacheDir, {recursive: true});
    fs.writeFileSync(file, css);
    site.css.push(file);
  }
  return site;
}
