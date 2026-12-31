/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

import { accentRamp, cardRamp, surfaceRamp, terminalRamp } from './theme-ramp.mjs';

const DATA_VERSION = 1;

export function themeTokens(document         , data           , base               )              {
    const look = readDocument(document, data);
    const under = own(data.bases, base);

    if (under === undefined) {
        throw new Error(`Unknown theme base "${base}"`);
    }

    const over = look === null ? { root: {}, light: {}, dark: {} } : lookTokens(look, data);

    return {
        root: { ...under.root, ...over.root },
        light: { ...under.light, ...over.light },
        dark: { ...under.dark, ...over.dark },
    };
}

export function themeCss(document         , data           , base               )         {
    const { root, light, dark } = themeTokens(document, data, base);

    return [
        renderBlock('html:root', { ...root, ...light }, data),
        renderBlock('html:root.dark', dark, data),
    ].filter((block) => block !== '').join('\n');
}

export function themeValues(document         , data           , base               )                                      {
    const { root, light, dark } = themeTokens(document, data, base);

    return {
        light: resolveValues('light', { ...root, ...light }, data),
        dark: resolveValues('dark', { ...root, ...dark }, data),
    };
}

export function themeFonts(document         , data           )           {
    const look = readDocument(document, data);
    const ids = look === null ? [] : [look.fontText, look.fontHeading, look.fontMono];

    return [...new Set(ids.filter((id) => id !== null))];
}

function lookTokens(look      , data           )              {
    let root           = {};
    let light           = {};
    let dark           = {};

    if (look.mode === 'preset') {
        ({ root, light, dark } = data.presets[look.presetId          ]);
    } else if (look.mode === 'custom') {
        const accent = look.accent          ;
        const surfaces = look.background === null ? null : surfaceRamp(look.background);
        const cards = look.card === null ? null : cardRamp(look.card);

        ({ root, light, dark } = accentRamp(accent));
        root = { ...root, ...terminalRamp(accent, look.background) };
        light = { ...light, ...surfaces?.light, ...cards?.light };
        dark = { ...dark, ...surfaces?.dark, ...cards?.dark };
    } else {
        light = withLegibleAccentFg(look.expertLight, 'accent', 'light', data);
        dark = withLegibleAccentFg(look.expertDark, 'accent-text', 'dark', data);
    }

    root = { ...root };

    for (const [corner, length] of Object.entries(look.corners)) {
        for (const key of data.corners[corner]) {
            root[key] = length;
        }
    }

    for (const [key, id] of [
        ['font-sans', look.fontText],
        ['font-heading', look.fontHeading],
        ['font-mono', look.fontMono],
    ]         ) {
        const stack = id === null ? undefined : own(data.fonts ?? {}, id) ?? own(data.fontStacks, id);

        if (stack !== undefined) {
            root[key] = stack;
        }
    }

    for (const [key, weight] of [
        ['weight-text', look.fontTextWeight],
        ['weight-heading', look.fontHeadingWeight],
        ['weight-mono', look.fontMonoWeight],
    ]         ) {
        if (weight !== null) {
            root[key] = String(weight);
        }
    }

    if (look.headingSpacing !== null) {
        root['tracking-heading'] = formatLetterSpacing(look.headingSpacing);
    }

    return { root, light, dark };
}

function withLegibleAccentFg(tokens          , backgroundKey        , scheme                  , data           )           {
    const background = own(tokens, backgroundKey);

    if (own(tokens, 'accent-fg') !== undefined || background === undefined) {
        return tokens;
    }

    const stock = tokenData('accent-fg', data);
    const [preferred, other] = scheme === 'light' ? [stock.light, stock.dark] : [stock.dark, stock.light];
    const contrast = contrastRatio(background, preferred);

    return contrast >= data.limits.accentFgContrastMin || contrast >= contrastRatio(background, other)
        ? tokens
        : { ...tokens, 'accent-fg': other };
}

function renderBlock(selector        , tokens          , data           )         {
    for (const key of Object.keys(tokens)) {
        checkValue(key, tokens[key], data);
    }

    const declarations = data.tokens
        .filter(({ key }) => own(tokens, key) !== undefined)
        .map(({ key, cssVar }) => `${cssVar}:${tokens[key]}`);

    return declarations.length === 0 ? '' : `${selector}{${declarations.join(';')}}`;
}

function resolveValues(scheme                  , tokens          , data           )           {
    const values           = {};

    for (const token of data.tokens) {
        values[token.key] = token[scheme];
    }

    for (const [key, value] of Object.entries(tokens)) {
        values[key] = checkValue(key, value, data);
    }

    return values;
}

