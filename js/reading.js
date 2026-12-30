/* Part 6・Part 7 の練習 */
const Reading = (() => {
  const sets = (part) => (part === 6 ? window.P6 : window.P7);
  const qid = (set, k) => `${set.id}-q${k + 1}`;
  const qType = (set, part, k) => (part === 6 ? set.qs[k].t : set.qs[k].qt);
  const typeLabel = (part, t) => (part === 6 ? U.P6_TYPES[t] : U.P7_TYPES[t]) || t;
  const KIND = { single: '1つの文書', double: '2つの文書', triple: '3つの文書' };
  // 目安時間：Part 6 は1セット2分、Part 7 は1問1分
  const target = (set, part) => (part === 6 ? 120000 : set.qs.length * 60000);

  function stem(set, part, k) {
    if (part === 6) {
      const q = set.qs[k];
      return q.t === 'sentence' ? `空所 (${q.n}) に入る最も適切な文はどれですか。` : `空所 (${q.n}) に入る最も適切な語句はどれですか。`;
    }
    return U.esc(set.qs[k].q).replace(/\n/g, '<br>');
  }

  // 本文の HTML。ev: 色をつける根拠、fills: Part 6 で埋めた答え、cur: いま解いている空所
  function passageHTML(set, part, o = {}) {
    if (part === 6) {
      return `<div class="doc"><div class="doc-label">${U.esc(set.kind)}</div>${U.doc(set.text, { ev: o.ev, fills: o.fills, cur: o.cur })}</div>`;
    }
    return set.docs.map((d, i) => `<div class="doc"><div class="doc-label">${set.docs.length > 1 ? `文書${i + 1}：` : ''}${U.esc(d.label)}</div>${U.doc(d.text, { ev: o.ev })}</div>`).join('');
  }

  function scrollToMark(container) {
    const m = container.querySelector('mark, .blank.cur');
    if (!m) return;
    if (window.matchMedia('(min-width: 900px)').matches) {
      container.scrollTo({ top: Math.max(0, m.offsetTop - container.offsetTop - 60), behavior: 'smooth' });
    } else {
      window.scrollTo({ top: Math.max(0, m.getBoundingClientRect().top + window.scrollY - 90), behavior: 'smooth' });
    }
  }

  function statOf(set) {
    let n = 0, ok = 0;
    set.qs.forEach((_, k) => { const r = Store.rec(qid(set, k)); if (r) { n += 1; ok += r.lastOk ? 1 : 0; } });
    return { n, ok };
  }

  /* ---------- セットの一覧 ---------- */
  function list(part, filter) {
    let all = sets(part);
    if (part === 7 && filter === 'single') all = all.filter((s) => s.kind === 'single');
    if (part === 7 && filter === 'multi') all = all.filter((s) => s.kind !== 'single');
    const next = all.slice().sort((a, b) => statOf(a).n - statOf(b).n || (statOf(a).ok / (statOf(a).n || 1)) - (statOf(b).ok / (statOf(b).n || 1)))[0];
    App.render(`
      <h1>Part ${part} ${part === 6 ? '長文穴埋め' : '読解'}</h1>
      <p class="sub">${part === 6 ? '1セット4問・目安2分。前後の文を見ないと決まらない問題があります。' : '目安は1問1分。先に設問を読み、答えたら色のついた根拠を確かめましょう。'}</p>
      ${part === 7 ? `<div class="chips" id="flt">
        ${[['all', 'すべて'], ['single', '1つの文書'], ['multi', '複数の文書']].map(([k, l]) => `<a class="chip ${(filter || 'all') === k ? 'on' : ''}" href="#/p7?f=${k}">${l}</a>`).join('')}
      </div>` : ''}
      <button class="btn block" id="go">おすすめのセットを解く</button>
      <div class="card">
        <table class="stats"><thead><tr><th>セット</th><th>種類</th><th class="num">問題数</th><th class="num">前回</th></tr></thead><tbody>
        ${all.map((s) => { const st = statOf(s); return `<tr data-id="${s.id}" style="cursor:pointer"><td><a href="#/p${part}/${s.id}">${s.id.toUpperCase()}</a></td><td>${part === 6 ? U.esc(s.kind) : `${KIND[s.kind]}：${U.esc(s.docs[0].label)}`}</td><td class="num">${s.qs.length}</td><td class="num">${st.n ? `${st.ok}/${s.qs.length}` : '—'}</td></tr>`; }).join('')}
        </tbody></table>
      </div>
    `);
    U.$('#go').onclick = () => { location.hash = `#/p${part}/${next.id}`; };
  }

  /* ---------- 1セットを解く ---------- */
  let R = null;
  function play(part, id) {
    const set = sets(part).find((s) => s.id === id);
    if (!set) { location.hash = `#/p${part}`; return; }
    R = { part, set, k: 0, ans: {}, ms: {}, t0: performance.now(), qStart: performance.now(), fills: {} };
    App.render(`
      <div class="meta"><span>Part ${part}・${set.id.toUpperCase()}</span><span>経過 <b id="clock">0:00</b> / 目安 ${U.mmss(target(set, part))}</span></div>
      <div class="split side">
        <div class="passage" id="psg"></div>
        <div class="qpanel dock" id="qp"></div>
      </div>
      <div class="dock-spacer"></div>
    `, { wide: true });
    App.interval(() => {
      const el = U.$('#clock'); if (!el) return;
      const ms = performance.now() - R.t0;
      el.textContent = U.mmss(ms);
      el.style.color = ms > target(set, part) ? 'var(--ng)' : '';
    }, 500);
    draw();
  }

  function draw(scroll) {
    const { set, part, k } = R;
    const done = R.ans[k] != null;
    const q = set.qs[k];
    const cur = part === 6 ? q.n : null;
    U.$('#psg').innerHTML = passageHTML(set, part, { ev: done ? q.ev : [], fills: R.fills, cur });
    const ord = R.order && R.order[k] ? R.order[k] : (R.order = R.order || {}, R.order[k] = U.order(q.c));
    const allDone = Object.keys(R.ans).length === set.qs.length;
    U.$('#qp').innerHTML = `
      <div class="dock-head"><div class="qnav">${set.qs.map((_, i) => {
        const a = R.ans[i]; const cls = a == null ? '' : (a === set.qs[i].a ? 'ok' : 'ng');
        return `<button class="qdot ${i === k ? 'cur' : ''} ${cls}" data-i="${i}">${i + 1}</button>`; }).join('')}</div>
        <button class="dock-toggle" id="tog">${U.$('#qp').classList.contains('min') ? '▲ 開く' : '▼ 小さく'}</button></div>
      <div class="qstem">${stem(set, part, k)}</div>
      <div class="choices" id="ch">${ord.map((ci, j) => {
        let cls = '';
        if (done) { if (ci === q.a) cls = 'ok'; else if (ci === R.ans[k]) cls = 'ng'; }
        return `<button class="choice ${cls}" data-ci="${ci}" ${done ? 'disabled' : ''}><span class="lab">(${U.LETTERS[j]})</span><span>${U.esc(q.c[ci])}</span></button>`; }).join('')}</div>
      ${done ? `<div class="feedback ${R.ans[k] === q.a ? 'ok' : 'ng'}">
        <div class="row between"><span class="verdict ${R.ans[k] === q.a ? 'ok' : 'ng'}">${R.ans[k] === q.a ? '正解' : '不正解'}</span><span class="tag">${typeLabel(part, qType(set, part, k))}</span></div>
        <p>${U.esc(q.ex)}</p><p class="small sub">本文の黄色い部分が根拠です。</p></div>` : ''}
      <div class="row end" style="margin-top:10px">
        ${done && !allDone ? '<button class="btn" id="nextq">次の問題</button>' : ''}
        ${allDone ? '<button class="btn" id="fin">結果を見る</button>' : ''}
      </div>`;
    U.$$('#qp .qdot').forEach((b) => b.onclick = () => { R.k = Number(b.dataset.i); R.qStart = performance.now(); draw(true); });
    U.$$('#ch .choice').forEach((b) => b.onclick = () => answer(Number(b.dataset.ci)));
    U.$('#tog').onclick = () => { const p = U.$('#qp'); p.classList.toggle('min'); U.$('#tog').textContent = p.classList.contains('min') ? '▲ 開く' : '▼ 小さく'; };
    const nq = U.$('#nextq');
    if (nq) nq.onclick = () => {
      const rest = set.qs.map((_, i) => i).filter((i) => R.ans[i] == null);
      R.k = rest.find((i) => i > k) ?? rest[0]; R.qStart = performance.now(); draw(true);
    };
    const fin = U.$('#fin'); if (fin) fin.onclick = summary;
    if (scroll || done) scrollToMark(U.$('#psg'));
  }

  function answer(ci) {
    const { set, part, k } = R;
    const q = set.qs[k];
    const ms = performance.now() - R.qStart;
    R.ans[k] = ci; R.ms[k] = ms;
    if (part === 6) R.fills[q.n] = q.c[q.a];
    Store.record(qid(set, k), ci === q.a, ms);
    U.$('#qp').classList.remove('min');
    draw(true);
  }

  function summary() {
    const { set, part } = R;
    App.clearTimers();
    const total = performance.now() - R.t0;
    const ok = set.qs.filter((q, k) => R.ans[k] === q.a).length;
    Store.logSession('p' + part, set.qs.length, ok, total);
    const all = sets(part);
    const idx = all.indexOf(set);
    const nxt = all[(idx + 1) % all.length];
    App.render(`
      <h1>結果：${set.id.toUpperCase()}</h1>
      <div class="card">
        <div class="row between"><span>正解</span><span class="big">${ok} / ${set.qs.length}</span></div>
        <div class="row between"><span>かかった時間</span><b style="color:${total > target(set, part) ? 'var(--ng)' : 'inherit'}">${U.mmss(total)}</b></div>
        <div class="row between"><span>目安</span><b>${U.mmss(target(set, part))}</b></div>
      </div>
      <div class="card"><h3>内容（日本語）</h3><p class="ja">${U.esc(set.ja)}</p>
        <ol class="result-list">${set.qs.map((q, k) => `<li><span class="${R.ans[k] === q.a ? 'ok-t' : 'ng-t'}">${R.ans[k] === q.a ? '○' : '×'}</span> <span class="tag">${typeLabel(part, qType(set, part, k))}</span> ${U.esc(q.c[q.a])}</li>`).join('')}</ol>
      </div>
      <div class="row">
        <a class="btn" href="#/p${part}/${nxt.id}">次のセット</a>
        <button class="btn ghost" id="again">もう一度</button>
        <a class="btn ghost" href="#/p${part}">一覧</a>
      </div>
    `);
    U.$('#again').onclick = () => play(part, set.id);
  }

  return { list, play, passageHTML, stem, qid, qType, typeLabel, scrollToMark, KIND };
})();
