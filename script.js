(function () {
  var KEY = 'lang';
  var buttons = document.querySelectorAll('[data-lang]');
  var texts = document.querySelectorAll('[data-lang-text]');

  function set(lang) {
    document.documentElement.lang = lang;
    texts.forEach(function (el) { el.hidden = el.dataset.langText !== lang; });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { set(b.dataset.lang); });
  });

  var saved;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var initial = saved || ((navigator.language || 'en').slice(0, 2) === 'fr' ? 'fr' : 'en');
  if (initial !== 'en') set(initial);
})();
