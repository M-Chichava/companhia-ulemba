// Applies the saved (or system) theme before first paint to avoid a flash.
// External file (not inline) so it works with a strict Content-Security-Policy.
(function () {
  try {
    var saved = localStorage.getItem('ulemba.theme');
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {
    /* storage unavailable: keep light */
  }
})();
