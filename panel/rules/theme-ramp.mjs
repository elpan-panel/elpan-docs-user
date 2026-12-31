/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

function oklchFromHex(hex        )                           {
    const m = /^#([0-9a-f]{6})$/i.exec(hex);

    if (!m) {
        throw new Error(`Invalid color "${hex}", expected #rrggbb`);
    }

    const [r, g, b] = [0, 2, 4].map((i) => srgbToLinear(parseInt(m[1].slice(i, i + 2), 16) / 255));

    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const mm = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

    const labL = 0.2104542553 * l + 0.793617785 * mm - 0.0040720468 * s;
    const labA = 1.9779984951 * l - 2.428592205 * mm + 0.4505937099 * s;
    const labB = 0.0259040371 * l + 0.7827717662 * mm - 0.808675766 * s;

    return [labL, Math.hypot(labA, labB), Math.atan2(labB, labA)];
}

function oklchToHex(lightness        , chroma        , hue        )         {
    const [r, g, b] = toLinearSrgb(lightness, chroma, hue);

    const toByte = (channel        )         =>
        Math.round(linearToSrgb(Math.max(0, Math.min(1, channel))) * 255);

    return (
        '#' +
        [toByte(r), toByte(g), toByte(b)].map((c) => c.toString(16).padStart(2, '0')).join('')
    );
}

function clampChroma(lightness        , chroma        , hue        )         {
    if (isInGamut(lightness, chroma, hue)) {
        return chroma;
    }

    let low = 0;
    let high = chroma;

    for (let i = 0; i < 24; i++) {
        const mid = (low + high) / 2;

        if (isInGamut(lightness, mid, hue)) {
            low = mid;
        } else {
            high = mid;
        }
    }

    return low;
}

function toLinearSrgb(lightness        , chroma        , hue        )                           {
    const labA = chroma * Math.cos(hue);
    const labB = chroma * Math.sin(hue);

    const l_ = (lightness + 0.3963377774 * labA + 0.2158037573 * labB) ** 3;
    const m_ = (lightness - 0.1055613458 * labA - 0.0638541728 * labB) ** 3;
    const s_ = (lightness - 0.0894841775 * labA - 1.291485548 * labB) ** 3;

    return [
        +4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
        -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
        -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
    ];
}

function isInGamut(lightness        , chroma        , hue        )          {
    return toLinearSrgb(lightness, chroma, hue).every(
        (channel) => channel >= -1e-6 && channel <= 1 + 1e-6,
    );
}

