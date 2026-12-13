/* Teams-In helper for game pages (loaded by every game and teaching tool).
   1) When a page is opened on its own (for example from Google search), shows a
      small "More free games on Teams-In" link. Inside the Teams-In player it is hidden.
   2) After a game or practice round ends, shows a friendly "Buy me a coffee"
      (Ko-fi) card. Rules: at most once every 10 minutes, "Maybe later" hides it
      for 30 minutes, and after someone clicks Ko-fi it stays hidden for 30 days.
   Add this line before </head> in new games:
     <script src="teamsin.js" defer></script>                                   */
(function () {
  "use strict";

  /* ---------- settings you can change ---------- */
  var KOFI_URL = "https://ko-fi.com/M6Q82CBTY6";
  var KOFI_IMG = "https://storage.ko-fi.com/cdn/kofi6.png?v=6";
  var MIN_GAP_MIN = 10;        // minutes between two pop-ups
  var LATER_MIN = 30;          // "Maybe later" hides it for this long
  var THANKS_DAYS = 30;        // after a Ko-fi click, hide for this many days
  var FALLBACK_MIN = 4;        // games with no end screen: show after this many minutes of play

  var inFrame = true;
  try { inFrame = window.top !== window.self; } catch (e) {}
  var file = (location.pathname.split("/").pop() || "").toLowerCase();
  var tab = /^com1/.test(file) ? "arcade" : /^com2/.test(file) ? "board" : /^com3/.test(file) ? "tools" : "";

  function visible(el) { return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)); }
  function onReady(fn) { if (document.body) fn(); else document.addEventListener("DOMContentLoaded", fn); }
  function get(k) { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } }
  function set(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  var FONT = "system-ui,-apple-system,Segoe UI,Roboto,sans-serif";

  /* ---------- 1) "More free games" link (only when opened on its own) ---------- */
  function badge() {
    if (inFrame) return;
    try { if (sessionStorage.getItem("teamsin_hide_badge")) return; } catch (e) {}
    var label = tab === "tools" ? "More free teaching tools" : "More free games";
    var wrap = document.createElement("div");
    wrap.setAttribute("role", "navigation");
    wrap.setAttribute("aria-label", "Teams-In");
    wrap.style.cssText = "position:fixed;left:10px;bottom:10px;z-index:2147483000;display:flex;align-items:center;gap:2px;" +
      "font:600 13px/1 " + FONT + ";border-radius:999px;background:rgba(16,19,26,.92);border:1px solid rgba(232,194,106,.55);" +
      "box-shadow:0 6px 18px rgba(0,0,0,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)";
    var a = document.createElement("a");
    a.href = "/" + (tab ? "#" + tab : "");
    a.textContent = "🎮 " + label + " on Teams-In";
    a.style.cssText = "color:#f7e7b4;text-decoration:none;padding:9px 6px 9px 13px;white-space:nowrap";
    var x = document.createElement("button");
    x.type = "button"; x.setAttribute("aria-label", "Hide"); x.textContent = "×";
    x.style.cssText = "border:0;background:transparent;color:#9aa3b2;font:700 16px/1 " + FONT + ";padding:6px 11px 7px 4px;cursor:pointer";
    x.onclick = function () { wrap.remove(); try { sessionStorage.setItem("teamsin_hide_badge", "1"); } catch (e) {} };
    wrap.appendChild(a); wrap.appendChild(x);
    document.body.appendChild(wrap);
  }

  /* ---------- 2) Ko-fi "buy me a coffee" card after playing ---------- */
  var card = null, shownThisPage = false, timer = 0;
  function allowed() {
    var now = Date.now();
    if (now < get("teamsin_kofi_quiet_until")) return false;
    if (now - get("teamsin_kofi_last") < MIN_GAP_MIN * 60000) return false;
    return true;
  }
  function hide(quietMs) {
    if (quietMs) set("teamsin_kofi_quiet_until", Date.now() + quietMs);
    if (!card) return;
    var c = card; card = null;
    c.style.opacity = "0"; c.style.transform = "translate(-50%,24px)";
    setTimeout(function () { c.remove(); }, 300);
  }
  function show(force) {
    if (card || (!force && (shownThisPage || !allowed()))) return;
    shownThisPage = true;
    set("teamsin_kofi_last", Date.now());
    var label = tab === "tools" ? "teaching tools" : "games";
    card = document.createElement("div");
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-label", "Support Teams-In");
    card.style.cssText = "position:fixed;left:50%;bottom:14px;z-index:2147483001;width:min(360px,calc(100% - 20px));box-sizing:border-box;" +
      "transform:translate(-50%,24px);opacity:0;transition:opacity .35s ease,transform .35s cubic-bezier(.2,.9,.3,1.2);" +
      "background:linear-gradient(180deg,#1c2230,#12161f);border:1px solid rgba(232,194,106,.6);border-radius:16px;" +
      "box-shadow:0 14px 40px rgba(0,0,0,.55);padding:14px 14px 12px;color:#eef1f6;font:14px/1.45 " + FONT + ";text-align:center";
    card.innerHTML =
      '<button type="button" data-k="x" aria-label="Close" style="position:absolute;top:6px;right:8px;border:0;background:transparent;color:#9aa3b2;font:700 20px/1 ' + FONT + ';cursor:pointer;padding:4px 6px">×</button>' +
      '<div style="font-size:26px;line-height:1;margin-bottom:4px">☕</div>' +
      '<div style="font-weight:800;font-size:15px;color:#f7e7b4;margin-bottom:4px">Enjoying Teams-In?</div>' +
      '<div style="color:#cfd6df;font-size:13.5px;margin:0 6px 10px">All ' + label + ' here are free. If you would like to help keep them coming, you can buy me a coffee!</div>' +
      '<a data-k="kofi" href="' + KOFI_URL + '" target="_blank" rel="noopener noreferrer" style="display:inline-block">' +
      '<img height="36" style="border:0;height:36px;display:block" src="' + KOFI_IMG + '" alt="Buy Me a Coffee at ko-fi.com"></a>' +
      '<div><button type="button" data-k="later" style="margin-top:8px;border:0;background:transparent;color:#9aa3b2;font:600 12.5px ' + FONT + ';cursor:pointer;text-decoration:underline">Maybe later</button></div>';
    card.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-k]") : null;
      if (!t) return;
      var k = t.getAttribute("data-k");
      if (k === "kofi") { setTimeout(function () { hide(THANKS_DAYS * 864e5); }, 150); }
      else if (k === "later") hide(LATER_MIN * 60000);
      else hide(0);
    });
    document.body.appendChild(card);
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      if (card) { card.style.opacity = "1"; card.style.transform = "translate(-50%,0)"; }
    }); });
    document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { hide(0); document.removeEventListener("keydown", esc); } });
  }
  function soon() { clearTimeout(timer); timer = setTimeout(function () { show(false); }, 1200); }

  function watchEndScreens() {
    // a) Teams-In games and tools: the result window (#overlay) opens at the end of a round.
    var ov = document.getElementById("overlay");
    if (ov && window.MutationObserver) {
      new MutationObserver(function () { if (!ov.hidden && visible(ov)) soon(); })
        .observe(ov, { attributes: true, attributeFilter: ["hidden", "class", "style"] });
    }
    // b) Other games: watch for a visible "Game over" / "Play again" message.
    var END = /\b(game ?over|play again|you (win|won|lose|lost)|well done|final score|try again)\b/i;
    var SEL = "button,h1,h2,h3,[role=dialog],.gameover,.game-over,.result,.results", start = Date.now(), seen = [];
    var isEnd = function (el) {
      return visible(el) && END.test(el.textContent || "") && (el.textContent || "").length <= 160 &&
        !(el.closest && el.closest("[aria-label='Support Teams-In'],[aria-label='Teams-In']"));
    };
    // ignore messages that are already on screen when the page opens
    Array.prototype.forEach.call(document.querySelectorAll(SEL), function (el) { if (isEnd(el)) seen.push(el); });
    var check = function () {
      if (card || shownThisPage || Date.now() - start < 20000) return;
      var els = document.querySelectorAll(SEL);
      for (var i = 0; i < els.length && i < 400; i++) {
        if (seen.indexOf(els[i]) < 0 && isEnd(els[i])) { soon(); return; }
      }
    };
    if (window.MutationObserver) {
      var pending = 0;
      new MutationObserver(function () { if (!pending) pending = setTimeout(function () { pending = 0; check(); }, 400); })
        .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["hidden", "class", "style"] });
    }
    // c) Fallback: after a few minutes of actual play (page visible + recent input).
    var played = 0, lastInput = Date.now();
    ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
      window.addEventListener(ev, function () { lastInput = Date.now(); }, { passive: true, capture: true });
    });
    setInterval(function () {
      if (document.hidden || Date.now() - lastInput > 60000) return;
      played += 5;
      if (played >= FALLBACK_MIN * 60) { played = -1e9; show(false); }
    }, 5000);
  }

  window.teamsinKofi = { show: function () { show(true); }, hide: function () { hide(0); } };
  onReady(function () { badge(); watchEndScreens(); });
})();
