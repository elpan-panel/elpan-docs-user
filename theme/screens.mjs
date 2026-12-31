/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// Draws the screenshots: every page of panel/screens/ in the brand's theme,
// light and dark, into src/assets/screens/rendered/. `npm run dev` and
// `npm run build` run it first; what did not change is not drawn again.

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {brandDirectory, cacheDir, loadTheme, root} from './brand-theme.mjs';
import {layOut} from './layout.mjs';

const screensDir = path.join(root, 'panel/screens');
const assetsDir = path.join(root, 'panel/assets');
const outDir = path.join(root, 'src/assets/screens/rendered');
const origin = 'http://screens.invalid';
const mimes = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  woff2: 'font/woff2',
};

const read = (file) => fs.readFileSync(file);
const dataUri = (image) => `data:${image.type};base64,${read(image.file).toString('base64')}`;

/** The pages to draw: panel/screens/<name>.html, and its <name>.json. */
export function screens() {
  if (!fs.existsSync(screensDir)) return [];
  return fs
    .readdirSync(screensDir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => {
      const name = f.slice(0, -5);
      const html = fs.readFileSync(path.join(screensDir, `${name}.html`), 'utf8');
      const assets = [...html.matchAll(/\.\.\/assets\/([\w.-]+)/g)].map((m) => m[1]);
      const css = assets.filter((a) => a.endsWith('.css')).map((a) => fs.readFileSync(path.join(assetsDir, a), 'utf8'));
      return {name, html, css: css.join('\n'), ...JSON.parse(fs.readFileSync(path.join(screensDir, f), 'utf8'))};
    });
}

// A token the page's CSS does not have would leave the page half themed.
function checkTokens(screen, css) {
  const missing = [...css.matchAll(/(--[\w-]+):/g)].map((m) => m[1]).filter((v) => !screen.css.includes(`${v}:`) && !screen.unused?.includes(v));
  if (missing.length) {
    throw new Error(
      `panel/screens/${screen.name}.html: older than the panel's theme rules, it does not have ${[...new Set(missing)].join(', ')}`,
    );
  }
}

const fontFaces = (theme) =>
  (theme?.fonts ?? [])
    .flatMap((font) =>
      font.files.map(
        (f) =>
          `@font-face{font-family:'${font.family}';src:url("data:font/woff2;base64,${read(f.file).toString('base64')}") format('woff2');font-weight:${font.min} ${font.max};font-style:${f.style}}`,
      ),
    )
    .join('\n');

// Runs in the page: puts the brand where the panel has it.
function applyBrand({name, logo, logoDark, wordmark, wordmarkDark, dark}) {
  const image = (src, box, className) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    if (box) {
      img.width = Math.round(box.width);
      img.height = Math.round(box.height);
    }
    if (className) img.className = className;
    return img;
  };
  if (name) {
    for (const el of document.querySelectorAll('[data-theme-slot="name"]')) el.textContent = name;
  }
  if (wordmark) {
    for (const el of document.querySelectorAll('[data-theme-wordmark]')) {
      el.replaceChildren(image(dark ? wordmarkDark : wordmark, null, el.dataset.themeWordmark));
    }
  }
  if (logo) {
    for (const el of document.querySelectorAll('[data-theme-slot="mark"]')) {
      const onDark = dark || el.dataset.themeGround === 'dark';
      // A mark another width hides (the top bar's, on a desktop) has no size.
      const box = el.getBoundingClientRect();
      const size = box.width ? box : {width: 22, height: 22};
      el.replaceWith(image(onDark ? logoDark : logo, size, el.getAttribute('class')));
    }
  }
}

