/**
 * Génère des images Open Graph 1200×630 pour chaque panneau du catalogue.
 *
 * Prérequis : ImageMagick (`magick`), images dans data/images/{cid}.png
 *
 * Usage (depuis la racine du monorepo) :
 *   node web/scripts/generate-og-images.mjs
 *   node web/scripts/generate-og-images.mjs --concurrency 4
 *   node web/scripts/generate-og-images.mjs --limit 20
 *   node web/scripts/generate-og-images.mjs --cid 12451
 *
 * Sortie : data/og/{cid}.png (à téléverser vers R2 sous la clé og/{cid})
 */
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const CATALOG = path.join(ROOT, "data/panneaux.json");
const IMAGES = path.join(ROOT, "data/images");
const OUT_DIR = path.join(ROOT, "data/og");

const args = process.argv.slice(2);
function argVal(name) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
}
const limit = argVal("--limit") ? Number(argVal("--limit")) : Infinity;
const onlyCid = argVal("--cid") ? Number(argVal("--cid")) : null;
const force = args.includes("--force");
const concurrency = Math.max(
  1,
  Number(argVal("--concurrency") || Math.min(8, os.availableParallelism())),
);

const FONT_BOLD = [
  "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
  "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
  "/usr/share/fonts/TTF/DejaVuSans-Bold.ttf",
].find((f) => fs.existsSync(f));

const FONT_REG = [
  "/System/Library/Fonts/Supplemental/Arial.ttf",
  "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
  "/usr/share/fonts/TTF/DejaVuSans.ttf",
].find((f) => fs.existsSync(f));

const FONT_MONO = [
  "/System/Library/Fonts/Menlo.ttc",
  "/System/Library/Fonts/Supplemental/Courier New Bold.ttf",
  "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
  FONT_BOLD,
].find((f) => f && fs.existsSync(f));

if (!FONT_BOLD || !FONT_REG) {
  console.error("Polices Arial/DejaVu introuvables. Installez des polices TTF.");
  process.exit(1);
}

const FAMILY_ACCENT = {
  DANGR: "#f2c100",
  INDCT: "#006847",
  PANCX: "#004b8d",
  PRESC: "#c8102e",
  TRAVX: "#e85d04",
};

function accentFor(panneau) {
  const top = panneau.category?.che?.split("-")[0];
  return FAMILY_ACCENT[top] ?? "#004b8d";
}

