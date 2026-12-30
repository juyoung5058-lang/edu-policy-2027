/* =========================================================
   교육정책 한눈에 — app.js
   100% 클라이언트 사이드 (서버·개인정보 전송 없음, localStorage만 사용)
   기준: 2027년 3월 학년 (학년 인덱스 = 2026 - 출생연도)
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = window.EDU_CONFIG || {};
  var POLICIES = window.EDU_POLICIES || [];
  var SOURCES = window.EDU_SOURCES || [];
  var ORGS = window.EDU_ORGS || [];

  var BASE_YEAR = typeof CONFIG.baseYear === "number" ? CONFIG.baseYear : 2026;
  var MIN_YEAR = typeof CONFIG.minYear === "number" ? CONFIG.minYear : 2008;
  var MAX_YEAR = typeof CONFIG.maxYear === "number" ? CONFIG.maxYear : 2026;
  var UPDATED_DATE = CONFIG.updatedAt || "2026-12-29";

  /* ---------- 학년 인덱스 0~18 (2027년 3월 기준) ---------- */
  var GRADE_FULL = [
    "어린이집 0세반",
    "어린이집 1세반",
    "어린이집 2세반",
    "어린이집 3세반",
    "유치원·어린이집 4세반",
    "유치원·어린이집 5세반",
    "초등 1학년",
    "초등 2학년",
    "초등 3학년",
    "초등 4학년",
    "초등 5학년",
    "초등 6학년",
    "중학교 1학년",
    "중학교 2학년",
    "중학교 3학년",
    "고등학교 1학년",
    "고등학교 2학년",
    "고등학교 3학년",
    "대학교 1학년"
  ];
  var GRADE_SHORT = [
    "0세반", "1세반", "2세반", "3세반", "4세반", "5세반",
    "초1", "초2", "초3", "초4", "초5", "초6",
    "중1", "중2", "중3",
    "고1", "고2", "고3",
    "대1"
  ];
  /* 2027년 3월 학년 → 앞으로의 진학 지점 (학년 인덱스, 이름) */
  var MILESTONES = [
    [6, "초등 입학"],
    [12, "중학교 입학"],
    [15, "고등학교 입학"],
    [18, "대학 입학"]
  ];
  var STATUS_ORDER = { "확정": 0, "시범": 1, "검토 중": 2 };

  var STORAGE_CHILDREN = "edu2027.children";
  var STORAGE_LAST = "edu2027.lastYear";

  var state = {
    tab: "child",
    selectedYear: null,
    shownYear: null,
    childStage: "all",
    allStage: "all",
    allStatus: "all",
    query: ""
  };

  var toastTimer = null;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function gradeIndex(birthYear) { return BASE_YEAR - birthYear; }
  function yearForGrade(g) { return BASE_YEAR - g; }

  function stageOfGrade(g) {
    if (g <= 5) return "preschool";
    if (g <= 11) return "elementary";
    if (g <= 17) return "secondary";
    return "college";
  }

  function statusClass(status) {
    if (status === "확정") return "confirmed";
    if (status === "시범") return "pilot";
    return "review";
  }

  function badgeHTML(status) {
    if (status === "확정") return '<span class="badge badge-confirmed">✔ 확정</span>';
    if (status === "시범") return '<span class="badge badge-pilot">🧪 시범</span>';
    return '<span class="badge badge-review">⏳ 검토 중</span>';
  }

  function showToast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-show"); }, 3000);
  }

  /* ---------- localStorage ---------- */
  function getChildren() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_CHILDREN) || "[]");
      if (!Array.isArray(raw)) return [];
      return raw.filter(function (y) { return isValidYear(y); })
        .filter(function (y, i, arr) { return arr.indexOf(y) === i; })
        .sort(function (a, b) { return b - a; });
    } catch (e) { return []; }
  }
  function saveChildren(list) {
    try { localStorage.setItem(STORAGE_CHILDREN, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }
  function getLastYear() {
    try {
      var y = Number(localStorage.getItem(STORAGE_LAST));
      return isValidYear(y) ? y : null;
    } catch (e) { return null; }
  }
  function setLastYear(y) {
    try { localStorage.setItem(STORAGE_LAST, String(y)); } catch (e) { /* ignore */ }
  }
  function isValidYear(y) {
    return typeof y === "number" && isFinite(y) && Math.floor(y) === y && y >= MIN_YEAR && y <= MAX_YEAR;
  }

  /* ---------- 계산: 요약 · 학년 일정 · 정책 분류 ---------- */
  function summaryFor(birth) {
    var g = gradeIndex(birth);
    var age = 2027 - birth; // 2027년에 만 나이가 되는 세는 기준 (예: 2021년생 → 만 6세)
    var s = birth + "년생 · 2027년 3월 " + GRADE_FULL[g] + "(만 " + age + "세)";
    if (g <= 5) s += " · " + (birth + 7) + "년 3월 초등 입학";
    else if (g === 11) s += " · 2028년 3월 중학교 입학";
    else if (g === 14) s += " · 2028년 3월 고등학교 입학";
    else if (g === 17) s += " · 2028년 3월 대학 입학";
    else if (g === 18) s += " · 2027학년도 대학 신입생";
    return s;
  }

  function timelineFor(birth) {
    var g = gradeIndex(birth);
    var items = [{ year: 2027, label: GRADE_SHORT[g], now: true }];
    MILESTONES.forEach(function (m) {
      if (g < m[0]) items.push({ year: 2027 + (m[0] - g), label: m[1], now: false });
    });
    return items;
  }

  /* grades: [lo, hi] → 지금 해당 / 곧 해당 / 지나감 */
  function classify(policy, g) {
    var lo = policy.grades[0];
    var hi = policy.grades[1];
    if (g >= lo && g <= hi) return { type: "now", targetG: g, years: 0, year: 2027 };
    if (g < lo) {
      return { type: "soon", targetG: lo, years: lo - g, year: 2027 + (lo - g) };
    }
    return { type: "past", targetG: null, years: 0, year: null };
  }

  function buildItems(birth) {
    var g = gradeIndex(birth);
    var items = POLICIES.map(function (p, idx) {
      return { p: p, rel: classify(p, g), order: idx };
    });
    var now = items.filter(function (it) { return it.rel.type === "now"; })
      .sort(function (a, b) { return (STATUS_ORDER[a.p.status] - STATUS_ORDER[b.p.status]) || (a.order - b.order); });
    var soon = items.filter(function (it) { return it.rel.type === "soon"; })
      .sort(function (a, b) { return (a.rel.years - b.rel.years) || (STATUS_ORDER[a.p.status] - STATUS_ORDER[b.p.status]) || (a.order - b.order); });
    var past = items.filter(function (it) { return it.rel.type === "past"; });
    return { g: g, now: now, soon: soon, past: past, all: items };
  }

  function stageMatch(policy, filter) {
    if (!filter || filter === "all") return true;
    if (filter === "college") {
      return policy.stage.indexOf("college") >= 0 || policy.stage.indexOf("parents") >= 0;
    }
    return policy.stage.indexOf(filter) >= 0;
  }

  /* ---------- 정책 카드 ---------- */
  function cardHTML(item, opts) {
    opts = opts || {};
    var p = item.p;
    var rel = item.rel || null;
    var sc = statusClass(p.status);
    var isPast = !!(rel && rel.type === "past");
    var top = badgeHTML(p.status);

    if (rel) {
      if (rel.type === "now") {
        top += ' <span class="rel-pill rel-now">지금 해당</span>';
      } else if (rel.type === "soon") {
        top += ' <span class="rel-pill rel-soon">곧 해당 · ' + rel.year + "년 " + esc(GRADE_SHORT[rel.targetG]) + "</span>";
      } else {
        top += ' <span class="rel-pill rel-past">지나간 정책</span>';
      }
    }

    var soonLine = "";
    if (rel && rel.type === "soon") {
      soonLine = '<p class="pc-detail">2027년 기준 ' + rel.years + "년 뒤 · 그때 " + esc(GRADE_FULL[rel.targetG]) + "</p>";
    }

    var childBox = "";
    if (rel && rel.type !== "past") {
      var txt = p.forChild && p.forChild[rel.type] ? p.forChild[rel.type] : "";
      if (txt) {
        childBox = '<div class="pc-child"><strong>🎒 우리 아이에게는</strong><p>' + esc(txt) + "</p></div>";
      }
    }

    var src = p.source || {};
    var sourceHTML =
      '<p class="pc-meta pc-source"><strong>출처</strong> ' +
      (src.url ? '<a href="' + esc(src.url) + '" target="_blank" rel="noopener noreferrer">' + esc(src.name) + "</a>" : esc(src.name || "")) +
      (src.date ? " (" + esc(src.date) + ")" : "") +
      "</p>";

    var action = p.action || {};
    var actionHTML = action.url
      ? '<a class="btn-check" href="' + esc(action.url) + '" target="_blank" rel="noopener noreferrer">' + esc(action.label || "공식 자료 보기") + ' <span aria-hidden="true">↗</span></a>'
      : "";

    return (
      '<article class="policy-card status-' + sc + (isPast ? " is-past" : "") + '">' +
        '<div class="pc-top">' + top + "</div>" +
        '<h3 class="pc-title">' + esc(p.title) + "</h3>" +
        '<p class="pc-when"><span aria-hidden="true">📅</span> <span>' + esc(p.when) + "</span></p>" +
        '<p class="pc-summary">' + esc(p.summary) + "</p>" +
        soonLine +
        childBox +
        '<p class="pc-meta"><strong>대상</strong> ' + esc(p.target || "") + "</p>" +
        '<p class="pc-detail">' + esc(p.statusDetail || "") + "</p>" +
        sourceHTML +
        actionHTML +
      "</article>"
    );
  }

  function groupHTML(list, title, sub, soon) {
    if (!list.length) return "";
    var cards = list.map(function (it) { return cardHTML(it); }).join("");
    return (
      '<section class="policy-group">' +
        '<div class="group-head' + (soon ? " is-soon" : "") + '">' +
          "<h3>" + esc(title) + ' <span class="gh-count">' + list.length + "개</span></h3>" +
          '<p class="gh-sub">' + esc(sub) + "</p>" +
        "</div>" +
        cards +
      "</section>"
    );
  }

  /* ---------- 출생연도 선택 화면 ---------- */
  function renderYearGrid() {
    var grid = $("#yearGrid");
    if (!grid) return;
    var saved = getChildren();
    var html = "";
    for (var y = MAX_YEAR; y >= MIN_YEAR; y--) {
      var g = gradeIndex(y);
      var isSaved = saved.indexOf(y) >= 0;
      html +=
        '<button type="button" class="year-chip' + (state.selectedYear === y ? " is-active" : "") + (isSaved ? " is-saved" : "") + '"' +
        ' data-year="' + y + '" aria-pressed="' + (state.selectedYear === y ? "true" : "false") + '"' +
        ' aria-label="' + y + "년생, 2027년 3월 " + esc(GRADE_FULL[g]) + '">' +
          '<span class="saved-star" aria-hidden="true">★</span>' +
          "<b>" + y + "</b>" +
          "<small>" + esc(GRADE_SHORT[g]) + "</small>" +
        "</button>";
    }
    grid.innerHTML = html;
  }

  function renderSaved() {
    var row = $("#savedRow");
    var chips = $("#savedChips");
    if (!row || !chips) return;
    var saved = getChildren();
    if (!saved.length) {
      row.hidden = true;
      chips.innerHTML = "";
      return;
    }
    row.hidden = false;
    chips.innerHTML = saved.map(function (y) {
      return (
        '<span class="saved-chip">' +
          '<button type="button" class="saved-pick' + (state.selectedYear === y ? " is-active" : "") + '" data-saved-year="' + y + '"' +
          ' aria-label="' + y + '년생 정책 보기">' + y + "년생</button>" +
          '<button type="button" class="saved-del" data-del-year="' + y + '" aria-label="' + y + '년생 저장 삭제">✕</button>' +
        "</span>"
      );
    }).join("");
  }

  function updateSaveBtn() {
    var btn = $("#saveChildBtn");
    if (!btn) return;
    var y = state.selectedYear;
    if (!isValidYear(y)) {
      btn.disabled = true;
      btn.textContent = "☆ 우리 아이로 저장";
      btn.classList.remove("is-saved");
      return;
    }
    btn.disabled = false;
    var saved = getChildren();
    var on = saved.indexOf(y) >= 0;
    btn.classList.toggle("is-saved", on);
    btn.textContent = on ? "★ 저장됨 · 눌러서 빼기" : "☆ 우리 아이로 저장";
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function updatePreview() {
    var box = $("#pickPreview");
    var text = $("#pickPreviewText");
    if (!box || !text) return;
    if (isValidYear(state.selectedYear)) {
      box.classList.remove("is-empty");
      text.textContent = summaryFor(state.selectedYear);
    } else {
      box.classList.add("is-empty");
      text.textContent = "연도를 고르면 2027년 3월 학년이 여기에 보여요.";
    }
  }

  function selectYear(y) {
    if (!isValidYear(y)) return;
    state.selectedYear = y;
    $$("#yearGrid .year-chip").forEach(function (btn) {
      var on = Number(btn.getAttribute("data-year")) === y;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("#savedChips .saved-pick").forEach(function (btn) {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-saved-year")) === y);
    });
    updatePreview();
    updateSaveBtn();
    var go = $("#goBtn");
    if (go) go.disabled = false;
    var err = $("#manualError");
    if (err) { err.hidden = true; err.textContent = ""; }
    if (state.shownYear && state.shownYear !== y) {
      state.shownYear = null;
      var res = $("#results");
      if (res) res.hidden = true;
    }
  }

  function toggleSaveChild() {
    var y = state.selectedYear;
    if (!isValidYear(y)) return;
    var list = getChildren();
    var i = list.indexOf(y);
    if (i >= 0) {
      list.splice(i, 1);
      showToast(y + "년생을 우리 아이 저장에서 뺐어요");
    } else {
      list.push(y);
      list.sort(function (a, b) { return b - a; });
      showToast(y + "년생을 우리 아이로 저장했어요");
    }
    saveChildren(list);
    renderSaved();
    renderYearGrid();
    updateSaveBtn();
  }

  function removeSaved(y) {
    var list = getChildren().filter(function (v) { return v !== y; });
    saveChildren(list);
    renderSaved();
    renderYearGrid();
    updateSaveBtn();
    showToast(y + "년생을 우리 아이 저장에서 뺐어요");
  }

  /* ---------- 결과 렌더링 ---------- */
  function renderResults(scroll) {
    var birth = state.shownYear;
    if (!isValidYear(birth)) return;
    var built = buildItems(birth);
    var g = built.g;

    var summaryKid = $("#summaryKid");
    var summaryLine = $("#summaryLine");
    if (summaryKid) summaryKid.textContent = birth + "년생 · " + GRADE_SHORT[g];
    if (summaryLine) summaryLine.textContent = summaryFor(birth);

    var relevant = built.now.concat(built.soon);
    var cCount = { "확정": 0, "시범": 0, "검토 중": 0 };
    relevant.forEach(function (it) { cCount[it.p.status] = (cCount[it.p.status] || 0) + 1; });

    var countNow = $("#countNow");
    var countSoon = $("#countSoon");
    if (countNow) countNow.textContent = built.now.length + "개";
    if (countSoon) countSoon.textContent = built.soon.length + "개";
    var brk = $("#summaryBreak");
    if (brk) {
      brk.textContent =
        "이 아이에게 해당하는 정책 " + relevant.length + "개 · 확정 " + cCount["확정"] +
        " · 시범 " + cCount["시범"] + " · 검토 중 " + cCount["검토 중"] +
        (built.past.length ? " · 이미 지난 정책 " + built.past.length + "개" : "");
    }

    var tl = $("#timeline");
    if (tl) {
      tl.innerHTML = timelineFor(birth).map(function (t) {
        return '<li class="' + (t.now ? "is-now" : "") + '"><b>' + t.year + "</b><span>" + esc(t.label) + "</span></li>";
      }).join("");
    }

    renderGroups();
    var res = $("#results");
    if (res) res.hidden = false;

    if (scroll) {
      setTimeout(function () {
        var target = $("#summaryCard") || res;
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    }
  }

  function renderGroups() {
    var birth = state.shownYear;
    if (!isValidYear(birth)) return;
    var built = buildItems(birth);
    var filter = state.childStage;

    var now = built.now.filter(function (it) { return stageMatch(it.p, filter); });
    var soon = built.soon.filter(function (it) { return stageMatch(it.p, filter); });
    var past = built.past.filter(function (it) { return stageMatch(it.p, filter); });

    var html = "";
    if (!now.length && !soon.length && !past.length) {
      html = '<div class="empty-state">이 단계에 해당하는 정책이 없어요.<br>다른 단계 칩을 눌러 보세요.</div>';
    } else {
      if (!now.length && !soon.length) {
        html += '<div class="empty-state">이 단계에서 지금·앞으로 해당하는 정책은 없어요. 아래 지나간 정책을 확인해 보세요.</div>';
      }
      html += groupHTML(now, "지금 해당", "2027년 3월 학년에 바로 해당하는 정책이에요", false);
      html += groupHTML(soon, "곧 해당", "앞으로 이 학년이 되면 해당하는 정책이에요 (가까운 순)", true);
      if (past.length) {
        html +=
          '<details class="past-group">' +
            '<summary>이미 지나간 정책 <span class="pg-count">' + past.length + '개</span> 보기</summary>' +
            past.map(function (it) { return cardHTML(it); }).join("") +
          "</details>";
      }
    }
    var box = $("#resultGroups");
    if (box) box.innerHTML = html;

    var fc = $("#filterCount");
    if (fc) {
      fc.textContent = filter === "all"
        ? "전체 " + (now.length + soon.length + past.length) + "개 정책"
        : "이 단계 정책 " + (now.length + soon.length + past.length) + "개 (지금 " + now.length + " · 곧 " + soon.length + " · 지나감 " + past.length + ")";
    }
  }

  /* ---------- 전체 정책 탭 ---------- */
  function renderAllList() {
    var box = $("#allList");
    if (!box) return;
    var q = (state.query || "").trim().toLowerCase();
    var list = POLICIES.map(function (p, idx) { return { p: p, rel: null, order: idx }; })
      .filter(function (it) { return stageMatch(it.p, state.allStage); })
      .filter(function (it) { return state.allStatus === "all" || it.p.status === state.allStatus; })
      .filter(function (it) {
        if (!q) return true;
        var hay = (it.p.title + " " + it.p.summary + " " + (it.p.target || "") + " " + (it.p.statusDetail || "")).toLowerCase();
        return hay.indexOf(q) >= 0;
      })
      .sort(function (a, b) { return (STATUS_ORDER[a.p.status] - STATUS_ORDER[b.p.status]) || (a.order - b.order); });

    var count = $("#allCount");
    if (count) count.textContent = "전체 " + POLICIES.length + "개 중 " + list.length + "개";

    if (!list.length) {
      box.innerHTML = '<div class="empty-state">조건에 맞는 정책이 없어요.<br>검색어나 필터를 바꿔 보세요.</div>';
      return;
    }
    box.innerHTML = list.map(function (it) { return cardHTML(it); }).join("");
  }

  /* ---------- 출처·안내 탭 ---------- */
  function renderSources() {
    var list = $("#sourceList");
    if (list) {
      list.innerHTML = SOURCES.map(function (s) {
        return (
          '<div class="source-item">' +
            '<div class="src-top"><span class="src-org">' + esc(s.org) + '</span><span class="src-date">' + esc(s.date) + "</span></div>" +
            '<a class="src-name" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.name) + "</a>" +
          "</div>"
        );
      }).join("");
    }
    var orgs = $("#orgList");
    if (orgs) {
      orgs.innerHTML = ORGS.map(function (o) {
        return (
          '<a class="org-item" href="' + esc(o.url) + '" target="_blank" rel="noopener noreferrer">' +
            "<b>" + esc(o.name) + "</b>" +
            "<small>" + esc(o.desc) + "</small>" +
          "</a>"
        );
      }).join("");
    }
  }

  /* ---------- 탭 전환 ---------- */
  function switchTab(tab, opts) {
    opts = opts || {};
    if (["child", "all", "sources"].indexOf(tab) < 0) tab = "child";
    state.tab = tab;
    $$(".tab-btn").forEach(function (b) {
      var on = b.getAttribute("data-tab") === tab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    $$(".tab-panel").forEach(function (p) { p.hidden = p.id !== "tab-" + tab; });
    if (!opts.noScroll) {
      try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
    }
  }

  /* ---------- 공유 ---------- */
  function buildShareText() {
    var birth = state.shownYear;
    if (!isValidYear(birth)) return "";
    var built = buildItems(birth);
    var lines = [];
    lines.push("🎒 교육정책 한눈에 (기준일 " + UPDATED_DATE + ")");
    lines.push(summaryFor(birth));
    lines.push("지금 챙길 것 " + built.now.length + "개 · 앞으로 바뀌는 것 " + built.soon.length + "개");
    if (built.now.length) {
      lines.push("");
      lines.push("[지금 챙길 것]");
      built.now.slice(0, 4).forEach(function (it) {
        lines.push("· " + it.p.title + " (" + it.p.status + ")");
      });
    }
    if (built.soon.length) {
      lines.push("");
      lines.push("[곧 해당]");
      built.soon.slice(0, 4).forEach(function (it) {
        lines.push("· " + it.p.title + " (" + it.rel.year + "년 " + GRADE_SHORT[it.rel.targetG] + ")");
      });
    }
    lines.push("");
    lines.push("확정·시범·검토 중을 나눠서 보여드려요. 최종 확인은 학교·교육청·교육부 공지에서 해 주세요.");
    return lines.join("\n");
  }

  function copyText(text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      ta.remove();
      showToast("결과를 복사했어요. 붙여넣어 공유해 보세요");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("결과를 복사했어요. 붙여넣어 공유해 보세요");
      }, fallback);
    } else {
      fallback();
    }
  }

  function doShare() {
    var text = buildShareText();
    if (!text) return;
    if (window.TossBridge && typeof window.TossBridge.sendMessage === "function") {
      try {
        var p = window.TossBridge.sendMessage(text);
        if (p && typeof p.catch === "function") p.catch(function () { /* 사용자가 취소 */ });
        return;
      } catch (e) { /* 아래로 이어짐 */ }
    }
    if (navigator.share) {
      try {
        navigator.share({ title: CONFIG.brandName || "교육정책 한눈에", text: text }).catch(function () { /* 사용자가 취소 */ });
        return;
      } catch (e) { /* 아래로 이어짐 */ }
    }
    copyText(text);
  }

  /* ---------- 이벤트 ---------- */
  function bindEvents() {
    // 탭
    $$(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { switchTab(btn.getAttribute("data-tab")); });
      btn.addEventListener("keydown", function (e) {
        var tabs = $$(".tab-btn");
        var i = tabs.indexOf(btn);
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
          next.focus();
          switchTab(next.getAttribute("data-tab"));
        }
      });
    });

    // 출생연도 칩
    var grid = $("#yearGrid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        var chip = e.target.closest ? e.target.closest(".year-chip") : null;
        if (!chip) return;
        selectYear(Number(chip.getAttribute("data-year")));
      });
    }

    // 저장한 아이 칩
    var savedChips = $("#savedChips");
    if (savedChips) {
      savedChips.addEventListener("click", function (e) {
        var del = e.target.closest ? e.target.closest(".saved-del") : null;
        if (del) {
          removeSaved(Number(del.getAttribute("data-del-year")));
          return;
        }
        var pick = e.target.closest ? e.target.closest(".saved-pick") : null;
        if (pick) {
          var y = Number(pick.getAttribute("data-saved-year"));
          selectYear(y);
          state.shownYear = y;
          setLastYear(y);
          renderResults(true);
        }
      });
    }

    var saveBtn = $("#saveChildBtn");
    if (saveBtn) saveBtn.addEventListener("click", toggleSaveChild);

    var goBtn = $("#goBtn");
    if (goBtn) goBtn.addEventListener("click", function () {
      if (!isValidYear(state.selectedYear)) return;
      state.shownYear = state.selectedYear;
      setLastYear(state.shownYear);
      renderResults(true);
    });

    // 직접 입력
    var manualInput = $("#manualYear");
    var manualGo = $("#manualGo");
    var manualError = $("#manualError");
    function setManualError(msg) {
      if (!manualError) return;
      if (msg) { manualError.textContent = msg; manualError.hidden = false; }
      else { manualError.textContent = ""; manualError.hidden = true; }
    }
    function submitManual() {
      if (!manualInput) return;
      var digits = manualInput.value.replace(/\D/g, "");
      var v = Number(digits);
      if (!digits || digits.length !== 4) {
        setManualError("출생연도 4자리를 넣어 주세요. (예: 2021)");
        return;
      }
      if (v > MAX_YEAR) {
        setManualError(MAX_YEAR + "년생까지만 담았어요. " + (v) + "년생은 아직 태어나지 않았어요. " + MIN_YEAR + "~" + MAX_YEAR + "년생 사이로 넣어 주세요.");
        return;
      }
      if (v < MIN_YEAR) {
        setManualError(MIN_YEAR + "년생까지만 담았어요. " + v + "년생은 이미 대학에 다니거나 졸업했어요. " + MIN_YEAR + "~" + MAX_YEAR + "년생 사이로 넣어 주세요.");
        return;
      }
      setManualError("");
      selectYear(v);
      state.shownYear = v;
      setLastYear(v);
      renderResults(true);
    }
    if (manualInput) {
      manualInput.addEventListener("input", function () {
        var digits = manualInput.value.replace(/\D/g, "").slice(0, 4);
        if (manualInput.value !== digits) manualInput.value = digits;
        setManualError("");
      });
      manualInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); submitManual(); }
      });
    }
    if (manualGo) manualGo.addEventListener("click", submitManual);

    // 결과 화면 버튼
    ["#changeYearBtn", "#changeYearBtn2"].forEach(function (sel) {
      var b = $(sel);
      if (b) b.addEventListener("click", function () {
        var picker = $("#picker");
        if (picker && picker.scrollIntoView) picker.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    ["#shareBtn", "#shareBtn2"].forEach(function (sel) {
      var b = $(sel);
      if (b) b.addEventListener("click", doShare);
    });
    var jumpAll = $("#jumpAllBtn");
    if (jumpAll) jumpAll.addEventListener("click", function () { switchTab("all"); });

    // 단계 필터 (결과 화면)
    var filterBar = $("#filterBar");
    if (filterBar) {
      filterBar.addEventListener("click", function (e) {
        var chip = e.target.closest ? e.target.closest(".chip") : null;
        if (!chip) return;
        state.childStage = chip.getAttribute("data-stage") || "all";
        $$(".chip", filterBar).forEach(function (c) { c.classList.toggle("is-active", c === chip); });
        renderGroups();
      });
    }

    // 단계 필터 (전체 정책 탭)
    var allStage = $("#allStageChips");
    if (allStage) {
      allStage.addEventListener("click", function (e) {
        var chip = e.target.closest ? e.target.closest(".chip") : null;
        if (!chip) return;
        state.allStage = chip.getAttribute("data-stage") || "all";
        $$(".chip", allStage).forEach(function (c) { c.classList.toggle("is-active", c === chip); });
        renderAllList();
      });
    }
    var allStatus = $("#allStatusChips");
    if (allStatus) {
      allStatus.addEventListener("click", function (e) {
        var chip = e.target.closest ? e.target.closest(".chip") : null;
        if (!chip) return;
        state.allStatus = chip.getAttribute("data-status") || "all";
        $$(".chip", allStatus).forEach(function (c) { c.classList.toggle("is-active", c === chip); });
        renderAllList();
      });
    }
    var search = $("#policySearch");
    if (search) search.addEventListener("input", function () { state.query = search.value; renderAllList(); });

    // 외부(정부·공공기관) 링크 → 앱인토스 Device.openURL, 웹에서는 새 창 폴백
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href^="http"]') : null;
      if (!a) return;
      e.preventDefault();
      var url = a.getAttribute("href");
      if (window.TossBridge && typeof window.TossBridge.openURL === "function") {
        try { window.TossBridge.openURL(url); return; } catch (err) { /* 폴백 */ }
      }
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  /* ---------- 초기화 ---------- */
  function init() {
    // 기준일 표시
    var hd = $("#headerDate");
    if (hd) hd.textContent = "기준일 " + UPDATED_DATE.replace(/-/g, ".");
    var fu = $("#footerUpdated");
    if (fu) fu.textContent = (CONFIG.updatedLabel || UPDATED_DATE) + " 공개된 정부·공공기관 자료로 정리한 참고용 안내예요.";
    var ai = $("#allIntro");
    if (ai) ai.textContent = "2026~2027년 교육정책 " + POLICIES.length + "개를 모았어요. 출생연도를 고르지 않아도 아래에서 모두 볼 수 있어요.";

    renderYearGrid();
    renderSaved();
    renderSources();
    renderAllList();
    bindEvents();

    // ?y=2021 딥링크 파라미터 → 마지막 선택 → 없음
    var fromQuery = null;
    try {
      var params = new URLSearchParams(window.location.search);
      var yq = Number(params.get("y"));
      if (isValidYear(yq)) fromQuery = yq;
    } catch (e) { /* ignore */ }

    var startYear = fromQuery || getLastYear();
    if (isValidYear(startYear)) {
      selectYear(startYear);
      state.shownYear = startYear;
      renderResults(false);
    }
    switchTab("child", { noScroll: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
