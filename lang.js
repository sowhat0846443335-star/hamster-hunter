// TH / EN switch. Order: ?lang= in the URL, then the saved choice, then Thai.
(function () {
  var root = document.documentElement;
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('hb-lang'); } catch (e) {}
  var lang = q === 'en' || q === 'th' ? q : saved === 'en' ? 'en' : 'th';

  function apply(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    var btn = document.getElementById('lang-btn');
    if (btn) {
      btn.textContent = l === 'th' ? 'EN' : 'ไทย';
      btn.setAttribute('aria-label', l === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย');
    }
    try { localStorage.setItem('hb-lang', l); } catch (e) {}
  }

  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-lang'));
    var btn = document.getElementById('lang-btn');
    if (btn) btn.addEventListener('click', function () {
      apply(root.getAttribute('data-lang') === 'th' ? 'en' : 'th');
    });
  });
})();