function findSourceImage(cid) {
  for (const ext of ["png", "jpg", "jpeg", "webp", "gif"]) {
    const p = path.join(IMAGES, `${cid}.${ext}`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function escapeAnnotate(text) {
  return String(text || "")
    .replace(/\\/g, "\\\\")
    .replace(/%/g, "%%");
}

function safeAnnotate(text, max = 42) {
  let t = String(text || "").replace(/\s+/g, " ").trim();
  if (t.length > max) t = t.slice(0, max - 1) + "…";
  return escapeAnnotate(t);
}

function wrapLines(text, maxLen = 36, maxLines = 3) {
  const full = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  const words = full.split(" ").filter(Boolean);
  const lines = [];
  let cur = "";
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > maxLen && cur) {
      lines.push(cur);
      cur = w;
      if (lines.length >= maxLines) {
        const last = lines.length - 1;
        let t = lines[last].trimEnd();
        if (t.length > maxLen - 1) t = t.slice(0, maxLen - 1).trimEnd();
        lines[last] = `${t}…`;
        cur = "";
        break;
      }
    } else {
      cur = next;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  if (lines.length === 0 && full) {
    lines.push(full.length > maxLen ? `${full.slice(0, maxLen - 1)}…` : full);
  }
  return lines.map((l) => escapeAnnotate(l));
}

async function generateOne(p) {
  const src = findSourceImage(p.cid);
  if (!src) return { ok: false, reason: "no source image" };

  const dest = path.join(OUT_DIR, `${p.cid}.png`);
  if (!force && fs.existsSync(dest)) {
    return { ok: true, skipped: true };
  }

  const accent = accentFor(p);
  const titleLines = wrapLines(p.nameFr, 22, 4);
  const codeText = safeAnnotate(p.code, 32);
  const catText = safeAnnotate((p.category?.pathFr ?? []).join(" / "), 44);
  const textX = 620;

  const magickArgs = [
    "-size",
    "1200x630",
    "xc:#f4f2ec",
    // Bandeau supérieur bleu Québec + filet de famille à gauche
    "-fill",
    "#004b8d",
    "-draw",
    "rectangle 0,0 1200,14",
    "-fill",
    accent,
    "-draw",
    "rectangle 0,14 16,630",
    // Cadre de présentation du panneau à gauche
    "-fill",
    "#eae6dc",
    "-stroke",
    "#d5cfc2",
    "-strokewidth",
    "2",
    "-draw",
    "rectangle 56,56 576,576",
    "-stroke",
    "none",
    "(",
    src,
    "-resize",
    "340x340",
    "-background",
    "none",
    "-gravity",
    "center",
    "-extent",
    "520x520",
    ")",
    "-gravity",
    "northwest",
    "-geometry",
    "+56+56",
    "-composite",
    // Surtitre
    "-fill",
    "#004b8d",
    "-font",
    FONT_MONO,
    "-pointsize",
    "22",
    "-gravity",
    "northwest",
    "-annotate",
    `+${textX}+78`,
    "PANNEAUX QC",
    // Code du panneau
    "-fill",
    "#004b8d",
    "-font",
    FONT_MONO,
    "-pointsize",
    "34",
    "-annotate",
    `+${textX}+124`,
    codeText,
  ];

  // Nom du panneau
  let y = 186;
  const titleLineH = 52;
  for (const line of titleLines) {
    magickArgs.push(
      "-fill",
      "#14171a",
      "-font",
      FONT_BOLD,
      "-pointsize",
      "42",
      "-annotate",
      `+${textX}+${y}`,
      line,
    );
    y += titleLineH;
  }

  if (catText) {
    magickArgs.push(
      "-fill",
      "#545b63",
      "-font",
      FONT_REG,
      "-pointsize",
      "24",
      "-annotate",
      `+${textX}+${Math.min(y + 16, 480)}`,
      catText,
    );
  }

  // Pied de carte
  magickArgs.push(
    "-fill",
    "#d5cfc2",
    "-draw",
    `rectangle ${textX},528 1144,530`,
    "-fill",
    "#545b63",
    "-font",
    FONT_REG,
    "-pointsize",
    "20",
    "-annotate",
    `+${textX}+548`,
    "Signalisation routière du Québec · panneaux.quebec",
    dest,
  );

  try {
    await execFileAsync("magick", magickArgs);
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err.stderr?.toString?.() || err.message || String(err) };
  }
}

const catalog = JSON.parse(fs.readFileSync(CATALOG, "utf8"));
let list = catalog.panneaux ?? [];
if (onlyCid != null) list = list.filter((p) => p.cid === onlyCid);
list = list.slice(0, Number.isFinite(limit) ? limit : list.length);

fs.mkdirSync(OUT_DIR, { recursive: true });

let ok = 0;
let skip = 0;
let fail = 0;
let done = 0;
let next = 0;

console.log(`OG : ${list.length} panneaux -> ${OUT_DIR} (concurrency ${concurrency})`);

async function worker() {
  while (next < list.length) {
    const p = list[next++];
    const r = await generateOne(p);
    if (r.ok && r.skipped) skip++;
    else if (r.ok) ok++;
    else {
      fail++;
      if (fail <= 10) console.warn(`  fail ${p.cid}: ${r.reason}`);
    }
    done++;
    if (done % 100 === 0 || done === list.length) {
      console.log(`  ${done}/${list.length} (ok ${ok}, skip ${skip}, fail ${fail})`);
    }
  }
}

await Promise.all(
  Array.from({ length: Math.min(concurrency, list.length) }, () => worker()),
);

console.log(`Terminé : générés ${ok}, déjà présents ${skip}, échecs ${fail}`);
console.log("Upload R2 :");
console.log("  node web/scripts/upload-og-r2.mjs");
