/* 画面の切り替えと共通の処理 */
const App = (() => {
  const VERSION = '1.0.0';
  let timers = [];
  let guardMsg = null;
  let lastHash = location.hash;
  let skipNext = false;

  function clearTimers() { timers.forEach((t) => clearInterval(t)); timers = []; }
  function interval(fn, ms) { const t = setInterval(fn, ms); timers.push(t); return t; }

  function render(html, o = {}) {
    if (!o.keepTimers) clearTimers();
    const main = document.getElementById('app');
    main.classList.toggle('wide', !!o.wide);
    main.innerHTML = html;
  }

  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  // 模試の途中など、画面を離れる前に確認する
  function guard(msg) { guardMsg = msg; }
  window.addEventListener('beforeunload', (e) => { if (guardMsg) { e.preventDefault(); e.returnValue = ''; } });

  function route() {
    if (skipNext) { skipNext = false; return; }
    if (guardMsg && location.hash !== lastHash) {
      if (!window.confirm(guardMsg)) { skipNext = true; location.hash = lastHash; return; }
      guardMsg = null;
    }
    lastHash = location.hash;
    Speech.stop();
    clearTimers();
    window.scrollTo(0, 0);
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = raw.split('?');
    const params = new URLSearchParams(qs || '');
    const seg = path.split('/').filter(Boolean);
    const [a, b] = seg;
    switch (a) {
      case undefined: return Pages.home();
      case 'p5': return Part5.start(params);
      case 'p5type': return Part5.typeQuiz();
      case 'p6': return b ? Reading.play(6, b) : Reading.list(6);
      case 'p7': return b ? Reading.play(7, b) : Reading.list(7, params.get('f'));
      case 'mock': return Mock.start();
      case 'l2': return Listening.part2Start();
      case 'l3': return b ? Listening.play(3, b) : Listening.list(3);
      case 'l4': return b ? Listening.play(4, b) : Listening.list(4);
      case 'guide': return Pages.guide();
      case 'stats': return Pages.stats();
      case 'settings': return Pages.settings();
      default: return Pages.home();
    }
  }

  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', () => {
    route();
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(() => { /* オフライン機能なしでも動く */ });
    }
    // 確認用：?click=セレクタ|セレクタ で順にクリックする（画面の撮影に使う）
    const clicks = new URLSearchParams(location.search).get('click');
    if (clicks) {
      clicks.split('|').reduce((p, sel) => p.then(() => new Promise((r) => setTimeout(() => {
        const el = document.querySelector(sel); if (el) el.click(); r();
      }, 300))), Promise.resolve());
    }
  });

  return { VERSION, render, interval, clearTimers, toast, guard };
})();
