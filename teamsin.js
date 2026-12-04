/* Teams-In helper for game pages.
   When a game page is opened on its own (for example from Google search),
   shows a small "More free games on Teams-In" link so visitors can find
   the rest of the site. Inside the Teams-In player it does nothing.
   Add this line before </head> in new games (optional):
     <script src="teamsin.js" defer></script>                            */
(function () {
  "use strict";
  try { if (window.top !== window.self) return; } catch (e) { return; }
  try { if (sessionStorage.getItem("teamsin_hide_badge")) return; } catch (e) {}

  var file = (location.pathname.split("/").pop() || "").toLowerCase();
  var tab = /^com1/.test(file) ? "arcade" : /^com2/.test(file) ? "board" : /^com3/.test(file) ? "tools" : "";
  var label = tab === "tools" ? "More free teaching tools" : "More free games";

  var wrap = document.createElement("div");
  wrap.setAttribute("role", "navigation");
  wrap.setAttribute("aria-label", "Teams-In");
  wrap.style.cssText = "position:fixed;left:10px;bottom:10px;z-index:2147483000;display:flex;align-items:center;gap:2px;" +
    "font:600 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;border-radius:999px;" +
    "background:rgba(16,19,26,.92);border:1px solid rgba(232,194,106,.55);box-shadow:0 6px 18px rgba(0,0,0,.45);" +
    "backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)";

  var a = document.createElement("a");
  a.href = "/" + (tab ? "#" + tab : "");
  a.textContent = "🎮 " + label + " on Teams-In";
  a.style.cssText = "color:#f7e7b4;text-decoration:none;padding:9px 6px 9px 13px;white-space:nowrap";

  var x = document.createElement("button");
  x.type = "button";
  x.setAttribute("aria-label", "Hide");
  x.textContent = "×";
  x.style.cssText = "border:0;background:transparent;color:#9aa3b2;font:700 16px/1 system-ui,sans-serif;padding:6px 11px 7px 4px;cursor:pointer";
  x.onclick = function () { wrap.remove(); try { sessionStorage.setItem("teamsin_hide_badge", "1"); } catch (e) {} };

  wrap.appendChild(a); wrap.appendChild(x);
  function add() { document.body.appendChild(wrap); }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
