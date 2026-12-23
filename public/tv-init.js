// Runs before the page is drawn. Written in old-style JavaScript on purpose: it has to run
// on TV browsers that are many years behind.
//
//  1. Marks TV screens with the class "tv" on <html>; src/tv.css applies only there.
//     Add ?tv=1 to any address to switch TV mode on (for a computer or stick plugged
//     into a TV, which cannot be detected), ?tv=0 to switch it off. The choice is kept.
//  2. Gives TVs with older browsers a stylesheet they can read. Without it they show
//     a blank-looking, unstyled page.
(function () {
  var doc = document.documentElement;
  var ua = navigator.userAgent || "";

  var forced = null;
  try {
    var q = /[?&]tv=(0|1)\b/.exec(location.search);
    if (q) localStorage.setItem("tv-mode", q[1]);
    forced = q ? q[1] : localStorage.getItem("tv-mode");
  } catch (e) { /* storage blocked: the address parameter still works below */ }
  if (forced === null) {
    var m = /[?&]tv=(0|1)\b/.exec(location.search);
    if (m) forced = m[1];
  }

  var tvBrowser = /smart-?tv|web0s|webos.{0,3}tv|netcast|hbbtv|bravia|viera|aquos|appletv|apple tv|googletv|google tv|android ?tv|crkey|philipstv|vidaa|hisense|titanos|roku|\bAFT[A-Z]{1,5}\b|tizen.*\btv\b|\btv safari/i.test(ua) ||
    // Android TV browsers that do not say so: Android, not a phone, and no touch or mouse
    (/android/i.test(ua) && !/mobile/i.test(ua) && !!window.matchMedia && matchMedia("(pointer: none)").matches);
  var hugeScreen = window.innerWidth >= 3000; // 4K shown without scaling: everything is tiny

  if (forced === "1" || (forced !== "0" && (tvBrowser || hugeScreen))) {
    doc.className += " tv";
    // Android and Google TVs often report a screen only 960px wide, which would give them
    // the tablet layout. Ask for the full-width layout instead, scaled to fit the screen.
    var viewport = document.querySelector('meta[name="viewport"]');
    if (viewport && window.innerWidth < 1100 && window.innerWidth > window.innerHeight) {
      viewport.setAttribute("content", "width=1920");
    }
    // Icons have fixed pixel sizes: scale them with the text (the page size is 1.25% of the width)
    var setZoom = function () {
      doc.style.setProperty("--tv-zoom", String(Math.min(Math.max(window.innerWidth * 0.0125, 12), 48) / 16));
    };
    setZoom();
    window.addEventListener("resize", setZoom);
  }

  var me = document.currentScript;
  var isTv = /\btv\b/.test(doc.className);

  // TV copy of the laptop layout rules, for TVs that report a screen under 1024px wide
  var tvCss = me && me.getAttribute("data-tv-css");
  if (isTv && tvCss) {
    var tvLink = document.createElement("link");
    tvLink.rel = "stylesheet";
    tvLink.href = tvCss;
    document.head.appendChild(tvLink);
  }

  // Older browsers cannot read the modern stylesheet (cascade layers, oklch colours)
  var modern = window.CSS && CSS.supports && CSS.supports("color", "oklch(50% 0.1 200)") && window.CSSLayerBlockRule;
  var legacy = me && me.getAttribute("data-legacy-css");
  // TVs only: phones and computers are left exactly as they were
  if (!modern && legacy && isTv) {
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = legacy;
    document.head.appendChild(link);
  }
})();
