/* ==========================================================================
   Ayasofya Moschee Hildesheim – Seitenlogik
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var P = CFG.prayer || {};
  var TZ = P.timeZone || "Europe/Berlin";
  var API = "https://www.igmg.org/wp-json/igmg-gebetszeiten/v1/month";
  var IGMG_PAGE = "https://www.igmg.org/gebetskalender/";

  if (CFG.markTodos) document.documentElement.classList.add("mark-todos");

  /* ---------- Navigation (mobil) ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Zeit-Hilfen (immer Ortszeit Hildesheim) ---------- */
  function nowParts() {
    var p = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month, d: +p.day, sec: (+p.hour) * 3600 + (+p.minute) * 60 + (+p.second) };
  }
  function pad(n) { return String(n).padStart(2, "0"); }
  function iso(y, m, d) { return y + "-" + pad(m) + "-" + pad(d); }
  function noonUTC(y, m, d) { return new Date(Date.UTC(y, m - 1, d, 12)); }
  function shift(y, m, d, n) { var t = noonUTC(y, m, d + n); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
  function fmt(date, locale, opts) { opts.timeZone = "UTC"; return new Intl.DateTimeFormat(locale, opts).format(date); }
  function toSec(hhmm) { var a = String(hhmm).split(":"); return (+a[0]) * 3600 + (+a[1]) * 60; }
  function isSummerTime() {
    try {
      var s = new Intl.DateTimeFormat("en-US", { timeZone: TZ, timeZoneName: "shortOffset" })
        .formatToParts(new Date()).filter(function (x) { return x.type === "timeZoneName"; })[0].value;
      return s.indexOf("+2") !== -1;
    } catch (e) {
      return new Date().getTimezoneOffset() < new Date(new Date().getFullYear(), 0, 1).getTimezoneOffset();
    }
  }
  function hijri(y, m, d) {
    try {
      return fmt(noonUTC(y, m, d), "de-DE-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" })
        .replace(/\s*(AH|d\. H\.)$/, "") + " n. H.";
    } catch (e) { return ""; }
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var PRAYERS = [
    { key: "fajr", de: "Morgen", tr: "İmsak", name: "Morgengebet" },
    { key: "sunrise", de: "Sonne", tr: "Güneş", name: "Sonnenaufgang", noPrayer: true },
    { key: "dhuhr", de: "Mittag", tr: "Öğle", name: "Mittagsgebet" },
    { key: "asr", de: "Nachm.", tr: "İkindi", name: "Nachmittagsgebet" },
    { key: "maghrib", de: "Abend", tr: "Akşam", name: "Abendgebet" },
    { key: "ishaa", de: "Nacht", tr: "Yatsı", name: "Nachtgebet" }
  ];

  /* ---------- Gebetskalender der IGMG laden ---------- */
  var monthCache = {};
  function loadMonth(y, m) {
    var key = y + "-" + pad(m);
    if (monthCache[key]) return monthCache[key];
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 10000) : null;
    var url = API + "?city=" + encodeURIComponent(P.igmgCityId) + "&month=" + key + "&lang=de";
    monthCache[key] = fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) {
        if (timer) clearTimeout(timer);
        var map = {};
        (j.days || []).forEach(function (day) { map[day.date] = day.times; });
        if (!Object.keys(map).length) throw new Error("leer");
        return map;
      })
      .catch(function (err) { delete monthCache[key]; throw err; });
    return monthCache[key];
  }
  function timesFor(y, m, d) {
    return loadMonth(y, m).then(function (map) {
      var t = map[iso(y, m, d)];
      if (!t) throw new Error("Tag fehlt");
      return t;
    });
  }

  /* ---------- Tagesverlauf: die Gebete des Tages auf einer Zeitleiste ---------- */
  var dl = document.querySelector("[data-dayline]");
  if (dl) {
    var track = dl.querySelector(".dl-track");
    var marks = Array.prototype.slice.call(dl.querySelectorAll(".dl-marks li"));
    var nowDot = dl.querySelector(".dl-now");
    var progress = dl.querySelector(".dl-progress");
    var nextEl = dl.querySelector(".dl-next");
    var errEl = dl.querySelector(".sheet-error");
    var vertical = window.matchMedia("(max-width: 960px)");
    var st = { iso: null, today: null, tomorrowFajr: null };
    var MARGIN = 40 * 60; // 40 Minuten Luft vor dem Morgen- und nach dem Nachtgebet

    var paintHead = function (y, m, d) {
      var date = noonUTC(y, m, d);
      dl.querySelector("[data-date-de]").textContent = fmt(date, "de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      dl.querySelector("[data-hijri]").textContent = hijri(y, m, d);
    };

    var paint = function () {
      var now = nowParts(), t = st.today;
      var start = toSec(t.fajr) - MARGIN, end = toSec(t.ishaa) + MARGIN;
      var pos = function (sec) { return Math.max(0, Math.min(100, (sec - start) / (end - start) * 100)); };
      var next = null;
      PRAYERS.forEach(function (p) {
        if (!p.noPrayer && !next && toSec(t[p.key]) > now.sec) next = { p: p, time: t[p.key], diff: toSec(t[p.key]) - now.sec };
      });
      if (!next && st.tomorrowFajr) next = { p: { key: "fajr-tomorrow", name: "Morgengebet (morgen)" }, time: st.tomorrowFajr, diff: 86400 - now.sec + toSec(st.tomorrowFajr) };

      marks.forEach(function (li) {
        var k = li.getAttribute("data-key");
        li.querySelector(".dl-time").textContent = t[k] || "–:–";
        li.style.setProperty("--pos", pos(toSec(t[k])) + "%");
        li.classList.toggle("is-next", !!next && next.p.key === k);
        li.classList.toggle("is-past", toSec(t[k]) <= now.sec && !(next && next.p.key === k));
      });
      track.classList.remove("is-loading");

      // Jetzt-Punkt und Fortschritt
      if (vertical.matches) {
        var centers = marks.map(function (li) { return li.offsetTop + li.offsetHeight / 2; });
        var secs = marks.map(function (li) { return toSec(t[li.getAttribute("data-key")]); });
        var y;
        if (now.sec <= secs[0]) y = Math.max(0, centers[0] - (secs[0] - now.sec) / MARGIN * (centers[0]));
        else if (now.sec >= secs[secs.length - 1]) y = Math.min(track.offsetHeight, centers[centers.length - 1] + (now.sec - secs[secs.length - 1]) / MARGIN * (track.offsetHeight - centers[centers.length - 1]));
        else {
          for (var i = 0; i < secs.length - 1; i++) {
            if (now.sec >= secs[i] && now.sec < secs[i + 1]) { y = centers[i] + (now.sec - secs[i]) / (secs[i + 1] - secs[i]) * (centers[i + 1] - centers[i]); break; }
          }
        }
        nowDot.style.left = ""; nowDot.style.top = y + "px";
        progress.style.width = ""; progress.style.height = y + "px";
      } else {
        var p = pos(now.sec);
        nowDot.style.top = ""; nowDot.style.left = p + "%";
        progress.style.height = ""; progress.style.width = p + "%";
      }

      var nowLabel = pad(Math.floor(now.sec / 3600)) + ":" + pad(Math.floor(now.sec % 3600 / 60));
      dl.querySelector("[data-now]").textContent = nowLabel;
      if (next) {
        var h = Math.floor(next.diff / 3600), mi = Math.floor((next.diff % 3600) / 60), s = next.diff % 60;
        nextEl.hidden = false;
        nextEl.querySelector("[data-next-name]").textContent = next.p.name + " um " + next.time;
        var cd = nextEl.querySelector(".countdown");
        cd.textContent = "in " + (h ? h + ":" + pad(mi) : mi) + ":" + pad(s);
        cd.setAttribute("aria-label", "in " + (h ? h + " Stunden " : "") + mi + " Minuten");
      } else {
        nextEl.hidden = true;
      }
    };

    var fail = function () { track.classList.remove("is-loading"); nextEl.hidden = true; errEl.hidden = false; };

    var load = function () {
      var n = nowParts();
      st.iso = iso(n.y, n.m, n.d);
      paintHead(n.y, n.m, n.d);
      errEl.hidden = true;
      track.classList.add("is-loading");
      var tm = shift(n.y, n.m, n.d, 1);
      return timesFor(n.y, n.m, n.d).then(function (t) {
        st.today = t; paint();
        return timesFor(tm.y, tm.m, tm.d).then(function (tt) { st.tomorrowFajr = tt.fajr; paint(); }, function () { /* ohne morgen kein Countdown nach dem Nachtgebet */ });
      }).catch(fail);
    };

    errEl.querySelector("button").addEventListener("click", load);
    load();
    setInterval(function () {
      var n = nowParts();
      if (iso(n.y, n.m, n.d) !== st.iso) { load(); return; }
      if (st.today) paint();
    }, 1000);
    if (vertical.addEventListener) vertical.addEventListener("change", function () { if (st.today) paint(); });
    window.addEventListener("resize", function () { if (st.today) paint(); });
  }

  /* ---------- Monatskalender ---------- */
  var monthTable = document.querySelector("[data-month-table]");
  if (monthTable) {
    var n = nowParts();
    var cap = document.querySelector("[data-month-name]");
    if (cap) cap.textContent = fmt(noonUTC(n.y, n.m, 15), "de-DE", { month: "long", year: "numeric" });
    loadMonth(n.y, n.m).then(function (map) {
      var keys = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "ishaa"];
      monthTable.innerHTML = Object.keys(map).sort().map(function (k) {
        var p = k.split("-"), y = +p[0], m = +p[1], d = +p[2];
        var date = noonUTC(y, m, d), wd = date.getUTCDay();
        var cls = [];
        if (d === n.d) cls.push("today");
        if (wd === 5) cls.push("fri");
        if (wd === 0) cls.push("sun");
        return "<tr" + (cls.length ? ' class="' + cls.join(" ") + '"' : "") + (d === n.d ? ' aria-current="date"' : "") + "><td>" +
          esc(fmt(date, "de-DE", { weekday: "short" }).replace(".", "")) + " " + d + ".</td>" +
          keys.map(function (key) { return "<td>" + esc(map[k][key]) + "</td>"; }).join("") + "</tr>";
      }).join("");
    }).catch(function () {
      monthTable.innerHTML = '<tr><td colspan="7">Der Gebetskalender konnte gerade nicht geladen werden. <a href="' + IGMG_PAGE + '" rel="noopener">Zum Gebetskalender der IGMG</a></td></tr>';
    });
  }

  /* ---------- Freitagsgebet ---------- */
  if (CFG.jumua) {
    var summer = isSummerTime();
    document.querySelectorAll("[data-jumua-time]").forEach(function (el) {
      el.textContent = summer ? CFG.jumua.summer : CFG.jumua.winter;
      if (!CFG.jumua.confirmed) el.classList.add("todo");
    });
    document.querySelectorAll("[data-jumua-season]").forEach(function (el) { el.textContent = summer ? "Sommerzeit" : "Winterzeit"; });
    document.querySelectorAll("[data-jumua-winter]").forEach(function (el) { el.textContent = CFG.jumua.winter; });
    document.querySelectorAll("[data-jumua-summer]").forEach(function (el) { el.textContent = CFG.jumua.summer; });
  }

  /* ---------- Aktuelles ---------- */
  var todayIso = (function () { var p = nowParts(); return iso(p.y, p.m, p.d); })();
  var news = (Array.isArray(CFG.news) ? CFG.news : []).filter(function (x) { return !x.until || x.until >= todayIso; });

  var newsEl = document.querySelector("[data-news]");
  if (newsEl) {
    var limit = parseInt(newsEl.getAttribute("data-limit") || "99", 10);
    var items = news.slice(0, limit);
    newsEl.innerHTML = items.length ? items.map(function (x) {
      var p = x.date.split("-"), date = noonUTC(+p[0], +p[1], +p[2]);
      return '<li><div><span class="d">' + (+p[2]) + '</span><span class="m">' + esc(fmt(date, "de-DE", { month: "short" }).replace(".", "")) + " " + p[0] +
        "</span>" + (x.tag ? '<span class="tag">' + esc(x.tag) + "</span>" : "") + "</div><div><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></div></li>";
    }).join("") : '<li><div></div><div><p>Gerade stehen keine besonderen Termine an.</p></div></li>';
  }

  var miniNews = document.querySelector("[data-mini-news]");
  if (miniNews) {
    var upcoming = news.filter(function (x) { return x.date > todayIso; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; })[0] || news[0];
    if (upcoming) {
      var pp = upcoming.date.split("-"), dd = noonUTC(+pp[0], +pp[1], +pp[2]);
      miniNews.querySelector(".mini-head").textContent = fmt(dd, "de-DE", { weekday: "long" }) + " · " + fmt(dd, "de-DE", { month: "long", year: "numeric" });
      miniNews.querySelector(".mini-big").textContent = (+pp[2]);
      miniNews.querySelector(".mini-text").textContent = upcoming.title;
    } else {
      miniNews.remove();
    }
  }

  /* ---------- Spendenkonto ---------- */
  var bank = document.querySelector("[data-bank]");
  if (bank && CFG.donation) {
    var D = CFG.donation;
    bank.querySelectorAll("[data-field]").forEach(function (el) { var v = D[el.getAttribute("data-field")]; if (v) el.textContent = v; });
    var prog = document.querySelector("[data-progress]");
    if (prog) {
      if (D.goal > 0) {
        var pct = Math.min(100, Math.round(D.raised / D.goal * 100));
        prog.querySelector(".progress > span").style.width = pct + "%";
        prog.querySelector("[data-progress-text]").textContent = D.raised.toLocaleString("de-DE") + " € von " + D.goal.toLocaleString("de-DE") + " € gesammelt (" + pct + " %)";
      } else {
        prog.hidden = true;
      }
    }
  }
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var src = document.getElementById(btn.getAttribute("data-copy"));
      if (!src || !navigator.clipboard) return;
      navigator.clipboard.writeText(src.textContent.trim()).then(function () {
        var old = btn.textContent; btn.textContent = "Kopiert";
        setTimeout(function () { btn.textContent = old; }, 1600);
      });
    });
  });

  /* ---------- Anfrageformulare: öffnen das E-Mail-Programm, nichts wird gespeichert ---------- */
  document.querySelectorAll("form[data-mailto]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.type === "checkbox" || el.type === "submit" || !el.value) return;
        var label = form.querySelector('label[for="' + el.id + '"]');
        lines.push((label ? label.textContent.replace("*", "").trim() : el.name) + ": " + el.value);
      });
      window.location.href = "mailto:" + form.getAttribute("data-mailto") +
        "?subject=" + encodeURIComponent(form.getAttribute("data-subject") || "Anfrage über die Website") +
        "&body=" + encodeURIComponent(lines.join("\n"));
      var ok = form.querySelector("[data-success]");
      if (ok) ok.hidden = false;
    });
  });
})();
