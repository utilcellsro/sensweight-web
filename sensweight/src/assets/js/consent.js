/*
 * Cookie consent + Google Analytics 4 (INFRA-808).
 *
 * Nothing is loaded from Google until the visitor clicks "Accept". Until then,
 * and after "Reject", the page makes no request to Google and sets no cookie.
 * This is GA's "basic" consent mode — the tag itself is blocked, not merely
 * told to behave — which is what the EU ePrivacy rules (CZ: zákon 127/2005
 * § 89 odst. 3) require for analytics cookies.
 *
 * The choice is kept in localStorage (not a cookie) and asked again after
 * 12 months. Any element with [data-cookie-settings] reopens the banner, so a
 * visitor can withdraw consent as easily as they gave it (GDPR Art. 7(3));
 * withdrawing deletes the _ga cookies GA had set.
 *
 * Config comes from the banner element itself: <div id="cookie-banner"
 * data-ga-id="G-…">. The same file is inlined in unifiedcloudsensors.com's
 * index_v6.html — keep the two copies in step.
 *
 * Forms report a successful submission with window.ucsTrackLead('<form>'),
 * which is a no-op unless analytics was accepted.
 */
(function () {
  var KEY = 'ucs_analytics_consent';
  var MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
  var banner = document.getElementById('cookie-banner');
  if (!banner) return;
  var GA_ID = banner.getAttribute('data-ga-id');
  var loaded = false;

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && (v.c === 'granted' || v.c === 'denied') && Date.now() - v.t < MAX_AGE_MS) return v.c;
    } catch (e) { /* storage blocked or malformed: treat as no choice yet */ }
    return null;
  }

  function write(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: choice, t: Date.now() })); } catch (e) {}
  }

  function loadGA() {
    if (loaded || !GA_ID) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  // _ga / _ga_<stream> are set on the registrable domain (e.g. .sensweight.com),
  // so try every parent domain of the current host.
  function clearGACookies() {
    var parts = location.hostname.split('.');
    var names = document.cookie.split(';')
      .map(function (c) { return c.split('=')[0].trim(); })
      .filter(function (n) { return n === '_ga' || n.indexOf('_ga_') === 0 || n === '_gid'; });
    names.forEach(function (name) {
      for (var i = 0; i < parts.length - 1; i++) {
        var domain = parts.slice(i).join('.');
        document.cookie = name + '=; Max-Age=0; path=/; domain=.' + domain;
      }
      document.cookie = name + '=; Max-Age=0; path=/';
    });
  }

  function show() { banner.hidden = false; }
  function hide() { banner.hidden = true; }

  function decide(choice) {
    var before = read();
    write(choice);
    hide();
    if (choice === 'granted') {
      loadGA();
    } else if (before === 'granted' || loaded) {
      // Stop the running tag from writing its cookies back before the reload.
      if (loaded) window.gtag('consent', 'update', { analytics_storage: 'denied' });
      clearGACookies();
      // gtag.js is already running in this page and cannot be unloaded.
      location.reload();
    }
  }

  window.ucsTrackLead = function (formName) {
    if (loaded && window.gtag) window.gtag('event', 'generate_lead', { form_name: formName });
  };

  banner.querySelector('[data-consent="accept"]').addEventListener('click', function () { decide('granted'); });
  banner.querySelector('[data-consent="reject"]').addEventListener('click', function () { decide('denied'); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); show(); }
  });

  var choice = read();
  if (choice === 'granted') loadGA();
  else if (choice === null) show();
  // Link target for pages without the banner (unifiedcloudsensors.com's privacy page).
  if (location.hash === '#cookie-settings') show();
})();
