// 화면 밝기(G-1): 자동(컴퓨터 설정 따라)·밝게·어둡게. 그리기 전에 읽어야 밝은 화면이 번쩍이지 않아서 머리에서 바로 부른다(모듈 아님).
(function () {
  var KEY = 'coding-lab-theme', mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function pick() { try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : 'auto'; } catch (e) { return 'auto'; } }
  function apply() {
    var p = pick(), dark = p === 'dark' || (p === 'auto' && !!(mq && mq.matches));
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#0b1626' : '#142e59';
    try { document.dispatchEvent(new CustomEvent('themechange', { detail: dark ? 'dark' : 'light' })); } catch (e) {}
  }
  apply();
  // 글자 크기·줄 간격(F-3): 그리기 전에 붙인다
  try { var vw = JSON.parse(localStorage.getItem('coding-lab-view') || '{}') || {}, root = document.documentElement;
    root.dataset.ui = String(vw.ui >= 0 && vw.ui <= 3 ? vw.ui : 1); root.dataset.code = String(vw.code >= 0 && vw.code <= 3 ? vw.code : 1); if (vw.wide) root.dataset.wide = '1'; } catch (e) {}
  if (mq && mq.addEventListener) mq.addEventListener('change', apply);
  window.codingTheme = { get: pick, dark: function () { return document.documentElement.dataset.theme === 'dark'; },
    set: function (v) { try { if (v === 'auto') localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch (e) {} apply(); } };
  document.addEventListener('DOMContentLoaded', function () {
    var s = document.getElementById('themeSel'); if (!s) return;
    s.value = pick(); s.onchange = function () { window.codingTheme.set(s.value); };
  });
})();