function checkValue(key        , value        , data           )         {
    const { type } = tokenData(key, data);
    const pattern = type === 'color' ? 'color-alpha' : type;

    if (!matches(pattern, value, data) || (type === 'font-family' && value.length > data.limits.fontStackLength)) {
        throw new Error(`Invalid value for the theme token "${key}": "${value}"`);
    }

    return value;
}

function tokenData(key        , data           )                 {
    const token = data.tokens.find((candidate) => candidate.key === key);

    if (token === undefined) {
        throw new Error(`Unknown theme token "${key}"`);
    }

    return token;
}

function readDocument(document         , data           )              {
    if (data.version !== DATA_VERSION) {
        throw new Error(`theme-data.json is version ${data.version}, expected ${DATA_VERSION}`);
    }

    if (document === null || document === undefined) {
        return null;
    }

    if (typeof document !== 'object' || Array.isArray(document)) {
        throw new Error('The theme document must be an object');
    }

    const fields = document                           ;

    for (const field of Object.keys(fields)) {
        if (!data.fields.brand.includes(field) && !data.fields.look.includes(field)) {
            throw new Error(`Unknown theme field "${field}"`);
        }
    }

    checkBrand(fields, data);

    const mode = stringField(fields, 'mode');

    if (mode === null) {
        const orphan = data.fields.look.find((field) => !isUnset(fields[field]));

        if (orphan !== undefined) {
            throw new Error(`Theme field "mode" must be preset, custom or expert when "${orphan}" is set`);
        }

        return null;
    }

    if (mode !== 'preset' && mode !== 'custom' && mode !== 'expert') {
        throw fieldError('mode', 'must be preset, custom or expert');
    }

    const look       = {
        mode,
        presetId: stringField(fields, 'presetId'),
        accent: colorField(fields, 'accent', data),
        background: colorField(fields, 'background', data),
        card: colorField(fields, 'card', data),
        corners: cornerFields(fields, data),
        fontText: fontField(fields, 'fontText', data),
        fontHeading: fontField(fields, 'fontHeading', data),
        fontMono: fontField(fields, 'fontMono', data),
        fontTextWeight: weightField(fields, 'fontTextWeight', data),
        fontHeadingWeight: weightField(fields, 'fontHeadingWeight', data),
        fontMonoWeight: weightField(fields, 'fontMonoWeight', data),
        headingSpacing: spacingField(fields, 'fontHeadingLetterSpacing', data),
        expertLight: tokenMapField(fields, 'expertTokensLight', data),
        expertDark: tokenMapField(fields, 'expertTokensDark', data),
    };

    if (look.card !== null && luminance(look.card) < data.limits.cardLuminanceMin) {
        throw fieldError('card', 'is too dark for the text on the cards to stay readable');
    }

    checkMode(look, fields);

    if (mode === 'preset' && own(data.presets, look.presetId ?? '') === undefined) {
        throw fieldError('presetId', `names an unknown preset: "${look.presetId ?? ''}"`);
    }

    return look;
}

function checkMode(look      , fields                         )       {
    const colors = ['accent', 'background', 'card'];
    const expert = ['expertTokensLight', 'expertTokensDark'];
    const refused = {
        preset: [
            ...colors, ...expert, 'radius', ...Object.keys(look.corners), 'fontMono',
            'fontTextWeight', 'fontHeadingWeight', 'fontMonoWeight', 'fontHeadingLetterSpacing',
        ],
        custom: ['presetId', ...expert],
        expert: ['presetId', ...colors],
    }[look.mode];

    for (const field of refused) {
        if (!isUnset(fields[field])) {
            throw fieldError(field, `cannot be set in ${look.mode} mode`);
        }
    }

    if (look.mode === 'custom' && look.accent === null) {
        throw fieldError('accent', 'is needed in custom mode');
    }
}

function checkBrand(fields                         , data           )       {
    for (const field of data.fields.brand) {
        const value = stringField(fields, field);

        if (value === null) {
            continue;
        }

        if (field === 'name') {
            if ([...value.trim()].length > data.limits.nameLength) {
                throw fieldError(field, `is longer than ${data.limits.nameLength} characters`);
            }

            continue;
        }

        const type = data.imageTypes.find((candidate) => value.startsWith(`data:${candidate};base64,`));

        if (type === undefined) {
            throw fieldError(field, `must be a base64 data URI of ${data.imageTypes.join(', ')}`);
        }

        const base64 = value.slice(`data:${type};base64,`.length);

        if (base64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) {
            throw fieldError(field, 'is not valid base64');
        }

        if ((base64.length / 4) * 3 - (base64.length - base64.replace(/=+$/, '').length) > data.limits.imageBytes) {
            throw fieldError(field, `is larger than ${data.limits.imageBytes} bytes`);
        }
    }
}