function srgbToLinear(channel        )         {
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(channel        )         {
    return channel <= 0.0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - 0.055;
}

function makeDerive(pickHex        , stockHex        )                             {
    const [, chroma, hue] = oklchFromHex(pickHex);
    const [, stockChroma, stockHue] = oklchFromHex(stockHex);
    const chromaScale = chroma / stockChroma;

    return (anchor        )         => {
        const [anchorL, anchorC, anchorH] = oklchFromHex(anchor);
        const targetC = anchorC * chromaScale;
        const targetH = hue + (anchorH - stockHue);

        return oklchToHex(anchorL, clampChroma(anchorL, targetC, targetH), targetH);
    };
}

function mapValues(anchors          , derive                            )           {
    const out           = {};

    for (const [key, anchor] of Object.entries(anchors)) {
        out[key] = derive(anchor);
    }

    return out;
}

const STOCK_ACCENT = '#0891b2';

const ACCENT_RAMP_ANCHORS           = {
    'color-accent-50': '#ecfeff',
    'color-accent-100': '#cffafe',
    'color-accent-200': '#a5f3fc',
    'color-accent-300': '#67e8f9',
    'color-accent-400': '#22d3ee',
    'color-accent-500': '#06b6d4',
    'color-accent-600': '#0891b2',
    'color-accent-700': '#0e7490',
    'color-accent-800': '#155e75',
    'color-accent-900': '#083344',
    'color-accent-text': '#155e75',
    'color-accent-pale': '#cffafe',
    'color-accent-tint': '#ecfeff',
};

const ACCENT_LIGHT_ANCHORS           = {
    accent: '#0891b2',
    'accent-text': '#155e75',
    'accent-pale': '#cffafe',
    'accent-tint': '#ecfeff',
};

const ACCENT_DARK_ANCHORS           = {
    accent: '#22a3bf',
    'accent-text': '#67e8f9',
    'accent-pale': '#0e4c5e',
    'accent-tint': '#0a3644',
    'side-active-fg': '#67e8f9',
    link: '#67e8f9',
    'link-primary': '#67e8f9',
    'input-focus': '#67e8f9',
    'badge-info-fg': '#9af0fb',
    'accent-fg': '#052532',
};

const ACCENT_DARK_ALPHA_ANCHORS                                   = {
    'badge-info-bg': ['#67e8f9', '1f'],
};

export function accentRamp(accent        )                                                      {
    const derive = makeDerive(accent, STOCK_ACCENT);
    const dark = mapValues(ACCENT_DARK_ANCHORS, derive);

    for (const [key, [anchor, alpha]] of Object.entries(ACCENT_DARK_ALPHA_ANCHORS)) {
        dark[key] = derive(anchor) + alpha;
    }

    return {
        root: mapValues(ACCENT_RAMP_ANCHORS, derive),
        light: mapValues(ACCENT_LIGHT_ANCHORS, derive),
        dark,
    };
}

export const STOCK_BACKGROUND = '#f6f9fb';

const SURFACE_LIGHT_ANCHORS           = {
    surface: '#ffffff',
    'surface-2': '#f6f9fb',
    'surface-3': '#eef3f6',
    rule: '#dfe6ea',
    'rule-2': '#e9eef2',
    bg: '#f6f9fb',
    text: '#052532',
    'text-2': '#1a3a47',
    'text-3': '#4a6876',
    'text-4': '#5a7682',
    'side-bg': '#052532',
    'side-hover': '#0a2e3b',
    'side-active-bg': '#0a2e3b',
    'side-group-label': '#8aa0ab',
    'side-fg': '#8aa0ab',
    'side-fg-strong': '#f4f8fa',
    'top-bg': '#ffffff',
    'top-border': '#dfe6ea',
    'input-bg': '#ffffff',
    'input-border': '#dfe6ea',
    'badge-neutral-bg': '#eef2f6',
    'badge-neutral-fg': '#3a556a',
};

const SURFACE_DARK_ANCHORS           = {
    surface: '#0a212b',
    'surface-2': '#06161d',
    'surface-3': '#13333f',
    rule: '#14303b',
    'rule-2': '#0f2732',
    bg: '#06161d',
    text: '#f4f8fa',
    'text-2': '#c8d6dd',
    'text-3': '#7ea2b0',
    'text-4': '#7290a0',
    'side-bg': '#052532',
    'side-hover': '#0a2e3b',
    'side-active-bg': '#0a2e3b',
    'side-group-label': '#8aa0ab',
    'side-fg': '#8aa0ab',
    'side-fg-strong': '#f4f8fa',
    'top-bg': '#0a212b',
    'top-border': '#13272f',
    'input-bg': '#06161d',
    'input-border': '#14303b',
    'badge-neutral-bg': '#13333f',
    'badge-neutral-fg': '#c8d6dd',
};

export function surfaceRamp(background        )                                      {
    const derive = makeDerive(background, STOCK_BACKGROUND);

    return {
        light: mapValues(SURFACE_LIGHT_ANCHORS, derive),
        dark: mapValues(SURFACE_DARK_ANCHORS, derive),
    };
}

const CARD_DARK_ANCHORS           = {
    surface: '#0a212b',
    'top-bg': '#0a212b',
    'input-bg': '#06161d',
};

export function cardRamp(card        )                                      {
    const pick = card.toLowerCase();
    const [, chroma, hue] = oklchFromHex(pick);
    const light           = {};
    const dark           = {};

    for (const [key, anchor] of Object.entries(CARD_DARK_ANCHORS)) {
        const [anchorL] = oklchFromHex(anchor);

        light[key] = pick;
        dark[key] = oklchToHex(anchorL, clampChroma(anchorL, chroma, hue), hue);
    }

    return { light, dark };
}

const TERMINAL_ACCENT_ANCHORS           = {
    'term-light-cyan': '#0e7490',
    'term-light-selection': '#67e8f9',
    'term-light-selection-inactive': '#a5f3fc',
    'term-dark-cyan': '#67e8f9',
    'term-dark-selection': '#0e4c5e',
    'term-dark-selection-inactive': '#0a3644',
};

const TERMINAL_BACKGROUND_ANCHORS           = {
    'term-light-bg': '#fbfcfd',
    'term-light-fg': '#1a3a47',
    'term-light-bar': '#f1f4f6',
    'term-light-hairline': '#e0e6ea',
    'term-light-hairline-2': '#dfe6ea',
    'term-light-linenr': '#8aa0ab',
    'term-light-linenr-active': '#4a6876',
    'term-dark-bg': '#06161d',
    'term-dark-fg': '#c8d6dd',
    'term-dark-bar': '#0a2128',
    'term-dark-hairline': '#13272f',
    'term-dark-hairline-2': '#14303b',
    'term-dark-linenr': '#5a7682',
    'term-dark-linenr-active': '#7ea2b0',
};

export function terminalRamp(accent               , background               )           {
    let tokens           = {};

    if (accent !== null) {
        tokens = mapValues(TERMINAL_ACCENT_ANCHORS, makeDerive(accent, STOCK_ACCENT));
    }

    if (background !== null) {
        tokens = {
            ...tokens,
            ...mapValues(TERMINAL_BACKGROUND_ANCHORS, makeDerive(background, STOCK_BACKGROUND)),
        };
    }

    return tokens;
}
