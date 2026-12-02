(function () {
  var base = document.documentElement.getAttribute('data-base') || '/';
  if (base.charAt(base.length - 1) !== '/') base += '/';
  var target = window.location.pathname + window.location.search + window.location.hash;
  try {
    window.sessionStorage.setItem('fdm_spa_redirect', target);
  } catch (e) {}
  window.location.replace(base);
})();