function stringField(fields                         , field        )                {
    const value = own(fields, field) ?? null;

    if (value !== null && typeof value !== 'string') {
        throw fieldError(field, 'must be a string');
    }

    return value;
}

function numberField(fields                         , field        )                {
    const value = own(fields, field) ?? null;

    if (value !== null && typeof value !== 'number') {
        throw fieldError(field, 'must be a number');
    }

    return value;
}

function colorField(fields                         , field        , data           )                {
    const color = stringField(fields, field)?.toLowerCase() ?? null;

    if (color !== null && !matches('color', color, data)) {
        throw fieldError(field, `must be #rrggbb, not "${color}"`);
    }

    return color;
}

function fontField(fields                         , field        , data           )                {
    const id = stringField(fields, field);

    if (id !== null && !matches('font-id', id, data)) {
        throw fieldError(field, `is not a font id: "${id}"`);
    }

    return id;
}

function weightField(fields                         , field        , data           )                {
    const weight = numberField(fields, field);
    const { fontWeightMin: min, fontWeightMax: max } = data.limits;

    if (weight !== null && (!Number.isInteger(weight) || weight < min || weight > max)) {
        throw fieldError(field, `must be a whole number from ${min} to ${max}`);
    }

    return weight;
}

function spacingField(fields                         , field        , data           )                {
    const em = numberField(fields, field);
    const { letterSpacingMin: min, letterSpacingMax: max } = data.limits;

    if (em === null) {
        return null;
    }

    if (!(em >= min && em <= max)) {
        throw fieldError(field, `must be a number from ${min} to ${max}`);
    }

    return roundToThousandths(em);
}

function cornerFields(fields                         , data           )                         {
    const step = stringField(fields, 'radius');
    const lengths = step === null ? {} : own(data.radiusSteps, step);
    const corners                         = {};

    if (lengths === undefined) {
        throw fieldError('radius', `must be one of ${Object.keys(data.radiusSteps).join(', ')}`);
    }

    for (const field of Object.keys(data.corners)) {
        const length = stringField(fields, field) ?? own(lengths, field);

        if (length === undefined) {
            continue;
        }

        if (!matches('corner', length, data)) {
            throw fieldError(field, `is not a corner: "${length}"`);
        }

        corners[field] = length;
    }

    return corners;
}

function tokenMapField(fields                         , field        , data           )           {
    const map = own(fields, field) ?? {};
    const tokens           = {};

    if (typeof map !== 'object' || (Array.isArray(map) && map.length > 0)) {
        throw fieldError(field, 'must be a map of token names to values');
    }

    for (const [key, value] of Object.entries(map)) {
        const token = data.tokens.find((candidate) => candidate.key === key);

        if (token === undefined || !token.expert) {
            throw fieldError(field, `has the unknown token "${key}"`);
        }

        const normal = typeof value === 'string' && token.type.startsWith('color') ? value.toLowerCase() : value;

        if (typeof normal !== 'string' || !matches(token.type, normal, data)) {
            throw fieldError(field, `has an invalid value for "${key}": "${String(value)}"`);
        }

        tokens[key] = normal;
    }

    return tokens;
}

function fieldError(field        , problem        )        {
    return new Error(`Theme field "${field}" ${problem}`);
}

function isUnset(value         )          {
    return value === null || value === undefined
        || (typeof value === 'object' && Object.keys(value).length === 0);
}

function roundToThousandths(em        )         {
    const size = Math.abs(em);
    const whole = Math.floor(size * 1000);
    const rounded = size >= (whole + 0.5) / 1000 ? whole + 1 : whole;

    return em < 0 ? -rounded : rounded;
}

function formatLetterSpacing(thousandths        )         {
    const digits = String(Math.abs(thousandths)).padStart(3, '0').replace(/0+$/, '');

    return digits === '' ? '0' : `${thousandths < 0 ? '-' : ''}0.${digits}em`;
}

function luminance(hex        )         {
    const [r, g, b] = [1, 3, 5].map((offset) => {
        const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;

        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a        , b        )         {
    const [darker, lighter] = [luminance(a), luminance(b)].sort((x, y) => x - y);

    return (lighter + 0.05) / (darker + 0.05);
}

function matches(pattern        , value        , data           )          {
    const source = own(data.patterns, pattern);

    if (source === undefined) {
        throw new Error(`theme-data.json has no pattern "${pattern}"`);
    }

    return new RegExp(source).test(value);
}

function own   (map                   , key        )                {
    return Object.hasOwn(map, key) ? map[key] : undefined;
}
