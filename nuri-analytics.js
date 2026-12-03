/* Nuri: Google Analytics 4 with a cookie consent banner.
   Analytics cookies stay off until a visitor clicks Accept.
   The choice is remembered in this browser. */
(function () {
  var GA_ID = 'G-DLGG317J06';
  var KEY = 'nuri_cookie_consent';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  var choice = getChoice();
  gtag('consent', 'default', {
    analytics_storage: choice === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  gtag('js', new Date());
  gtag('config', GA_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function trackAppStoreClicks() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="apps.apple.com"]');
      if (!a) return;
      var where = a.closest('header') ? 'nav' :
                  a.closest('.hero') ? 'hero' :
                  a.closest('.final-cta') ? 'final_cta' : 'other';
      gtag('event', 'app_store_click', {
        link_location: where,
        page_path: location.pathname,
        link_url: a.href
      });
    });
  }

  function showBanner() {
    var css = document.createElement('style');
    css.textContent =
      '.nuri-cc{position:fixed;left:20px;bottom:20px;z-index:9999;max-width:380px;background:#fffdf8;color:#2b2a25;' +
      'border:1px solid rgba(51,81,63,.15);border-radius:20px;padding:20px 22px;box-shadow:0 18px 40px rgba(28,27,24,.16);' +
      'font:14px/1.5 "DM Sans",system-ui,-apple-system,sans-serif}' +
      '.nuri-cc p{margin:0 0 14px}.nuri-cc a{color:#33513f;text-decoration:underline}' +
      '.nuri-cc-btns{display:flex;gap:10px}' +
      '.nuri-cc button{flex:1;border-radius:999px;padding:10px 16px;font:600 14px "DM Sans",system-ui,sans-serif;cursor:pointer}' +
      '.nuri-cc .acc{background:#23422f;color:#fff;border:1px solid #23422f}' +
      '.nuri-cc .dec{background:transparent;color:#23422f;border:1px solid rgba(35,66,47,.35)}' +
      '@media(max-width:560px){.nuri-cc{left:12px;right:12px;bottom:12px;max-width:none}}';
    document.head.appendChild(css);

    var box = document.createElement('div');
    box.className = 'nuri-cc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie preferences');
    box.innerHTML =
      '<p>We use cookies to understand how people find and use our site, so we can make it better. ' +
      '<a href="/privacy">Privacy policy</a></p>' +
      '<div class="nuri-cc-btns"><button type="button" class="dec">Decline</button>' +
      '<button type="button" class="acc">Accept</button></div>';
    document.body.appendChild(box);

    box.querySelector('.acc').addEventListener('click', function () {
      setChoice('granted');
      gtag('consent', 'update', { analytics_storage: 'granted' });
      box.remove();
    });
    box.querySelector('.dec').addEventListener('click', function () {
      setChoice('denied');
      box.remove();
    });
  }

  function init() {
    trackAppStoreClicks();
    if (!getChoice()) showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
