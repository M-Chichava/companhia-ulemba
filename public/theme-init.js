// Applies the saved theme before first paint to avoid a flash. Light is the default:
// dark mode only when the visitor chose it with the theme toggle.
// External file (not inline) so it works with a strict Content-Security-Policy.
(function () {
  try {
    if (localStorage.getItem('ulemba.theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    /* storage unavailable: keep light */
  }
})();
