#!/usr/bin/env node
/**
 * Single Source of Truth exporter for the 1994 Kia Besta 2.2D (Mazda R2) A5 PDF booklet.
 * Transpiles and evaluates all 8 TypeScript modules in web/src/data/ in-memory using
 * the project's existing `typescript` package (zero extra dependencies) and emits
 * clean UTF-8 JSON to stdout or `--out <path>`.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(WEB_ROOT, "src", "data");

const nodeRequire = createRequire(import.meta.url);
const ts = nodeRequire(path.join(WEB_ROOT, "node_modules", "typescript"));

const moduleCache = new Map();

function resolveTsFile(baseDir, specifier) {
  const raw = path.resolve(baseDir, specifier);
  const candidates = [raw, `${raw}.ts`, `${raw}.tsx`, path.join(raw, "index.ts")];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  throw new Error(`Cannot resolve TypeScript module "${specifier}" from "${baseDir}"`);
}

function loadTsModule(absPath) {
  const normalized = path.normalize(absPath);
  if (moduleCache.has(normalized)) {
    return moduleCache.get(normalized).exports;
  }

  const source = fs.readFileSync(normalized, "utf8");
  const transpiled = ts.transpileModule(source, {
    fileName: normalized,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      isolatedModules: true,
    },
  });

  if (transpiled.diagnostics && transpiled.diagnostics.length > 0) {
    const msgs = transpiled.diagnostics.map((d) =>
      ts.flattenDiagnosticMessageText(d.messageText, "\n")
    );
    throw new Error(`TypeScript transpile error in ${normalized}:\n${msgs.join("\n")}`);
  }

  const mod = { exports: {} };
  moduleCache.set(normalized, mod);

  const dir = path.dirname(normalized);
  const localRequire = (spec) => {
    if (spec.startsWith(".")) {
      return loadTsModule(resolveTsFile(dir, spec));
    }
    if (spec.startsWith("@/")) {
      return loadTsModule(resolveTsFile(path.join(WEB_ROOT, "src"), spec.slice(2)));
    }
    return nodeRequire(spec);
  };

  const wrapper = new Function(
    "exports",
    "require",
    "module",
    "__filename",
    "__dirname",
    "process",
    transpiled.outputText
  );
  wrapper(mod.exports, localRequire, mod, normalized, dir, process);
  return mod.exports;
}

const arizalarMod = loadTsModule(path.join(DATA_DIR, "arizalar.ts"));
const bagajMod = loadTsModule(path.join(DATA_DIR, "bagaj-listesi.ts"));
const muadilMod = loadTsModule(path.join(DATA_DIR, "muadil-parcalar.ts"));
const kendinYapMod = loadTsModule(path.join(DATA_DIR, "kendin-yap.ts"));
const notlarMod = loadTsModule(path.join(DATA_DIR, "kullanici-notlari.ts"));
const teshisMod = loadTsModule(path.join(DATA_DIR, "teshis-akisi.ts"));
const teknikMod = loadTsModule(path.join(DATA_DIR, "teknik-veriler.ts"));
const siteMod = loadTsModule(path.join(DATA_DIR, "site.ts"));

const payload = {
  site: {
    siteUrl: siteMod.SITE_URL,
    siteName: siteMod.SITE_NAME,
    siteShortName: siteMod.SITE_SHORT_NAME,
    siteOgName: siteMod.SITE_OG_NAME,
    pdfHref: siteMod.PDF_HREF,
    bookletPages: siteMod.BOOKLET_PAGES,
    bookletPageMap: siteMod.BOOKLET_PAGE_MAP,
    vehicleSpecs: siteMod.VEHICLE_SPECS,
    homepageFaqs: siteMod.HOMEPAGE_FAQS,
  },
  arizalar: arizalarMod.ARIZALAR,
  bagaj: {
    tenCriticalSpares: bagajMod.TEN_CRITICAL_SPARES,
    sparePartGroups: bagajMod.SPARE_PART_GROUPS,
    toolModuleGroups: bagajMod.TOOL_MODULE_GROUPS,
    wrenchMap: bagajMod.WRENCH_MAP,
  },
  muadil: {
    categoryOrder: muadilMod.PART_CATEGORY_ORDER,
    categoryMeta: muadilMod.PART_CATEGORY_META,
    fitmentMeta: muadilMod.FITMENT_META,
    items: muadilMod.MUADIL_PARCALAR,
  },
  kendinYap: {
    categoryOrder: kendinYapMod.DIY_CATEGORY_ORDER,
    categoryMeta: kendinYapMod.DIY_CATEGORY_META,
    difficultyMeta: kendinYapMod.DIY_DIFFICULTY_META,
    lessons: kendinYapMod.DIY_LESSONS,
    ustayaBirakItems: kendinYapMod.USTAYA_BIRAK_ITEMS,
    arizaToDiyLessonId: kendinYapMod.ARIZA_TO_DIY_LESSON_ID,
  },
  notlar: notlarMod.SAHA_NOTLARI,
  teshis: {
    startNode: teshisMod.DIAGNOSTIC_START_NODE,
    nodes: teshisMod.DIAGNOSTIC_NODES,
  },
  teknik: teknikMod.TECH_SPEC_CARDS,
};

const json = JSON.stringify(payload, null, 2);

const outIdx = process.argv.indexOf("--out");
if (outIdx !== -1 && process.argv[outIdx + 1]) {
  const outPath = path.resolve(process.argv[outIdx + 1]);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, json, "utf8");
} else {
  process.stdout.write(json);
}
