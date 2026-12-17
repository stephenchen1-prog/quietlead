// QuietLead lightweight measurement layer.
// No PII. No outbound request until a GA4 measurement ID is configured.
(function () {
  var cfg = window.QUIETLEAD_ANALYTICS || {};
  var id = String(cfg.ga4Id || "").trim();

  window.dataLayer = window.dataLayer || [];

  if (id) {
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(script);
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, {
      send_page_view: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
  }

  function clean(value) {
    return String(value || "").replace(/[^A-Za-z0-9._-]/g, "").slice(0, 60);
  }

  var q = new URLSearchParams(location.search);
  var utm = {
    utm_source: clean(q.get("utm_source")),
    utm_medium: clean(q.get("utm_medium")),
    utm_campaign: clean(q.get("utm_campaign"))
  };
  Object.keys(utm).forEach(function (key) {
    if (!utm[key]) delete utm[key];
  });

  var experiment = window.QUIETLEAD_EXPERIMENT || {};

  window.quietleadTrack = function (name, params) {
    var payload = Object.assign({ page_path: location.pathname }, utm, params || {});
    if (experiment.name && experiment.variant) {
      payload.experiment = clean(experiment.name);
      payload.variant = clean(experiment.variant);
    }
    window.dataLayer.push(Object.assign({ event: name }, payload));
    if (typeof window.gtag === "function") window.gtag("event", name, payload);
  };

  window.quietleadTrack("view_product");

  document.addEventListener("click", function (event) {
    var target = event.target && event.target.closest ? event.target.closest("[data-checkout]") : null;
    if (!target) return;
    window.quietleadTrack("click_checkout");
  });
})();
