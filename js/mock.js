/* IP形式のリーディング模試
   UNIT ONE：Part5 5問・Part6 4問・Part7 16問（23分）
   UNIT TWO：Part5 7問・Part6 4問・Part7 9問（14分）。UNIT ONE の正解数で難しさを変える */
const Mock = (() => {
  const UNIT = {
    1: { name: 'UNIT ONE', ms: 23 * 60000, p5: 5, p7: 16 },
    2: { name: 'UNIT TWO', ms: 14 * 60000, p5: 7, p7: 9 },
  };
  const HARD_LINE = 17; // UNIT ONE で 17/25 以上なら UNIT TWO を難しめにする（このアプリでの目安）

  const seenQ = (id) => (Store.rec(id) ? Store.rec(id).n : 0);
  const seenSet = (s) => s.qs.reduce((n, _, k) => n + seenQ(Reading.qid(s, k)), 0);
  const fresh = (arr, seen) => U.shuffle(arr).sort((a, b) => seen(a) - seen(b));

  function pickP5(n, lvs, used) {
    const pool = window.P5.filter((q) => !used.has(q.id));
    const out = [];
    lvs.forEach(([lv, cnt]) => {
      fresh(pool.filter((q) => q.lv === lv && !out.includes(q)), (q) => seenQ(q.id)).slice(0, cnt).forEach((q) => out.push(q));
    });
    if (out.length < n) fresh(pool.filter((q) => !out.includes(q)), (q) => seenQ(q.id)).slice(0, n - out.length).forEach((q) => out.push(q));
    out.forEach((q) => used.add(q.id));
    return U.shuffle(out).slice(0, n);
  }

  // 問題数の合計がちょうど target になるセットの組み合わせを探す
  function sumSets(pool, target) {
    const cand = fresh(pool, seenSet);
    let best = null;
    (function dfs(i, sum, chosen) {
      if (best || sum > target) return;
      if (sum === target) { best = chosen.slice(); return; }
      if (i >= cand.length) return;
      chosen.push(cand[i]); dfs(i + 1, sum + cand[i].qs.length, chosen); chosen.pop();
      dfs(i + 1, sum, chosen);
    })(0, 0, []);
    return best;
  }

  function pickP7(unit, hard, used) {
    const avail = window.P7.filter((s) => !used.has(s.id));
    const singles = avail.filter((s) => s.kind === 'single');
    const multis = avail.filter((s) => s.kind !== 'single');
    let res = null;
    if (unit === 1) {
      const m = fresh(multis.filter((s) => s.kind === 'double'), seenSet)[0];
      const rest = m ? sumSets(singles, UNIT[1].p7 - m.qs.length) : null;
      if (m && rest) res = [m].concat(rest);
    } else if (hard) {
      const m = fresh(multis, seenSet)[0];
      const rest = m ? sumSets(singles.filter((s) => s.lv >= 2), UNIT[2].p7 - m.qs.length) || sumSets(singles, UNIT[2].p7 - m.qs.length) : null;
      if (m && rest) res = [m].concat(rest);
    } else {
      res = sumSets(singles.filter((s) => s.lv === 1), UNIT[2].p7) || sumSets(singles, UNIT[2].p7);
    }
    if (!res) res = sumSets(avail, UNIT[unit].p7) || [];
    res.forEach((s) => used.add(s.id));
    // 本番と同じく、1つの文書 → 複数の文書 の順に並べる
    return res.sort((a, b) => (a.kind === 'single' ? 0 : 1) - (b.kind === 'single' ? 0 : 1));
  }

  function pickP6(unit, hard, used) {
    const avail = window.P6.filter((s) => !used.has(s.id));
    const pref = unit === 1 ? avail : avail.filter((s) => (hard ? s.lv >= 2 : s.lv === 1));
    const s = fresh(pref.length ? pref : avail, seenSet)[0];
    used.add(s.id);
    return s;
  }

  function buildUnit(unit, hard, used) {
    const p5 = unit === 1 ? pickP5(5, [[1, 2], [2, 3]], used)
      : hard ? pickP5(7, [[3, 4], [2, 3]], used) : pickP5(7, [[1, 4], [2, 3]], used);
    const p6 = pickP6(unit, hard, used);
    const p7 = pickP7(unit, hard, used);
    const items = [];
    p5.forEach((q) => items.push({ part: 5, q, id: q.id, a: q.a, c: q.c, ord: U.order(q.c) }));
    p6.qs.forEach((q, k) => items.push({ part: 6, set: p6, k, id: Reading.qid(p6, k), a: q.a, c: q.c, ord: U.order(q.c) }));
    p7.forEach((s) => s.qs.forEach((q, k) => items.push({ part: 7, set: s, k, id: Reading.qid(s, k), a: q.a, c: q.c, ord: U.order(q.c) })));
    return items;
  }

  /* ---------- 開始画面 ---------- */
  function start() {
    const hist = Store.all().mock.slice(-5).reverse();
    App.render(`
      <h1>IP形式の模試（リーディング）</h1>
      <div class="card">
        <p><b>UNIT ONE</b>：25問・23分（Part 5 が5問、Part 6 が4問、Part 7 が16問）</p>
        <p><b>UNIT TWO</b>：20問・14分（Part 5 が7問、Part 6 が4問、Part 7 が9問）</p>
        <ul class="small">
          <li>本番と同じく、各 UNIT の中では前の問題に戻って直せます。</li>
          <li>UNIT TWO に進むと UNIT ONE には戻れません。余った時間は持ち越せません。</li>
          <li>UNIT ONE の出来で UNIT TWO の難しさが変わります（${HARD_LINE}問以上で難しめ）。本番の仕組みに似せたもので、本番の基準とは違います。</li>
          <li>答え合わせは最後にまとめて行います。スコアの換算はしません。</li>
        </ul>
        <button class="btn block" id="go">UNIT ONE をはじめる（23分）</button>
      </div>
      ${hist.length ? `<div class="card"><h3>これまでの結果</h3><table class="stats"><thead><tr><th>日付</th><th class="num">UNIT ONE</th><th class="num">UNIT TWO</th></tr></thead><tbody>
        ${hist.map((h) => `<tr><td>${new Date(h.at).toLocaleDateString('ja-JP')}</td><td class="num">${h.u1}/25</td><td class="num">${h.u2}/20（${h.hard ? '難' : '標準'}）</td></tr>`).join('')}
      </tbody></table></div>` : ''}
      <p class="sub small">本番はPCで受けるので、直前の練習はPCのブラウザで開くのがおすすめです。</p>
    `);
    U.$('#go').onclick = () => begin();
  }

  let M = null;
  function begin() {
    const used = new Set();
    M = { used, unit: 1, units: { 1: buildUnit(1, false, used) }, ans: { 1: {}, 2: {} }, flag: { 1: {}, 2: {} }, i: 0, hard: false, end: 0, spent: {} };
    App.guard('模試を中断しますか？（結果は残りません）');
    startUnit(1);
  }

  function startUnit(u) {
    M.unit = u; M.i = 0; M.end = performance.now() + UNIT[u].ms; M.begin = performance.now();
    App.interval(tick, 500);
    draw();
  }

  function tick() {
    const left = M.end - performance.now();
    const el = U.$('#left');
    if (el) { el.textContent = U.mmss(left); el.style.color = left < 3 * 60000 ? 'var(--ng)' : ''; }
    if (left <= 0) { App.toast('時間になりました'); finishUnit(); }
  }

  const items = () => M.units[M.unit];

  function draw() {
    const it = items()[M.i];
    const ans = M.ans[M.unit];
    const chosen = ans[M.i];
    const n = items().length;
    const choicesHTML = `<div class="choices" id="ch">${it.ord.map((ci, j) => `<button class="choice ${chosen === ci ? 'sel' : ''}" data-ci="${ci}"><span class="lab">(${U.LETTERS[j]})</span><span>${U.esc(it.c[ci])}</span></button>`).join('')}</div>`;
    const navHTML = `<div class="row between" style="margin-top:10px">
        <button class="btn ghost small" id="prev" ${M.i === 0 ? 'disabled' : ''}>← 前</button>
        <button class="btn ghost small" id="flag">${M.flag[M.unit][M.i] ? '★ 見直し中' : '☆ あとで見直す'}</button>
        ${M.i < n - 1 ? '<button class="btn small" id="next">次 →</button>' : `<button class="btn small" id="toEnd">${M.unit === 1 ? 'UNIT TWO へ' : '終了する'}</button>`}
      </div>`;
    const head = `<div class="meta"><span><b>${UNIT[M.unit].name}</b>　${M.i + 1} / ${n}（Part ${it.part}）</span><span>残り <b id="left">${U.mmss(M.end - performance.now())}</b></span></div>
      <div class="row" style="margin:6px 0 10px"><button class="btn ghost small" id="pal">問題一覧（${Object.keys(ans).length}/${n} 解答）</button></div>`;
    if (it.part === 5) {
      App.render(head + `<div class="qtext">${U.sentence(it.q.q)}</div>${choicesHTML}${navHTML}<div id="palbox"></div>`, { keepTimers: true });
    } else {
      const q = it.set.qs[it.k];
      // 同じセットの問題が何番から何番か
      const same = items().map((x, idx) => (x.set === it.set ? idx + 1 : null)).filter(Boolean);
      App.render(head + `<div class="split side">
          <div class="passage" id="psg">${Reading.passageHTML(it.set, it.part, { cur: it.part === 6 ? q.n : null })}</div>
          <div class="qpanel dock" id="qp">
            <div class="dock-head"><span class="small sub">問題 ${same[0]}〜${same[same.length - 1]} はこの文書について</span><button class="dock-toggle" id="tog">▼ 小さく</button></div>
            <div class="qstem">${M.i + 1}. ${Reading.stem(it.set, it.part, it.k)}</div>${choicesHTML}${navHTML}
          </div></div><div class="dock-spacer"></div><div id="palbox"></div>`, { wide: true, keepTimers: true });
      U.$('#tog').onclick = () => { const p = U.$('#qp'); p.classList.toggle('min'); U.$('#tog').textContent = p.classList.contains('min') ? '▲ 開く' : '▼ 小さく'; };
      if (it.part === 6) Reading.scrollToMark(U.$('#psg'));
    }
    U.$$('#ch .choice').forEach((b) => b.onclick = () => {
      ans[M.i] = Number(b.dataset.ci);
      U.$$('#ch .choice').forEach((x) => x.classList.toggle('sel', x === b));
      U.$('#pal').textContent = `問題一覧（${Object.keys(ans).length}/${n} 解答）`;
    });
    const go = (d) => { M.i += d; draw(); };
    U.$('#prev').onclick = () => go(-1);
    const nx = U.$('#next'); if (nx) nx.onclick = () => go(1);
    U.$('#flag').onclick = () => { M.flag[M.unit][M.i] = !M.flag[M.unit][M.i]; draw(); };
    const te = U.$('#toEnd'); if (te) te.onclick = confirmEnd;
    U.$('#pal').onclick = palette;
  }

  function palette() {
    const ans = M.ans[M.unit], n = items().length;
    const box = U.$('#palbox');
    box.innerHTML = `<div class="card"><h3>${UNIT[M.unit].name} の問題一覧</h3>
      <div class="qnav">${items().map((_, i) => `<button class="qdot ${ans[i] != null ? 'done' : ''} ${M.flag[M.unit][i] ? 'flag' : ''} ${i === M.i ? 'cur' : ''}" data-i="${i}">${i + 1}</button>`).join('')}</div>
      <p class="small sub">色つき＝解答済み、下線＝あとで見直す。未解答 ${n - Object.keys(ans).length} 問</p>
      <button class="btn block" id="end2">${M.unit === 1 ? 'UNIT TWO へ進む' : '模試を終了する'}</button></div>`;
    U.$$('#palbox .qdot').forEach((b) => b.onclick = () => { M.i = Number(b.dataset.i); draw(); window.scrollTo(0, 0); });
    U.$('#end2').onclick = confirmEnd;
    box.scrollIntoView({ behavior: 'smooth' });
  }

  function confirmEnd() {
    const left = items().length - Object.keys(M.ans[M.unit]).length;
    const msg = M.unit === 1
      ? `UNIT TWO に進むと、UNIT ONE には戻れません。${left ? `未解答が ${left} 問あります。` : ''}進みますか？`
      : `模試を終了して答え合わせをしますか？${left ? `未解答が ${left} 問あります。` : ''}`;
    if (window.confirm(msg)) finishUnit();
  }

  function finishUnit() {
    App.clearTimers();
    M.spent[M.unit] = Math.min(UNIT[M.unit].ms, performance.now() - M.begin);
    if (M.unit === 1) {
      const ok = items().filter((it, i) => M.ans[1][i] === it.a).length;
      M.hard = ok >= HARD_LINE;
      M.units[2] = buildUnit(2, M.hard, M.used);
      App.render(`<h1>UNIT ONE 終了</h1>
        <div class="card"><p>このあと UNIT TWO（20問・14分）が始まります。</p>
        <p class="sub small">UNIT ONE の結果は最後にまとめて表示します。</p>
        <button class="btn block" id="go2">UNIT TWO をはじめる</button></div>`);
      U.$('#go2').onclick = () => startUnit(2);
    } else {
      results();
    }
  }

  function results() {
    App.guard(null);
    const sc = (u) => M.units[u].filter((it, i) => M.ans[u][i] === it.a).length;
    const u1 = sc(1), u2 = sc(2);
    const byPart = {};
    [1, 2].forEach((u) => M.units[u].forEach((it, i) => {
      const p = byPart[it.part] || (byPart[it.part] = { n: 0, ok: 0 });
      p.n++; if (M.ans[u][i] === it.a) p.ok++;
      Store.record(it.id, M.ans[u][i] === it.a, null);
    }));
    Store.addMock({ at: Date.now(), u1, u2, hard: M.hard, parts: byPart, spent: M.spent });
    Store.logSession('mock', 45, u1 + u2, (M.spent[1] || 0) + (M.spent[2] || 0));
    const review = (u) => M.units[u].map((it, i) => {
      const mine = M.ans[u][i];
      const ok = mine === it.a;
      const q = it.part === 5 ? it.q : it.set.qs[it.k];
      const stemText = it.part === 5 ? U.sentence(q.q, { key: q.key, fill: q.c[q.a] }) : `<span class="small sub">${it.set.id.toUpperCase()}</span> ${Reading.stem(it.set, it.part, it.k)}`;
      return `<details class="g"><summary><span class="${ok ? 'ok-t' : 'ng-t'}">${ok ? '○' : '×'}</span> ${i + 1}. Part ${it.part}${mine == null ? '（未解答）' : ''}</summary><div>
        <p>${stemText}</p>
        <p>あなたの答え：${mine == null ? '—' : U.esc(it.c[mine])}<br>正解：<b>${U.esc(it.c[it.a])}</b></p>
        <p class="small">${U.esc(q.ex)}</p>
        ${it.part !== 5 ? `<a class="small" href="#/p${it.part}/${it.set.id}">このセットを練習モードで解き直す（根拠が色で出ます）</a>` : ''}
      </div></details>`;
    }).join('');
    App.render(`
      <h1>模試の結果</h1>
      <div class="card">
        <div class="row between"><span>UNIT ONE</span><span class="big">${u1} / 25</span></div>
        <div class="row between"><span>UNIT TWO（${M.hard ? '難しめ' : '標準'}）</span><span class="big">${u2} / 20</span></div>
        <div class="row between"><span>使った時間</span><b>${U.mmss(M.spent[1] || 0)} ＋ ${U.mmss(M.spent[2] || 0)}</b></div>
      </div>
      <div class="card"><table class="stats"><thead><tr><th>パート</th><th class="num">正解</th><th>正答率</th></tr></thead><tbody>
        ${[5, 6, 7].map((p) => byPart[p] ? `<tr><td>Part ${p}</td><td class="num">${byPart[p].ok}/${byPart[p].n}</td><td><div class="bar"><i style="width:${U.pct(byPart[p].ok, byPart[p].n)}%"></i></div></td></tr>` : '').join('')}
      </tbody></table>
      <p class="small sub">スコアへの換算はしていません。本番の UNIT TWO の判定基準も公開されていないため、目安として使ってください。</p></div>
      <h2>UNIT ONE の見直し</h2>${review(1)}
      <h2>UNIT TWO の見直し</h2>${review(2)}
      <div class="row" style="margin-top:14px"><button class="btn" id="again">もう一度</button><a class="btn ghost" href="#/">ホーム</a></div>
    `);
    U.$('#again').onclick = start;
  }

  return { start, _state: () => M };
})();
