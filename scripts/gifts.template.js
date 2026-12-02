/* 투표 후 보여주는 아기 선물 추천 (쿠팡 파트너스).
   이 파일은 scripts/sync-gifts.mjs가 만든다. 직접 고치지 말고 scripts/gifts.template.js를 고친 뒤 다시 실행. */
(function () {
  var GIFTS = /*__GIFTS__*/[];
  var DISCLOSURE = /*__DISCLOSURE__*/"";
  var COUNT = 3;
  // 가격대 버튼. min 이상 max 미만. 아무것도 안 고르면 전체(가격 없는 상품 포함).
  var ALL = {};
  var RANGES = [
    { label: "~2만원", min: 0, max: 20000 },
    { label: "2~5만원", min: 20000, max: 50000 },
    { label: "5~10만원", min: 50000, max: 100000 },
    { label: "10만원~", min: 100000, max: Infinity }
  ];

  var css =
    ".gp-sub{margin:-8px 0 12px;font-size:13px;color:var(--ink-2)}" +
    ".gp-ranges{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:14px}" +
    ".gp-range{font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;color:var(--ink-2);background:var(--surface);border:1px solid var(--line);border-radius:99px;padding:7px 2px;white-space:nowrap;transition:border-color .15s,background .15s,color .15s}" +
    ".gp-range:hover{color:var(--ink);border-color:var(--gift-line)}" +
    ".gp-range[aria-pressed=\"true\"]{color:var(--gift);background:var(--gift-soft);border-color:var(--gift-line)}" +
    ".gp-range:focus-visible,.gp-more:focus-visible{outline:2px solid var(--gift);outline-offset:2px}" +
    ".gp-list{display:flex;flex-direction:column;gap:10px}" +
    ".gp-item{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);text-decoration:none;transition:border-color .15s,transform .15s}" +
    ".gp-item:hover{border-color:var(--gift-line);transform:translateY(-1px)}" +
    ".gp-item:focus-visible{outline:2px solid var(--gift);outline-offset:2px}" +
    ".gp-em{flex:none;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:21px;background:var(--gift-soft);border:1px solid var(--gift-line)}" +
    ".gp-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}" +
    ".gp-cat{font-size:11.5px;color:var(--muted);font-weight:700}" +
    ".gp-name{font-size:14.5px;font-weight:700;line-height:1.35;overflow-wrap:anywhere}" +
    ".gp-price{font-size:12.5px;font-weight:700;color:var(--gift);font-variant-numeric:tabular-nums}" +
    ".gp-go{flex:none;font-size:12px;font-weight:700;color:var(--gift);white-space:nowrap}" +
    ".gp-more{margin-left:auto;font:inherit;font-size:12px;font-weight:700;cursor:pointer;color:var(--ink-2);background:none;border:1px solid var(--line);border-radius:99px;padding:6px 12px}" +
    ".gp-more:hover{color:var(--ink);border-color:var(--ink-2)}" +
    ".gp-note{margin:12px 0 0;font-size:11px;line-height:1.5;color:var(--muted)}" +
    ".gp-disc{margin:0 0 12px;padding:8px 10px;border-radius:10px;background:#fff4e0;border:1px solid #f3c98b;color:#7a4a00;font-size:12.5px;font-weight:700;line-height:1.5}";

  function addStyle() {
    if (document.getElementById("gp-style")) return;
    var s = document.createElement("style");
    s.id = "gp-style";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function inRange(g, r) {
    if (r.min == null) return true;
    return g.p != null && g.p >= r.min && g.p < r.max;
  }

  // 고른 가격대 안에서, 같은 품목(예: 카시트 3종)이 겹치지 않게 무작위로 COUNT개
  function pick(r) {
    var pool = GIFTS.filter(function (g) { return inRange(g, r); }), out = [], names = {};
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    for (var k = 0; k < pool.length && out.length < COUNT; k++) {
      if (names[pool[k].n]) continue;
      names[pool[k].n] = 1;
      out.push(pool[k]);
    }
    return out;
  }

  function won(n) {
    if (n >= 10000) return "약 " + (Math.round(n / 1000) / 10).toString() + "만원";
    return "약 " + (Math.round(n / 100) * 100).toLocaleString("ko-KR") + "원";
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function fill(list, r) {
    list.textContent = "";
    pick(r).forEach(function (g) {
      var a = el("a", "gp-item");
      a.href = g.u;
      a.target = "_blank";
      a.rel = "noopener noreferrer sponsored nofollow";
      a.setAttribute("aria-label", g.n + " · " + g.b + " " + g.m + (g.p ? " · " + won(g.p) : "") + " 쿠팡에서 보기 (새 탭)");
      a.appendChild(el("span", "gp-em", g.e)).setAttribute("aria-hidden", "true");
      var body = el("span", "gp-body");
      body.appendChild(el("span", "gp-cat", g.c + " · " + g.n));
      body.appendChild(el("span", "gp-name", g.b + " " + g.m));
      if (g.p) body.appendChild(el("span", "gp-price", won(g.p)));
      a.appendChild(body);
      a.appendChild(el("span", "gp-go", "쿠팡 ↗"));
      list.appendChild(a);
    });
  }

  // container: 비어 있는 <section class="card">. 여러 번 불러도 처음 한 번만 그린다.
  function mount(container) {
    if (!container || !GIFTS.length || container.getAttribute("data-gp")) return;
    container.setAttribute("data-gp", "1");
    addStyle();
    var current = ALL;

    var head = el("div", "card-head");
    head.appendChild(el("h2", "card-title", "🎁 아기 선물 추천"));
    var more = el("button", "gp-more", "다른 추천 ↻");
    more.type = "button";
    head.appendChild(more);
    container.appendChild(head);
    container.appendChild(el("p", "gp-sub", "태어날 아기에게 이런 선물은 어때요?"));
    // 쿠팡 파트너스 고지는 링크보다 먼저, 눈에 띄게 (공정위 추천·보증 심사지침, 쿠팡 파트너스 공지 160)
    container.appendChild(el("p", "gp-disc", DISCLOSURE));

    var ranges = el("div", "gp-ranges");
    ranges.setAttribute("role", "group");
    ranges.setAttribute("aria-label", "선물 가격대");
    var buttons = [];
    var list = el("div", "gp-list");
    list.setAttribute("aria-live", "polite");
    RANGES.forEach(function (r) {
      if (r.min != null && !GIFTS.some(function (g) { return inRange(g, r); })) return;
      var b = el("button", "gp-range", r.label);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        current = current === r ? ALL : r; // 고른 버튼을 다시 누르면 전체로
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b && current === r)); });
        fill(list, current);
      });
      buttons.push(b);
      ranges.appendChild(b);
    });
    container.appendChild(ranges);
    container.appendChild(list);
    container.appendChild(el("p", "gp-note", "가격은 조사 시점 기준이라 실제 판매가와 다를 수 있어요."));
    more.addEventListener("click", function () { fill(list, current); });
    fill(list, current);
  }

  window.GiftPicks = { mount: mount };
})();
