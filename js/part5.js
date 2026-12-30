/* Part 5：スピード練習と「型あて」 */
const Part5 = (() => {
  const byId = (id) => window.P5.find((q) => q.id === id);
  const PREPS = ['for', 'to', 'with', 'on', 'at', 'in', 'of', 'by', 'from', 'against', 'until', 'since', 'during', 'while'];

  function pick(mode, type, n) {
    let pool = window.P5.slice();
    if (type && type !== 'all') pool = pool.filter((q) => q.t === type);
    const limit = Store.settings().p5sec * 1000;
    if (mode === 'review') {
      pool = pool.filter((q) => Store.isDue(q.id)).sort((a, b) => Store.rec(a.id).due - Store.rec(b.id).due);
      return pool.slice(0, n);
    }
    if (mode === 'weak') {
      pool = pool.filter((q) => { const r = Store.rec(q.id); const t = Store.avgMs(q.id); return r && (r.ng > 0 || (t != null && t > limit)); });
    }
    // まだ解いていない問題 → 正答率の低い問題 の順。同じくらいなら順番をばらす
    const score = (q) => { const r = Store.rec(q.id); return r ? 1 + r.ok / r.n + r.n * 0.05 + Math.random() * 0.3 : Math.random(); };
    return U.shuffle(pool).sort((a, b) => score(a) - score(b)).slice(0, n);
  }

  function dueCount() { return window.P5.filter((q) => Store.isDue(q.id)).length; }

  /* ---------- 開始画面 ---------- */
  let opt = { mode: 'auto', type: 'all', n: 10 };
  function start(params) {
    if (params && params.get('mode')) opt.mode = params.get('mode');
    const due = dueCount();
    const types = [['all', 'すべて']].concat(Object.entries(U.P5_TYPES));
    App.render(`
      <h1>Part 5 スピード練習</h1>
      <p class="sub">1問 ${Store.settings().p5sec} 秒が目安。答えるとすぐに解説と「見る場所」が出ます。</p>
      <div class="card">
        <h3>出し方</h3>
        <div class="chips" id="mode">
          ${[['auto', 'おすすめ（未出題・苦手から）'], ['review', `復習（${due}問）`], ['weak', '苦手・遅い問題']].map(([k, l]) => `<button class="chip ${opt.mode === k ? 'on' : ''}" data-k="${k}">${l}</button>`).join('')}
        </div>
        <h3>型</h3>
        <div class="chips" id="type">
          ${types.map(([k, l]) => `<button class="chip ${opt.type === k ? 'on' : ''}" data-k="${k}">${l}</button>`).join('')}
        </div>
        <h3>問題数</h3>
        <div class="chips" id="num">
          ${[5, 10, 20].map((k) => `<button class="chip ${opt.n === k ? 'on' : ''}" data-k="${k}">${k}問</button>`).join('')}
        </div>
        <p class="sub small" id="avail"></p>
        <button class="btn block" id="go">はじめる</button>
      </div>
      <a class="tile accent" href="#/p5type"><b>型あて（3秒）</b><span>選択肢だけを見て、問題の型を当てる練習。速く解くための第一歩。</span></a>
    `);
    const upd = () => {
      const n = pick(opt.mode, opt.type, 999).length;
      U.$('#avail').textContent = `この条件で出せる問題：${n}問`;
      U.$('#go').disabled = n === 0;
    };
    const bind = (sel, key, num) => U.$$(`#${sel} .chip`).forEach((b) => b.onclick = () => {
      opt[key] = num ? Number(b.dataset.k) : b.dataset.k;
      U.$$(`#${sel} .chip`).forEach((x) => x.classList.toggle('on', x === b));
      upd();
    });
    bind('mode', 'mode'); bind('type', 'type'); bind('num', 'n', true);
    upd();
    U.$('#go').onclick = () => run(pick(opt.mode, opt.type, opt.n));
  }

  /* ---------- 練習 ---------- */
  let S = null;
  function run(list) {
    if (!list.length) { App.toast('出せる問題がありません'); return; }
    S = { list, i: 0, results: [], t0: 0 };
    show();
  }

  function show() {
    const q = S.list[S.i];
    const ord = U.order(q.c);
    const limit = Store.settings().p5sec * 1000;
    App.render(`
      <div class="meta"><span><b>${S.i + 1}</b> / ${S.list.length}</span><span id="clock">0.0 秒</span></div>
      <div class="timer" id="bar"><i></i></div>
      <div class="qtext">${U.sentence(q.q)}</div>
      <div class="choices" id="ch">
        ${ord.map((ci, k) => `<button class="choice" data-ci="${ci}"><span class="lab">(${U.LETTERS[k]})</span><span>${U.esc(q.c[ci])}</span></button>`).join('')}
      </div>
      <div id="fb"></div>
    `);
    S.t0 = performance.now();
    const bar = U.$('#bar'), clock = U.$('#clock');
    App.interval(() => {
      const ms = performance.now() - S.t0;
      bar.firstElementChild.style.width = Math.min(100, (ms / limit) * 100) + '%';
      bar.classList.toggle('over', ms > limit);
      clock.textContent = U.sec(ms) + ' 秒';
    }, 100);
    U.$$('#ch .choice').forEach((b) => b.onclick = () => answer(Number(b.dataset.ci)));
  }

  function answer(ci) {
    const q = S.list[S.i];
    const ms = performance.now() - S.t0;
    App.clearTimers();
    const ok = ci === q.a;
    Store.record(q.id, ok, ms);
    S.results.push({ id: q.id, ok, ms, ci });
    U.$$('#ch .choice').forEach((b) => {
      const c = Number(b.dataset.ci);
      b.disabled = true;
      if (c === q.a) b.classList.add('ok');
      else if (c === ci) b.classList.add('ng');
    });
    U.$('.qtext').innerHTML = U.sentence(q.q, { key: q.key, fill: q.c[q.a] });
    const last = S.i === S.list.length - 1;
    U.$('#fb').innerHTML = feedbackHTML(q, ok, ms) +
      `<div class="row end" style="margin-top:12px"><button class="btn" id="next">${last ? '結果を見る' : '次へ'}</button></div>`;
    U.$('#next').onclick = () => { if (last) summary(); else { S.i++; show(); } };
    U.$('#next').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function feedbackHTML(q, ok, ms) {
    const limit = Store.settings().p5sec * 1000;
    const tip = window.P5_TIPS[q.t];
    return `<div class="feedback ${ok ? 'ok' : 'ng'}">
      <div class="row between"><span class="verdict ${ok ? 'ok' : 'ng'}">${ok ? '正解' : '不正解'}</span>
      ${ms != null ? `<span class="small">${U.sec(ms)} 秒 ${ms > limit ? '<span class="tag slow">時間オーバー</span>' : ''}</span>` : ''}</div>
      <p><span class="tag">${U.P5_TYPES[q.t]}</span> 正解：<b>${U.esc(q.c[q.a])}</b></p>
      <p>${U.esc(q.ex)}</p>
      <p class="ja">訳：${U.esc(q.ja)}</p>
      ${tip ? `<details class="small"><summary>この型の解き方</summary><div class="tip">${U.esc(tip.how)}<br><b>ひっかけ：</b>${U.esc(tip.trap)}</div></details>` : ''}
    </div>`;
  }

  function summary() {
    const r = S.results;
    const ok = r.filter((x) => x.ok).length;
    const total = r.reduce((s, x) => s + x.ms, 0);
    const limit = Store.settings().p5sec * 1000;
    const slow = r.filter((x) => x.ms > limit).length;
    Store.logSession('p5', r.length, ok, total);
    const wrong = r.filter((x) => !x.ok).map((x) => byId(x.id));
    App.render(`
      <h1>結果</h1>
      <div class="card">
        <div class="row between"><span>正解</span><span class="big">${ok} / ${r.length}</span></div>
        <div class="row between"><span>1問の平均</span><b>${U.sec(total / r.length)} 秒</b></div>
        <div class="row between"><span>${Store.settings().p5sec}秒を超えた問題</span><b>${slow} 問</b></div>
      </div>
      <div class="card">
        <ol class="result-list">
          ${r.map((x) => { const q = byId(x.id); return `<li><span class="${x.ok ? 'ok-t' : 'ng-t'}">${x.ok ? '○' : '×'}</span> ${U.sec(x.ms)}秒 <span class="tag">${U.P5_TYPES[q.t]}</span>${x.ms > limit ? '<span class="tag slow">遅い</span>' : ''}<br><span class="small">${U.sentence(q.q, { fill: q.c[q.a] })}</span></li>`; }).join('')}
        </ol>
      </div>
      <div class="row">
        ${wrong.length ? '<button class="btn" id="retry">間違えた問題をもう一度</button>' : ''}
        <button class="btn ghost" id="more">続けて${S.list.length}問</button>
        <a class="btn ghost" href="#/">ホーム</a>
      </div>
    `);
    if (wrong.length) U.$('#retry').onclick = () => run(U.shuffle(wrong));
    U.$('#more').onclick = () => run(pick(opt.mode, opt.type, S.list.length));
  }

  /* ---------- 型あて ---------- */
  const GROUPS = [
    ['pos', '品詞'], ['verb', '動詞の形'], ['conj', '前置詞・接続詞'], ['pron', '代名詞'],
    ['rel', '関係詞・疑問詞'], ['comp', '比較'], ['vocab', '語彙・語法'],
  ];
  function groupOf(q) {
    if (q.t === 'usage') return q.c.every((c) => PREPS.includes(c.toLowerCase())) ? 'conj' : 'vocab';
    return q.t;
  }
  let T = null;
  function typeQuiz() {
    T = { list: U.shuffle(window.P5).slice(0, 10), i: 0, ok: 0, ms: 0 };
    typeShow();
  }
  function typeShow() {
    const q = T.list[T.i];
    App.render(`
      <h1>型あて</h1>
      <div class="meta"><span><b>${T.i + 1}</b> / ${T.list.length}</span><span id="clock">0.0 秒</span></div>
      <p class="sub">選択肢だけを見て、どの型の問題か選んでください。</p>
      <div class="card qtext" style="text-align:center">${q.c.map((c) => U.esc(c)).join('<br>')}</div>
      <div class="chips" id="g">${GROUPS.map(([k, l]) => `<button class="chip" data-k="${k}">${l}</button>`).join('')}</div>
      <div id="fb"></div>
    `);
    const t0 = performance.now();
    App.interval(() => { U.$('#clock').textContent = U.sec(performance.now() - t0) + ' 秒'; }, 100);
    U.$$('#g .chip').forEach((b) => b.onclick = () => {
      const ms = performance.now() - t0;
      App.clearTimers();
      const g = groupOf(q);
      const ok = b.dataset.k === g;
      T.ok += ok ? 1 : 0; T.ms += ms;
      U.$$('#g .chip').forEach((x) => { x.disabled = true; if (x.dataset.k === g) x.classList.add('on'); });
      const tip = window.P5_TIPS[q.t];
      const last = T.i === T.list.length - 1;
      U.$('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'ng'}">
        <div class="row between"><span class="verdict ${ok ? 'ok' : 'ng'}">${ok ? '正解' : '不正解'}：${GROUPS.find((x) => x[0] === g)[1]}</span><span class="small">${U.sec(ms)} 秒</span></div>
        <p class="small"><b>見分け方：</b>${U.esc(tip.spot)}</p>
        <div class="tip">${U.esc(tip.how)}</div>
        <p class="qtext" style="font-size:16px">${U.sentence(q.q, { key: q.key, fill: q.c[q.a] })}</p>
      </div>
      <div class="row end" style="margin-top:12px"><button class="btn" id="next">${last ? '結果を見る' : '次へ'}</button></div>`;
      U.$('#next').onclick = () => {
        if (!last) { T.i++; typeShow(); return; }
        Store.logSession('p5type', T.list.length, T.ok, T.ms);
        App.render(`<h1>型あての結果</h1>
          <div class="card"><div class="row between"><span>正解</span><span class="big">${T.ok} / ${T.list.length}</span></div>
          <div class="row between"><span>1問の平均</span><b>${U.sec(T.ms / T.list.length)} 秒</b></div></div>
          <p class="sub">3秒以内に型がわかれば、Part 5 の1問20秒はぐっと楽になります。</p>
          <div class="row"><button class="btn" id="again">もう一度</button><a class="btn ghost" href="#/p5">Part 5 練習へ</a></div>`);
        U.$('#again').onclick = typeQuiz;
      };
    });
  }

  return { start, run, typeQuiz, feedbackHTML, dueCount, byId };
})();
