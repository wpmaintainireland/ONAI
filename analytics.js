// Google Analytics 4 with a cookie consent banner.
// Nothing is loaded from Google until the visitor clicks "Accept".
// The choice is stored in localStorage under "onai-consent" ("granted" or "denied").
// Any element with data-cookie-settings reopens the banner so visitors can change their mind.
(function () {
  var GA_ID = "G-K7T0GKZXT4";
  var KEY = "onai-consent";
  var loaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* private mode: choice lasts this page only */ }
  }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "granted"
    });
    gtag("js", new Date());
    gtag("config", GA_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  function clearGaCookies() {
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") === 0) {
        var host = location.hostname.replace(/^www\./, "");
        document.cookie = name + "=; Max-Age=0; path=/";
        document.cookie = name + "=; Max-Age=0; path=/; domain=." + host;
      }
    });
  }

  var css =
    ".cc-banner{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:1000;max-width:560px;margin:0 auto;" +
    "background:#051D43;color:#fff;border-radius:14px;padding:1.1rem 1.25rem;box-shadow:0 10px 30px rgba(0,0,0,.25);" +
    "font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}" +
    ".cc-banner p{margin:0 0 .85rem}" +
    ".cc-banner a{color:#00C3E7}" +
    ".cc-actions{display:flex;gap:.6rem;flex-wrap:wrap}" +
    ".cc-btn{font:inherit;font-weight:600;border-radius:999px;padding:.55rem 1.2rem;cursor:pointer;border:2px solid #00C3E7}" +
    ".cc-accept{background:#00C3E7;color:#051D43}" +
    ".cc-reject{background:transparent;color:#fff}" +
    ".cc-btn:focus-visible{outline:3px solid #fff;outline-offset:2px}";

  var banner = null;

  function hideBanner() {
    if (banner) { banner.remove(); banner = null; }
  }

  function showBanner() {
    if (banner) return;
    if (!document.getElementById("cc-style")) {
      var style = document.createElement("style");
      style.id = "cc-style";
      style.textContent = css;
      document.head.appendChild(style);
    }
    banner = document.createElement("div");
    banner.className = "cc-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.innerHTML =
      "<p>We use Google Analytics cookies to see how visitors use this site, so we can improve it. " +
      "They are only set if you accept. <a href=\"/privacy\">Privacy policy</a></p>" +
      "<div class=\"cc-actions\">" +
      "<button type=\"button\" class=\"cc-btn cc-accept\">Accept</button>" +
      "<button type=\"button\" class=\"cc-btn cc-reject\">Reject</button>" +
      "</div>";
    banner.querySelector(".cc-accept").addEventListener("click", function () {
      saveChoice("granted");
      hideBanner();
      loadAnalytics();
    });
    banner.querySelector(".cc-reject").addEventListener("click", function () {
      var wasLoaded = loaded;
      saveChoice("denied");
      hideBanner();
      clearGaCookies();
      if (wasLoaded) location.reload(); // stop the already-running GA script
    });
    document.body.appendChild(banner);
  }

  function init() {
    var choice = getChoice();
    if (choice === "granted") loadAnalytics();
    else if (choice !== "denied") showBanner();

    document.addEventListener("click", function (e) {
      var link = e.target.closest && e.target.closest("[data-cookie-settings]");
      if (link) { e.preventDefault(); showBanner(); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
