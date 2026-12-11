// Visitor analytics: self-hosted Matomo at t.m.julep.io, site 2. Beyond page
// views it records time on page (heartbeat), outlinks and downloads, and
// uncaught JavaScript errors. The 404 page sets data-page="404" on this
// script's tag, so missing pages are titled with their path and referrer and
// group in the Page Titles report. The tracker loads async under paths the
// common blocklists do not list.
(function () {
  var script = document.currentScript;
  var _paq = window._paq = window._paq || [];
  if (script && script.dataset.page === "404") {
    _paq.push(["setDocumentTitle", "404/URL = " + encodeURIComponent(location.pathname + location.search) + "/From = " + encodeURIComponent(document.referrer)]);
  }
  _paq.push(["setDomains", ["*.julep.io"]]);
  _paq.push(["setCookieDomain", "*.julep.io"]);
  _paq.push(["enableJSErrorTracking"]);
  _paq.push(["enableHeartBeatTimer"]);
  _paq.push(["trackPageView"]);
  _paq.push(["enableLinkTracking"]);
  var u = "https://t.m.julep.io/";
  _paq.push(["setTrackerUrl", u + "c"]);
  _paq.push(["setSiteId", "2"]);
  var g = document.createElement("script");
  g.async = true;
  g.src = u + "js/c.js";
  document.head.appendChild(g);
})();