async function draw(browser, job) {
  const {screen, shot, scheme, theme, css, out} = job;
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: {width: shot.width, height: shot.height},
    deviceScaleFactor: shot.scale ?? 2,
    colorScheme: scheme,
    reducedMotion: 'reduce',
  });
  try {
    await context.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      const file =
        url.pathname === '/screens/page.html' ? null : path.join(assetsDir, path.basename(url.pathname));
      if (file && !fs.existsSync(file)) return route.abort();
      return route.fulfill({
        contentType: file ? mimes[path.extname(file).slice(1)] : mimes.html,
        body: file ? read(file) : screen.html,
      });
    });
    const page = await context.newPage();
    const failed = [];
    page.on('requestfailed', (r) => failed.push(r.url()));
    await page.goto(`${origin}/screens/page.html`, {waitUntil: 'load'});
    const dark = scheme === 'dark';
    await page.evaluate((dark) => {
      document.documentElement.classList.toggle('dark', dark);
      document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
    }, dark);
    const style = [
      fontFaces(theme),
      css,
      '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}',
    ].join('\n');
    // Not addStyleTag(), which waits for an event a page without JavaScript
    // does not give.
    await page.evaluate((style) => {
      document.head.append(Object.assign(document.createElement('style'), {textContent: style}));
    }, style);
    if (theme) {
      const {logo, logoDark, wordmark, wordmarkDark} = theme.images;
      await page.evaluate(applyBrand, {
        name: theme.name,
        logo: logo && dataUri(logo),
        logoDark: logo && dataUri(logoDark),
        wordmark: wordmark && dataUri(wordmark),
        wordmarkDark: wordmark && dataUri(wordmarkDark),
        dark,
      });
    }
    await page.evaluate(() =>
      Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => {}))]),
    );
    await page.evaluate(layOut);
    if (shot.fullPage) {
      // As tall a window as the page, or its fixed sidebar ends halfway.
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.setViewportSize({width: shot.width, height: Math.max(height, shot.height)});
    }
    if (failed.length) throw new Error(`panel/screens/${screen.name}.html: missing ${failed.join(', ')}`);
    fs.mkdirSync(path.dirname(out), {recursive: true});
    // A busy build machine can take long for a page's first picture.
    const options = {path: `${out}.part`, type: 'png', animations: 'disabled', timeout: 120_000};
    if (shot.selector) await page.locator(shot.selector).first().screenshot(options);
    else await page.screenshot({...options, fullPage: shot.fullPage ?? false, clip: shot.clip});
    fs.renameSync(`${out}.part`, out);
  } finally {
    await context.close();
  }
}

async function launch() {
  const {chromium} = await import('playwright');
  try {
    // Without the desktop's display: a sleeping one never answers, and the
    // headless browser would wait for it.
    const {DISPLAY, WAYLAND_DISPLAY, ...env} = process.env;
    return await chromium.launch({env});
  } catch (error) {
    if (/Executable doesn't exist/.test(error.message)) {
      throw new Error('The screenshots are drawn with Chromium. Install it once: npx playwright install chromium');
    }
    throw error;
  }
}

/** Draws every screenshot that is not in the cache, and copies all to `to`. */
export async function render({to = outDir, brandDir = brandDirectory()} = {}) {
  const pages = screens();
  fs.rmSync(to, {recursive: true, force: true});
  if (!pages.length) return {drawn: 0, total: 0};
  const theme = loadTheme(brandDir);
  const code = ['screens.mjs', 'layout.mjs'].map((f) => read(path.join(root, 'theme', f)));
  const {version} = JSON.parse(read(path.join(root, 'node_modules/playwright/package.json')));

  const jobs = pages.flatMap((screen) => {
    const css = theme?.css(screen.base ?? 'stock') ?? '';
    checkTokens(screen, css);
    return screen.shots.flatMap((shot) =>
      ['light', 'dark'].map((scheme) => {
        const hash = crypto.createHash('sha256');
        for (const part of [
          ...code,
          version,
          screen.html,
          css,
          fontFaces(theme),
          JSON.stringify([shot, scheme, theme?.name, Object.values(theme?.images ?? {}).map((i) => i?.file)]),
        ]) {
          hash.update(part).update('\0');
        }
        const file = `${shot.name ?? screen.name}-${scheme}.png`;
        return {screen, shot, scheme, theme, css, file, out: path.join(cacheDir, 'screens', `${hash.digest('hex').slice(0, 32)}.png`)};
      }),
    );
  });

  const todo = jobs.filter((job) => !fs.existsSync(job.out));
  if (todo.length) {
    const browser = await launch();
    try {
      const queue = [...todo];
      await Promise.all(
        Array.from({length: 4}, async () => {
          for (let job = queue.shift(); job; job = queue.shift()) await draw(browser, job);
        }),
      );
    } finally {
      await browser.close();
    }
  }
  fs.mkdirSync(to, {recursive: true});
  for (const job of jobs) fs.copyFileSync(job.out, path.join(to, job.file));
  return {drawn: todo.length, total: jobs.length};
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === path.join(root, 'theme/screens.mjs')) {
  try {
    const {drawn, total} = await render();
    if (total) console.log(`Screenshots: ${total}, ${drawn} drawn`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
