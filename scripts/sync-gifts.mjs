// 럭키베이비체크리스트의 공용 쿠팡 파트너스 링크 파일(shared/coupang-links.json)로 gifts.js(루트 + site/)를 다시 만들고,
// 세 페이지 공용 연결 줄(shared/universe-nav.html)을 index.html에 넣는다.
// 사용법: node scripts/sync-gifts.mjs [체크리스트 프로젝트 경로]
// 기본 경로: ../lucky-baby-checklist
import { readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(process.argv[2] || resolve(root, "../lucky-baby-checklist"));
const { coupangLinks, universeNav } = await import(pathToFileURL(resolve(source, "shared/universe.mjs")).href);
const shared = await coupangLinks();

// 아기 선물로 어울리지 않는 산모용 품목은 제외
const SKIP_CATEGORIES = new Set(["엄마"]);
const EMOJI = { 외출: "🚼", 수유: "🍼", 돌봄: "🛁", 수면: "🌙", 놀이: "🧸" };

const seen = new Set();
const items = [];
for (const x of shared.products) {
  if (SKIP_CATEGORIES.has(x.category) || seen.has(x.url)) continue;
  if (!/^https:\/\/link\.coupang\.com\/a\/[A-Za-z0-9]+$/.test(x.url)) throw Error("Unexpected link: " + x.url);
  seen.add(x.url);
  // "아이엠마더(조리원 사용제품 우선)" 같은 체크리스트용 메모는 뺀다
  const clean = (s) => String(s).replace(/\s*\([^)]*\)\s*$/, "").trim();
  const item = { n: x.product, b: clean(x.brand), m: clean(x.model), c: x.category, e: EMOJI[x.category] || "🎁", u: x.url };
  if (Number.isFinite(x.price) && x.price > 0) item.p = x.price; // 체크리스트 조사 시점 가격
  items.push(item);
}
if (!items.length) throw Error("No affiliate links found in " + source);

const template = await readFile(resolve(root, "scripts/gifts.template.js"), "utf8");
const out = template.replace("/*__GIFTS__*/[]", JSON.stringify(items)).replace('/*__DISCLOSURE__*/""', JSON.stringify(shared.disclosure));
for (const target of ["gifts.js", "site/gifts.js"]) await writeFile(resolve(root, target), out);

// 연결 줄 + 첫 화면 쿠팡 파트너스 고지 (투표 뒤 선물 추천에 파트너스 링크가 있음)
const nav = await universeNav("poll");
const notice = `<p class="lucky-universe-notice" style="margin:-4px auto 14px;text-align:center;font-size:12px;line-height:1.5;color:#7a4a00">${shared.disclosure}</p>`;
const page = resolve(root, "index.html");
const html = await readFile(page, "utf8");
const marked = html.replace(/<!--universe-nav-->[\s\S]*?<!--\/universe-nav-->/, () => `<!--universe-nav-->${nav}${notice}<!--/universe-nav-->`);
if (marked === html && !html.includes(nav)) throw Error("index.html: <!--universe-nav--> 자리를 찾지 못했습니다.");
await writeFile(page, marked);
console.log(`gifts.js updated: ${items.length} products, index.html connection strip updated (from ${source})`);
