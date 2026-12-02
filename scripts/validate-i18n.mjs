#!/usr/bin/env node
/**
 * CI & Build Translation Validator for ConvertAllNow
 * Validates:
 *  - Dynamic locale discovery from src/i18n/routing.ts
 *  - Duplicate key detection in raw JSON source
 *  - 100% structural key & array parity across all supported locales
 *  - Non-empty mandatory strings
 *  - ICU syntax balance, placeholder/tag parity, and Arabic plural forms
 *  - Static code-to-catalog coverage (fails if referenced keys are missing)
 *  - Unintended identical-to-English strings outside an explicit technical allowlist
 *  - Required Arabic localization acceptance strings
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const MESSAGES_DIR = path.join(ROOT, 'messages');

// Dynamically read supported locales and defaultLocale from src/i18n/routing.ts
function getRoutingLocales() {
  const routingSrc = fs.readFileSync(path.join(ROOT, 'src/i18n/routing.ts'), 'utf8');
  const localesMatch = routingSrc.match(/export const locales\s*=\s*\[([^\]]+)\]/);
  const defaultMatch = routingSrc.match(/export const defaultLocale[^=]*=\s*['"]([a-z-]+)['"]/);
  if (!localesMatch || !defaultMatch) {
    throw new Error('Could not parse locales or defaultLocale from src/i18n/routing.ts');
  }
  const locales = [...localesMatch[1].matchAll(/['"]([a-z-]+)['"]/g)].map((m) => m[1]);
  return { locales, defaultLocale: defaultMatch[1] };
}

// Technical terms, formats, brand names & identifiers intentionally kept untranslated
const TECH_ALLOWLIST_TOKENS = new Set([
  'convertallnow', 'y2code', 'support@y2code.com', 'g-d77qjc0t0j', 'ca-pub-1504999187644497',
  'pdf', 'docx', 'doc', 'html', 'html5', 'css', 'jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'ico', 'tga', 'raw', 'svg',
  'zip', 'rar', '7z', '7-zip', '7z-wasm', 'tar', 'tar.gz', 'tar.bz2', 'tar.xz', 'tgz', 'tbz2', 'txz', 'gz', 'gzip', 'bz2', 'bzip2', 'xz', 'iso', 'lzma', 'lzma2', 'deflate',
  'mp3', 'mp4', 'webm', 'mov', 'avi', 'mkv', 'wav', 'aac', 'ogg', 'm4a', 'aiff', 'flac',
  'json', 'xml', 'yaml', 'yml', 'csv', 'md', 'markdown', 'txt', 'ocr', 'utf-8', 'ascii', 'vbr',
  'aes', 'aes-256', 'aes-128', 'rc4', 'ffmpeg', 'webassembly', 'wasm', 'javascript', 'js', 'jszip', 'onnx', 'dompurify', 'mammoth',
  'libarchive', 'pdf-lib', 'pdf.js', 'pdfjs-dist', 'webgl', 'canvas', 'html5 canvas', 'sharedarraybuffer', 'web worker', 'worker',
  'dom', 'url', 'blob', 'api', 'ram', 'cpu', 'gpu', 'rgb', 'px', 'mib', 'mb', 'kb', 'gb', 'tb', 'bytes',
  'fps', 'crf', 'https', 'tls', 'http', 'ddos', 'gdpr', 'ccpa', 'cpra', 'dmca', 'xss',
  'google', 'adsense', 'google adsense', 'google analytics', 'my ad center', 'cookie', 'cookies',
  'ios', 'ipados', 'android', 'macos', 'mac', 'windows', 'linux', 'chrome', 'safari', 'firefox', 'edge', 'chromebook', 'chromebooks',
  'whatsapp', 'discord', 'twitter', 'x', 'facebook', 'linkedin', 'reddit', 'telegram', 'youtube', 'github', 'jira', 'slack', 'wordpress', 'ghost', 'cms',
  'a4', 'letter', 'legal', 'us letter', 'ctrl', 'cmd', 'enter', 'max', 'min', 'ai', 'ml', 'ui', 'ux', 'seo', 'rtl', 'ltr',
  'pt1m', 'ok', 'pro', 'studio', 'web', 'online', 'app', 'id', 'status', 'format',
  'twitter/x', 'x / twitter', 'mm', 'kbps', 'ctrl+enter', 'cmd+enter',
  'data', 'docker', 'kubernetes', 'winrar', 'word', 'excel', 'microsoft', 'adobe', 'libreoffice', 'pandoc', 'next.js', 'react',
  'light', 'balanced', 'strong', 'reset', 'png/jpg/webp', 'mp4/mov/webm/avi/mkv',
]);

// Certain key paths naturally hold technical identifiers, formats, or routes
const PATH_EXEMPT_PREFIXES = [
  /^href$/,
  /\.href$/,
  /\.supportedFormats(\[\d+\])?$/,
  /^Layout\.siteKeywords$/,
  /^ToolsCatalog\.\w+\.keywords$/,
  /^DataFormatter\.errors\.invalidXmlPrefix$/, // if example prefix contains technical sample
  /^About\.titleHighlight$/, // brand name ConvertAllNow
  /^Navigation\./, // allow brand/unit short codes handled below
  /^Common\.units\./,
  /^ToolPages\.\w+\.keywords(\[\d+\])?$/,
  /^ToolPages\.\w+\.supportedFormats(\[\d+\])?$/,
  /^ToolPages\.\w+\.relatedLinks\[\d+\]\.href$/,
  /^ImageToPdf\.pageA4$/,
  /^DataFormatter\.inputPlaceholder$/,
  /^ArchiveConverter\.specs\.engine$/,
  /^Form\./,
  /^Steps\./,
];

const VALUE_ALLOW_EQUAL_SET = new Set([
  'ConvertAllNow',
  'Y2Code',
  'Y2Code (ConvertAllNow)',
  'JSON', 'XML', 'YAML', 'CSV', 'PDF', 'ZIP', '7Z', 'RAR', 'TAR', 'GZ', 'BZ2', 'XZ', 'ISO',
  'JPG', 'PNG', 'WebP', 'GIF', 'SVG', 'BMP', 'TIFF', 'MP3', 'MP4', 'WebM', 'MOV', 'AVI', 'MKV',
  'WAV', 'AAC', 'OGG', 'M4A', 'FFmpeg', 'WebAssembly', 'Libarchive WebAssembly',
  'AES-256', 'Ctrl+Enter', 'Cmd+Enter', '⌘+Enter', 'PDF → DOCX', 'PDF → HTML', 'Word → PDF', 'Word → HTML',
  'PNG, JPG, WEBP', 'A4 (210 × 297mm)', 'Facebook', 'WhatsApp', 'Telegram', 'LinkedIn', 'Reddit', 'X / Twitter',
  'Unix/Linux', 'pdf-lib / PDF.js / Mammoth / jsPDF', 'JPEG', 'FFmpeg.wasm',
]);

// Valid single-word or exact-format cognates shared between English and specific target locales
const LOCALE_VALID_COGNATES = {
  es: new Set(['Popular', 'Universal', 'Visual']),
  fr: new Set(['Images', 'Orientation', 'Portrait', 'Page {page}', 'Indentation', 'Compact', 'Popular']),
  de: new Set(['Universal', 'Visual']),
  pt: new Set(['Popular', 'Visual', 'Universal']),
  id: new Set(['Visual']),
};

function isTechnicalOnly(str) {
  const trimmed = str.trim();
  if (!trimmed) return true;
  if (VALUE_ALLOW_EQUAL_SET.has(trimmed)) return true;
  // URLs, paths, emails, numbers, punctuation
  if (/^(https?:\/\/|\/[a-z0-9-/]*|[\d.,:%×x+\-–—~/()[\]•⚡★●\s]+)$/i.test(trimmed)) return true;
  // Strip ICU placeholders like {count} or {format} before word analysis
  const stripped = trimmed
    .replace(/\{[^}]+\}/g, ' ')
    .replace(/<\/?[a-zA-Z0-9_-]+>/g, ' ')
    .trim();
  if (!stripped) return true;
  const words = stripped.split(/[\s/,;|•·–—()]+/).filter(Boolean);
  if (words.length === 0) return true;
  return words.every((w) => {
    const clean = w.replace(/^[^a-zA-Z0-9@.+-]+|[^a-zA-Z0-9@.+-]+$/g, '').toLowerCase();
    if (!clean) return true;
    if (/^\d+([.,]\d+)?$/.test(clean)) return true;
    return TECH_ALLOWLIST_TOKENS.has(clean);
  });
}

// Detect duplicate object keys in JSON source text
function findDuplicateJsonKeys(sourceText, fileLabel) {
  const duplicates = [];
  // Lightweight JSON structural walker over tokens
  let i = 0;
  const len = sourceText.length;

  function skipWs() {
    while (i < len && /\s/.test(sourceText[i])) i++;
  }
  function readString() {
    i++; // skip "
    let out = '';
    while (i < len) {
      const ch = sourceText[i++];
      if (ch === '\\') {
        const esc = sourceText[i++];
        out += '\\' + esc;
      } else if (ch === '"') {
        return out;
      } else {
        out += ch;
      }
    }
    throw new Error(`Unterminated string in ${fileLabel}`);
  }
  function parseValue(pathStack) {
    skipWs();
    const ch = sourceText[i];
    if (ch === '{') {
      i++;
      skipWs();
      const seen = new Set();
      if (sourceText[i] === '}') {
        i++;
        return;
      }
      while (i < len) {
        skipWs();
        const key = readString();
        if (seen.has(key)) {
          duplicates.push([...pathStack, key].join('.'));
        }
        seen.add(key);
        skipWs();
        if (sourceText[i] === ':') i++;
        parseValue([...pathStack, key]);
        skipWs();
        if (sourceText[i] === ',') {
          i++;
          continue;
        }
        if (sourceText[i] === '}') {
          i++;
          return;
        }
      }
    } else if (ch === '[') {
      i++;
      skipWs();
      if (sourceText[i] === ']') {
        i++;
        return;
      }
      let idx = 0;
      while (i < len) {
        parseValue([...pathStack, `[${idx++}]`]);
        skipWs();
        if (sourceText[i] === ',') {
          i++;
          continue;
        }
        if (sourceText[i] === ']') {
          i++;
          return;
        }
      }
    } else if (ch === '"') {
      readString();
    } else {
      while (i < len && !/[\s,}\]]/.test(sourceText[i])) i++;
    }
  }

  parseValue([]);
  return duplicates;
}

// Flatten all string leaves for validation
function flattenLeaves(obj, prefix = '', out = new Map()) {
  if (typeof obj === 'string') {
    out.set(prefix, obj);
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      flattenLeaves(item, `${prefix}[${idx}]`, out);
    });
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${k}` : k;
      flattenLeaves(v, next, out);
    }
  }
  return out;
}

// Extract ICU placeholders and rich XML-style tags + check balanced braces
function parseIcuSignature(text) {
  let depth = 0;
  const vars = new Set();
  const topArgs = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === "'" && i + 1 < text.length && /['{}]/.test(text[i + 1])) {
      i += 2;
      continue;
    }
    if (ch === '{') {
      const before = text.slice(Math.max(0, i - 16), i);
      const isPluralBranchOpen = depth > 0 && /(?:^|[\s,}])(?:zero|one|two|few|many|other|=\d+)\s*$/.test(before);
      if (!isPluralBranchOpen) {
        const start = i + 1;
        let scan = start;
        while (scan < text.length && !/[,}]/.test(text[scan])) scan++;
        const varName = text.slice(start, scan).trim();
        if (!varName || /[^a-zA-Z0-9_]/.test(varName)) {
          return { valid: false, error: `Invalid ICU placeholder syntax near "${text.slice(i, i + 20)}"` };
        }
        vars.add(varName);
        if (depth === 0 && text[scan] === ',') {
          const rest = text.slice(scan + 1).trim();
          const typeMatch = rest.match(/^(plural|select|selectordinal)\s*,/);
          if (typeMatch) {
            topArgs.push({ name: varName, type: typeMatch[1] });
          }
        }
      }
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth < 0) {
        return { valid: false, error: 'Unmatched closing brace "}"' };
      }
    }
    i++;
  }
  if (depth !== 0) {
    return { valid: false, error: 'Unclosed ICU brace "{"' };
  }

  // Extract rich tags like <highlight>...</highlight> or paired HTML/JSX tags (ignore standalone literal prose snippets like <h1> or <svg>)
  const KNOWN_RICH_TAGS = new Set(['highlight', 'strong', 'em', 'b', 'link', 'email', 'privacy', 'filePrivacy', 'terms', 'contact', 'br']);
  const openTags = [...text.matchAll(/<([a-zA-Z][a-zA-Z0-9_-]*)>/g)].map((m) => m[1]);
  const closeTags = [...text.matchAll(/<\/([a-zA-Z][a-zA-Z0-9_-]*)>/g)].map((m) => m[1]);
  const relevantTags = new Set([...closeTags, ...openTags.filter((t) => KNOWN_RICH_TAGS.has(t))]);
  const tagCounts = new Map();
  for (const t of openTags) {
    if (relevantTags.has(t)) tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
  }
  for (const t of closeTags) {
    if (relevantTags.has(t)) tagCounts.set(t, (tagCounts.get(t) || 0) - 1);
  }
  for (const [t, c] of tagCounts.entries()) {
    if (c !== 0) {
      return { valid: false, error: `Unbalanced rich text tag <${t}>` };
    }
  }

  return {
    valid: true,
    vars: [...vars].sort(),
    tags: [...relevantTags].sort(),
    topArgs,
  };
}

// Verify Arabic plural forms inside any ICU plural block
function hasArabicPluralForms(text) {
  const requiredForms = ['one', 'two', 'few', 'many', 'other'];
  return requiredForms.every((f) => new RegExp(`\\b${f}\\s*\\{`).test(text));
}

// Verify referenced static keys in src/
function collectReferencedKeys() {
  const srcRoot = path.join(ROOT, 'src');
  const refs = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
        const content = fs.readFileSync(full, 'utf8');
        const bindings = [];
        const bindRe = /(?:const|let)\s+([a-zA-Z0-9_$]+)\s*=\s*(?:await\s+)?(?:useTranslations|getTranslations)\(\s*(?:['"]([^'"]+)['"]|\{[^}]*namespace:\s*['"]([^'"]+)['"][^}]*\})/g;
        for (const m of content.matchAll(bindRe)) {
          const ns = m[2] || m[3];
          if (ns) bindings.push({ varName: m[1], ns });
        }
        const arrayMatch = content.match(/const\s+\[([^\]]+)\]\s*=\s*await\s+Promise\.all\(\s*\[([\s\S]*?)\]\s*\)/g);
        if (arrayMatch) {
          for (const block of arrayMatch) {
            const lhsMatch = block.match(/const\s+\[([^\]]+)\]/);
            const rhsMatch = block.match(/await\s+Promise\.all\(\s*\[([\s\S]*?)\]\s*\)/);
            if (lhsMatch && rhsMatch) {
              const vars = lhsMatch[1].split(',').map((s) => s.trim());
              const lines = rhsMatch[1].split('\n').map((s) => s.trim()).filter(Boolean);
              lines.forEach((line, idx) => {
                const gm = line.match(/getTranslations\(\s*\{[^}]*namespace:\s*['"]([^'"]+)['"][^}]*\}\s*\)/);
                if (gm && vars[idx]) bindings.push({ varName: vars[idx], ns: gm[1] });
              });
            }
          }
        }
        for (const { varName, ns } of bindings) {
          const keyRe = new RegExp(`\\b${varName}(?:\\.(?:rich|raw))?\\(\\s*(['"])([^'"$\\{]+)\\1`, 'g');
          for (const km of content.matchAll(keyRe)) {
            refs.push({ file: path.relative(ROOT, full), keyPath: `${ns}.${km[2]}` });
          }
        }
      }
    }
  }
  walk(srcRoot);
  return refs;
}

function main() {
  const { locales, defaultLocale } = getRoutingLocales();
  const errors = [];
  const warnings = [];
  const catalogs = new Map();
  const flattened = new Map();

  for (const locale of locales) {
    const filePath = path.join(MESSAGES_DIR, `${locale}.json`);
    if (!fs.existsSync(filePath)) {
      errors.push(`Missing message catalog for configured locale "${locale}": ${filePath}`);
      continue;
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const dupes = findDuplicateJsonKeys(raw, `${locale}.json`);
    if (dupes.length > 0) {
      errors.push(`[${locale}] Duplicate JSON keys detected: ${dupes.slice(0, 10).join(', ')}`);
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      errors.push(`[${locale}] Invalid JSON: ${err.message}`);
      continue;
    }
    catalogs.set(locale, parsed);
    flattened.set(locale, flattenLeaves(parsed));
  }

  const baseLeaves = flattened.get(defaultLocale);
  if (!baseLeaves) {
    console.error(`FATAL: Default locale catalog "${defaultLocale}" failed to load.`);
    process.exit(1);
  }

  // Verify base locale values and ICU validity
  for (const [keyPath, val] of baseLeaves.entries()) {
    if (!val || !val.trim()) {
      errors.push(`[${defaultLocale}] Empty mandatory translation at "${keyPath}"`);
    }
    const sig = parseIcuSignature(val);
    if (!sig.valid) {
      errors.push(`[${defaultLocale}] ICU syntax error at "${keyPath}": ${sig.error}`);
    }
  }

  // Verify static code references exist in default locale (unless object/array returned via t.raw)
  const enObj = catalogs.get(defaultLocale);
  function hasAnyPath(obj, dotPath) {
    const tokens = dotPath.replace(/\[(\d+)\]/g, '.$1').split('.');
    let cur = obj;
    for (const p of tokens) {
      if (cur && typeof cur === 'object' && p in cur) cur = cur[p];
      else return false;
    }
    return cur !== undefined;
  }
  for (const ref of collectReferencedKeys()) {
    if (!hasAnyPath(enObj, ref.keyPath)) {
      errors.push(`Code reference "${ref.keyPath}" in ${ref.file} is missing from messages/${defaultLocale}.json`);
    }
  }

  // Verify dynamic catalog completeness (ToolsCatalog, ToolPages, ArchiveGuidance, CategoryHubs)
  const appRootDir = path.join(ROOT, 'src/app/[locale]/(root)');
  const archiveSlugs = fs
    .readdirSync(appRootDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .filter((d) => {
      const p = path.join(appRootDir, d.name, 'page.tsx');
      return fs.existsSync(p) && fs.readFileSync(p, 'utf8').includes('LocalizedArchivePage');
    })
    .map((d) => d.name);
  const expectedToolPages = [
    'mergePdf', 'splitPdf', 'pdfToJpg', 'imageToPdf', 'protectPdf', 'unlockPdf',
    'pdfToDocx', 'pdfToHtml', 'wordToPdf', 'wordToHtml', 'mdConverter',
    'resizeImage', 'imageCompressor', 'imageEditor', 'bgRemover', 'photo',
    'videoCompressor', 'videoTrimmer', 'videoToGif', 'audio', 'audioTrimmer',
    'dataFormatter', 'zipTo7z',
  ];
  const expectedArchiveGroups = ['create', 'unzip', 'view', 'edit', 'merge', 'split', 'protect', 'unlock', 'toZip', 'fromZip'];
  const expectedCategoryHubs = ['shared', 'pdf', 'image', 'video', 'archive'];

  for (const tp of expectedToolPages) {
    if (!hasAnyPath(enObj, `ToolPages.${tp}.h1`) || !hasAnyPath(enObj, `ToolPages.${tp}.faqs[0].question`)) {
      errors.push(`Incomplete ToolPages.${tp} definition in base catalog`);
    }
  }
  for (const slug of archiveSlugs) {
    if (!hasAnyPath(enObj, `ArchiveGuidance.slugs.${slug}.intro`)) {
      errors.push(`Missing ArchiveGuidance.slugs.${slug} in base catalog`);
    }
  }
  for (const grp of expectedArchiveGroups) {
    if (!hasAnyPath(enObj, `ArchiveGuidance.groups.${grp}.faqA`)) {
      errors.push(`Missing ArchiveGuidance.groups.${grp} in base catalog`);
    }
  }
  for (const hub of expectedCategoryHubs) {
    if (!hasAnyPath(enObj, `CategoryHubs.${hub}`)) {
      errors.push(`Missing CategoryHubs.${hub} in base catalog`);
    }
  }

  // Verify all target locales against base locale
  const esLeaves = flattened.get('es');
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    const leaves = flattened.get(locale);
    if (!leaves) continue;

    for (const [keyPath, baseVal] of baseLeaves.entries()) {
      if (!leaves.has(keyPath)) {
        errors.push(`[${locale}] Missing key "${keyPath}"`);
        continue;
      }
      const targetVal = leaves.get(keyPath);
      if (!targetVal || !targetVal.trim()) {
        errors.push(`[${locale}] Empty value at "${keyPath}"`);
        continue;
      }

      const baseSig = parseIcuSignature(baseVal);
      const targetSig = parseIcuSignature(targetVal);
      if (!targetSig.valid) {
        errors.push(`[${locale}] ICU syntax error at "${keyPath}": ${targetSig.error}`);
      } else if (baseSig.valid) {
        if (JSON.stringify(baseSig.vars) !== JSON.stringify(targetSig.vars)) {
          errors.push(`[${locale}] Placeholder mismatch at "${keyPath}": expected [${baseSig.vars}], got [${targetSig.vars}]`);
        }
        if (JSON.stringify(baseSig.tags) !== JSON.stringify(targetSig.tags)) {
          errors.push(`[${locale}] Rich tag mismatch at "${keyPath}": expected [${baseSig.tags}], got [${targetSig.tags}]`);
        }
      }

      if (locale === 'ar' && targetSig.valid && targetSig.topArgs?.some((a) => a.type === 'plural')) {
        if (!hasArabicPluralForms(targetVal)) {
          errors.push(`[ar] Incomplete Arabic ICU plural categories at "${keyPath}" (must include one, two, few, many, other)`);
        }
      }

      const isExemptPath = PATH_EXEMPT_PREFIXES.some((re) => re.test(keyPath));
      const isCognate = LOCALE_VALID_COGNATES[locale]?.has(targetVal);
      if (!isExemptPath && !isCognate && targetVal === baseVal && !isTechnicalOnly(baseVal)) {
        errors.push(`[${locale}] Untranslated English string identical to ${defaultLocale} at "${keyPath}": ${JSON.stringify(targetVal.slice(0, 80))}`);
      }

      // Catch cross-locale copy leaks (e.g. Spanish accidentally pasted into de/id/ru/tr/ar/zh)
      if (!isExemptPath && esLeaves && !['en', 'es', 'fr', 'pt'].includes(locale)) {
        const esVal = esLeaves.get(keyPath);
        if (esVal && targetVal === esVal && !isTechnicalOnly(esVal) && esVal.length > 10) {
          errors.push(`[${locale}] Cross-locale Spanish leak at "${keyPath}": ${JSON.stringify(targetVal.slice(0, 80))}`);
        }
      }

      // Catch French ALL-CAPS machine-translation artifact ("FREE vers USE", "CONVERT vers PDF")
      if (locale === 'fr' && /\b(?:FREE|CLICK|CONVERT|READY|BACK|UPLOAD|DOWNLOAD|START)\s+vers\b/.test(targetVal)) {
        errors.push(`[fr] Machine-translation "vers" artifact at "${keyPath}": ${JSON.stringify(targetVal.slice(0, 80))}`);
      }

      // Catch untranslated pure ASCII prose in non-Latin locales (ar, ru, zh)
      if (!isExemptPath && ['ar', 'ru', 'zh'].includes(locale) && !isTechnicalOnly(targetVal)) {
        const hasNativeScript =
          locale === 'ar'
            ? /[\u0600-\u06FF]/.test(targetVal)
            : locale === 'ru'
              ? /[\u0400-\u04FF]/.test(targetVal)
              : /[\u4E00-\u9FFF]/.test(targetVal);
        if (!hasNativeScript) {
          errors.push(`[${locale}] Non-Latin locale missing native script at "${keyPath}": ${JSON.stringify(targetVal.slice(0, 80))}`);
        }
      }
    }

    for (const keyPath of leaves.keys()) {
      if (!baseLeaves.has(keyPath)) {
        errors.push(`[${locale}] Extra key not in ${defaultLocale}: "${keyPath}"`);
      }
    }
  }

  // Required Arabic localization strings check
  const arCatalog = catalogs.get('ar');
  if (arCatalog) {
    const arChecks = [
      ['ToolsCatalog.resizeImage.name', 'تغيير حجم الصورة'],
      ['Hero.useTool', 'استخدام الأداة'],
      ['Hero.searchLabel', 'البحث عن الأدوات'],
      ['ToolsCatalog.bgRemover.shortDesc', 'إزالة خلفيات الصور'],
      ['ToolsCatalog.resizeImage.shortDesc', 'تغيير أبعاد الصورة مع الحفاظ على الجودة'],
    ];
    for (const [dotPath, expectedSubstring] of arChecks) {
      const actual = flattened.get('ar')?.get(dotPath) || '';
      if (!actual.includes(expectedSubstring)) {
        errors.push(`[ar] Required Arabic translation check failed for "${dotPath}": expected to include "${expectedSubstring}", got ${JSON.stringify(actual)}`);
      }
    }
    const topTitle = flattened.get('ar')?.get('TopHeader.default.title') || '';
    if (!topTitle.includes('جميع أدوات الوسائط وملفات PDF')) {
      errors.push(`[ar] TopHeader.default.title must contain "جميع أدوات الوسائط وملفات PDF"`);
    }
    const toolsFoundAr = flattened.get('ar')?.get('Hero.toolsFound') || '';
    if (!hasArabicPluralForms(toolsFoundAr) || !toolsFoundAr.includes('=0') || !toolsFoundAr.includes('تم العثور على')) {
      errors.push(`[ar] Hero.toolsFound must support Arabic zero/one/two/few/many/other pluralization with "تم العثور على ..."`);
    }
  }

  if (warnings.length > 0) {
    console.warn(`Warnings (${warnings.length}):`);
    warnings.slice(0, 20).forEach((w) => console.warn('  WARN:', w));
  }

  if (errors.length > 0) {
    console.error(`\ni18n validation FAILED with ${errors.length} error(s):`);
    errors.slice(0, 200).forEach((e) => console.error('  ERR:', e));
    if (errors.length > 200) console.error(`  ... and ${errors.length - 200} more error(s).`);
    process.exit(1);
  }

  console.log(`i18n validation PASSED for ${locales.length} locales (${baseLeaves.size} keys/entries per locale).`);
}

main();
