/* リスニング：Part 2（応答）と Part 3・4（会話・説明文）。音声は端末の読み上げ機能 */
const Listening = (() => {
  const ACC = { US: '米', GB: '英', AU: '豪', CA: '加' };
  const who = (code) => { const [g, a] = code.split('-'); return `${g === 'W' ? '女性' : '男性'}（${ACC[a] || a}）`; };
  const qidOf = (set, k) => `${set.id}-q${k + 1}`;

  function noSpeech() {
    return Speech.supported() ? '' : '<div class="warnbox">このブラウザは読み上げに対応していません。iPhone は Safari で開いてください。</div>';
  }

  /* ---------- Part 2 ---------- */
  let P = null;
  function part2Start() {
    App.render(`
      <h1>Part 2 応答問題</h1>
      <p class="sub">質問と3つの応答が流れます。応答の文字は答えるまで出ません。最初の1語（Where / When / Who …）に集中しましょう。</p>
      ${noSpeech()}
      <div class="card">
        <div class="chips" id="num">${[10, 20, 30].map((k) => `<button class="chip ${k === 10 ? 'on' : ''}" data-k="${k}">${k}問</button>`).join('')}</div>
        <button class="btn block" id="go">はじめる</button>
      </div>
      <p class="small sub">声や速さは「設定」で変えられます。</p>
    `);
    let n = 10;
    U.$$('#num .chip').forEach((b) => b.onclick = () => { n = Number(b.dataset.k); U.$$('#num .chip').forEach((x) => x.classList.toggle('on', x === b)); });
    U.$('#go').onclick = () => {
      Speech.unlock();
      const score = (q) => { const r = Store.rec(q.id); return r ? 1 + r.ok / r.n + Math.random() * 0.3 : Math.random(); };
      P = { list: U.shuffle(window.L2).sort((a, b) => score(a) - score(b)).slice(0, n), i: 0, ok: 0 };
      p2Show(true);
    };
  }

  function p2Seq(q, ord) {
    const seq = [{ code: q.qs, text: q.q, pause: 900 }];
    ord.forEach((ci, j) => { seq.push({ code: q.rs, text: U.LETTERS[j] + '.', pause: 250 }); seq.push({ code: q.rs, text: q.c[ci], pause: 700 }); });
    return seq;
  }

  function p2Show(autoplay) {
    const q = P.list[P.i];
    const ord = U.order(q.c);
    App.render(`
      <div class="meta"><span>Part 2　<b>${P.i + 1}</b> / ${P.list.length}</span><span class="playing" id="st"></span></div>
      <div class="card" style="text-align:center">
        <p class="sub">Mark your answer.</p>
        <div class="player" style="justify-content:center"><button class="btn" id="play">▶ 再生</button><button class="btn ghost" id="stop">■ 停止</button></div>
      </div>
      <div class="choices abc" id="ch">${ord.map((ci, j) => `<button class="choice" data-ci="${ci}">${U.LETTERS[j]}</button>`).join('')}</div>
      <div id="fb"></div>
    `);
    const seq = p2Seq(q, ord);
    const st = U.$('#st');
    const play = () => {
      Speech.unlock();
      Speech.play(seq, (i) => { st.textContent = i < 0 ? '' : '再生中…'; });
    };
    U.$('#play').onclick = play;
    U.$('#stop').onclick = () => { Speech.stop(); st.textContent = ''; };
    if (autoplay) play();
    U.$$('#ch .choice').forEach((b) => b.onclick = () => {
      Speech.stop(); st.textContent = '';
      const ci = Number(b.dataset.ci);
      const ok = ci === q.a;
      P.ok += ok ? 1 : 0;
      Store.record(q.id, ok, null);
      U.$$('#ch .choice').forEach((x) => { x.disabled = true; const c = Number(x.dataset.ci); if (c === q.a) x.classList.add('ok'); else if (c === ci) x.classList.add('ng'); });
      const last = P.i === P.list.length - 1;
      U.$('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'ng'}">
        <div class="row between"><span class="verdict ${ok ? 'ok' : 'ng'}">${ok ? '正解' : '不正解'}</span><span class="tag">${U.L2_TYPES[q.qt]}</span></div>
        <div class="script-line"><span class="who">${who(q.qs)}</span><span class="say"><span>${U.esc(q.q)}</span><span class="ja">${U.esc(q.qja)}</span></span><button class="icon-btn" data-say="q">▶</button></div>
        ${ord.map((ci2, j) => `<div class="script-line ${ci2 === q.a ? 'ev' : ''}"><span class="who">(${U.LETTERS[j]})</span><span class="say"><span>${U.esc(q.c[ci2])}</span></span><button class="icon-btn" data-say="${ci2}">▶</button></div>`).join('')}
        <p>${U.esc(q.ex)}</p>
      </div>
      <div class="row end" style="margin-top:12px"><button class="btn ghost" id="replay">もう一度聞く</button><button class="btn" id="next">${last ? '結果を見る' : '次へ'}</button></div>`;
      U.$$('#fb [data-say]').forEach((x) => x.onclick = () => {
        Speech.unlock();
        const k = x.dataset.say;
        Speech.play(k === 'q' ? [{ code: q.qs, text: q.q }] : [{ code: q.rs, text: q.c[Number(k)] }]);
      });
      U.$('#replay').onclick = play;
      U.$('#next').onclick = () => {
        Speech.stop();
        if (!last) { P.i++; p2Show(true); return; }
        Store.logSession('l2', P.list.length, P.ok, 0);
        App.render(`<h1>Part 2 の結果</h1><div class="card"><div class="row between"><span>正解</span><span class="big">${P.ok} / ${P.list.length}</span></div></div>
          <div class="row"><button class="btn" id="again">もう一度</button><a class="btn ghost" href="#/">ホーム</a></div>`);
        U.$('#again').onclick = part2Start;
      };
    });
  }

  /* ---------- Part 3・4 ---------- */
  const setsOf = (part) => window.L34.filter((s) => s.part === part);
  function statOf(set) {
    let n = 0, ok = 0;
    set.qs.forEach((_, k) => { const r = Store.rec(qidOf(set, k)); if (r) { n++; ok += r.lastOk ? 1 : 0; } });
    return { n, ok };
  }
  function list(part) {
    const all = setsOf(part);
    const next = all.slice().sort((a, b) => statOf(a).n - statOf(b).n)[0];
    App.render(`
      <h1>Part ${part} ${part === 3 ? '会話問題' : '説明文問題'}</h1>
      <p class="sub">音声の前に設問を先に読みます（先読み ${Store.settings().preread} 秒）。答えはだいたい設問の順に出てきます。</p>
      ${noSpeech()}
      <button class="btn block" id="go">おすすめのセットを聞く</button>
      <div class="card"><table class="stats"><thead><tr><th>セット</th><th>内容</th><th class="num">前回</th></tr></thead><tbody>
        ${all.map((s) => { const st = statOf(s); return `<tr><td><a href="#/l${part}/${s.id}">${s.id.toUpperCase()}</a></td><td>${s.kind ? U.esc(s.kind) : '会話'}${s.graphic ? '（図表あり）' : ''}${new Set(s.lines.map((l) => l[0])).size >= 3 ? '（3人）' : ''}</td><td class="num">${st.n ? `${st.ok}/3` : '—'}</td></tr>`; }).join('')}
      </tbody></table></div>
    `);
    U.$('#go').onclick = () => { location.hash = `#/l${part}/${next.id}`; };
  }

  let C = null;
  function play(part, id) {
    const set = window.L34.find((s) => s.id === id && s.part === part);
    if (!set) { location.hash = `#/l${part}`; return; }
    C = { set, part, ans: {}, ord: set.qs.map((q) => U.order(q.c)), revealed: false };
    const g = set.graphic;
    App.render(`
      <div class="meta"><span>Part ${part}・${set.id.toUpperCase()}${set.kind ? '　' + U.esc(set.kind) : ''}</span><span class="playing" id="st"></span></div>
      ${noSpeech()}
      <div class="card">
        <div class="player"><button class="btn" id="pre">▶ 先読みしてから再生</button><button class="btn ghost" id="now">▶ すぐ再生</button><button class="btn ghost" id="stop">■</button></div>
        <div class="countdown hidden" id="cd"></div>
      </div>
      ${g ? `<div class="card graphic"><h3>${U.esc(g.title)}</h3><table><thead><tr>${g.head.map((h) => `<th>${U.esc(h)}</th>`).join('')}</tr></thead><tbody>${g.rows.map((r) => `<tr>${r.map((c) => `<td>${U.esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      <div id="qs"></div>
      <div class="row end"><button class="btn" id="check">答え合わせ</button></div>
      <div id="script"></div>
    `);
    drawQs();
    const st = U.$('#st'), cd = U.$('#cd');
    const seq = set.lines.map((l) => ({ code: l[0], text: l[1], pause: 350 }));
    const run = () => { cd.classList.add('hidden'); Speech.play(seq, (i) => { st.textContent = i < 0 ? '再生終了' : '再生中…'; }); };
    U.$('#now').onclick = () => { App.clearTimers(); Speech.unlock(); run(); };
    U.$('#pre').onclick = () => {
      Speech.unlock(); Speech.stop(); App.clearTimers();
      let left = Store.settings().preread;
      cd.classList.remove('hidden'); cd.textContent = left;
      st.textContent = '先読み中';
      App.interval(() => {
        left--; cd.textContent = left;
        if (left <= 0) { App.clearTimers(); run(); }
      }, 1000);
    };
    U.$('#stop').onclick = () => { App.clearTimers(); Speech.stop(); cd.classList.add('hidden'); st.textContent = ''; };
    U.$('#check').onclick = reveal;
  }

  function drawQs() {
    const { set } = C;
    U.$('#qs').innerHTML = set.qs.map((q, k) => {
      const mine = C.ans[k];
      return `<div class="card"><div class="qstem">${k + 1}. ${U.esc(q.q)}</div>
        <div class="choices">${C.ord[k].map((ci, j) => {
          let cls = mine === ci ? 'sel' : '';
          if (C.revealed) cls = ci === q.a ? 'ok' : (mine === ci ? 'ng' : '');
          return `<button class="choice ${cls}" data-k="${k}" data-ci="${ci}" ${C.revealed ? 'disabled' : ''}><span class="lab">(${U.LETTERS[j]})</span><span>${U.esc(q.c[ci])}</span></button>`; }).join('')}</div>
        ${C.revealed ? `<div class="feedback ${mine === q.a ? 'ok' : 'ng'}"><span class="verdict ${mine === q.a ? 'ok' : 'ng'}">${mine === q.a ? '正解' : (mine == null ? '未解答' : '不正解')}</span><p>${U.esc(q.ex)}</p></div>` : ''}
      </div>`;
    }).join('');
    U.$$('#qs .choice').forEach((b) => b.onclick = () => { C.ans[Number(b.dataset.k)] = Number(b.dataset.ci); drawQs(); });
  }

  function reveal() {
    const { set, part } = C;
    if (C.revealed) return;
    C.revealed = true;
    App.clearTimers(); Speech.stop();
    let ok = 0;
    set.qs.forEach((q, k) => { const r = C.ans[k] === q.a; ok += r ? 1 : 0; Store.record(qidOf(set, k), r, null); });
    Store.logSession('l' + part, set.qs.length, ok, 0);
    drawQs();
    const evMap = {};
    set.qs.forEach((q, k) => (q.ev || []).forEach((li) => { (evMap[li] = evMap[li] || []).push(k + 1); }));
    const all = window.L34.filter((s) => s.part === part);
    const nxt = all[(all.indexOf(set) + 1) % all.length];
    U.$('#check').classList.add('hidden');
    U.$('#script').innerHTML = `<div class="card"><div class="row between"><h3 style="margin:0">スクリプト（${ok}/3 正解）</h3><button class="btn ghost small" id="all">▶ 全部</button></div>
      <p class="small sub">黄色い文が答えの根拠です。▶ で1文ずつ聞き直せます。</p>
      ${set.lines.map((l, i) => `<div class="script-line ${evMap[i] ? 'ev' : ''}" id="ln${i}"><span class="who">${who(l[0])}${evMap[i] ? `<br><span class="tag">Q${evMap[i].join(',')}</span>` : ''}</span><span class="say"><span>${U.esc(l[1])}</span><span class="ja">${U.esc(l[2])}</span></span><button class="icon-btn" data-i="${i}">▶</button></div>`).join('')}
    </div>
    <div class="row"><a class="btn" href="#/l${part}/${nxt.id}">次のセット</a><a class="btn ghost" href="#/l${part}">一覧</a></div>`;
    const mark = (i) => U.$$('#script .script-line').forEach((el, j) => el.classList.toggle('now', j === i));
    U.$('#all').onclick = () => { Speech.unlock(); Speech.play(set.lines.map((l) => ({ code: l[0], text: l[1], pause: 350 })), mark); };
    U.$$('#script [data-i]').forEach((b) => b.onclick = () => { Speech.unlock(); const i = Number(b.dataset.i); mark(i); Speech.play([{ code: set.lines[i][0], text: set.lines[i][1] }], (j) => { if (j < 0) mark(-1); }); });
    U.$('#script').scrollIntoView({ behavior: 'smooth' });
  }

  return { part2Start, list, play, who };
})();
