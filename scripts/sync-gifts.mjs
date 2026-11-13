// 럭키베이비체크리스트의 쿠팡 파트너스 링크를 가져와 gifts.js(루트 + site/)를 다시 만든다.
// 사용법: node scripts/sync-gifts.mjs [체크리스트 프로젝트 경로]
// 기본 경로: ../lucky-baby-checklist
import { readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(process.argv[2] || resolve(root, "../lucky-baby-checklist"));
const { CATALOG } = await import(pathToFileURL(resolve(source, "service/worker/catalog.mjs")).href);

// 아기 선물로 어울리지 않는 산모용 품목은 제외
const SKIP_CATEGORIES = new Set(["엄마"]);
const EMOJI = { 외출: "🚼", 수유: "🍼", 돌봄: "🛁", 수면: "🌙", 놀이: "🧸" };

const seen = new Set();
const items = [];
for (const p of CATALOG) {
  if (SKIP_CATEGORIES.has(p.category)) continue;
  const brands = [...p.brands, ...Object.values(p.variants || {}).flatMap((v) => v.brands || [])];
  for (const b of brands) {
    const url = b.affiliateUrl;
    if (!url || seen.has(url) || b.pharmacy) continue;
    if (!/^https:\/\/link\.coupang\.com\/a\/[A-Za-z0-9]+$/.test(url)) throw Error("Unexpected link: " + url);
    seen.add(url);
    // "아이엠마더(조리원 사용제품 우선)" 같은 체크리스트용 메모는 뺀다
    const clean = (s) => String(s).replace(/\s*\([^)]*\)\s*$/, "").trim();
    const item = { n: p.name, b: clean(b.brand), m: clean(b.model), c: p.category, e: EMOJI[p.category] || "🎁", u: url };
    if (Number.isFinite(b.price) && b.price > 0) item.p = b.price; // 체크리스트 조사 시점 가격
    items.push(item);
  }
}
if (!items.length) throw Error("No affiliate links found in " + source);

const template = await readFile(resolve(root, "scripts/gifts.template.js"), "utf8");
const out = template.replace("/*__GIFTS__*/[]", JSON.stringify(items));
for (const target of ["gifts.js", "site/gifts.js"]) await writeFile(resolve(root, target), out);
console.log(`gifts.js updated: ${items.length} products from ${source}`);
