/* ホーム・コツ・記録・設定 */
const Pages = (() => {
  const DAY = 86400000;
  const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

  function home() {
    const s = Store.all();
    const today = startOfDay(Date.now());
    const todayN = s.log.filter((l) => l.at >= today).reduce((n, l) => n + l.n, 0);
    const due = Part5.dueCount();
    const standalone = window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches;
    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
    App.render(`
      <div class="card row between">
        <div><div class="sub small">今日解いた問題</div><div class="big">${todayN}</div></div>
        <div style="text-align:right"><div class="sub small">復習待ち（Part 5）</div><div class="big">${due}</div></div>
      </div>
      ${isIOS && !standalone ? '<div class="notice">Safari の共有ボタン → <b>ホーム画面に追加</b> で、アプリのように開けます。記録はホーム画面から開いたアプリの中に保存されます。</div>' : ''}
      <div class="section-label">READING</div>
      <div class="grid">
        <a class="tile wide accent" href="#/p5"><b>Part 5 スピード練習</b><span>1問20秒。答えるとすぐに「どこを見れば解けたか」が出る</span></a>
        <a class="tile" href="#/p5type"><b>型あて</b><span>選択肢だけで型を3秒で見抜く</span></a>
        <a class="tile" href="#/p5?mode=review"><b>復習</b><span>間違えた問題（${due}問）</span></a>
        <a class="tile" href="#/p6"><b>Part 6</b><span>長文穴埋め ${window.P6.length}セット</span></a>
        <a class="tile" href="#/p7"><b>Part 7</b><span>読解 ${window.P7.length}セット。根拠が色で出る</span></a>
        <a class="tile wide" href="#/mock"><b>IP形式の模試</b><span>25問23分 → 20問14分。前半の出来で後半が変わる</span></a>
      </div>
      <div class="section-label">LISTENING</div>
      <div class="grid">
        <a class="tile" href="#/l2"><b>Part 2</b><span>応答 ${window.L2.length}問</span></a>
        <a class="tile" href="#/l3"><b>Part 3</b><span>会話 ${window.L34.filter((x) => x.part === 3).length}セット</span></a>
        <a class="tile" href="#/l4"><b>Part 4</b><span>説明文 ${window.L34.filter((x) => x.part === 4).length}セット</span></a>
      </div>
      <div class="section-label">OTHER</div>
      <div class="grid">
        <a class="tile" href="#/guide"><b>コツ</b><span>IPテストの形式と、型ごとの解き方</span></a>
        <a class="tile" href="#/stats"><b>記録</b><span>型ごとの正答率と時間</span></a>
        <a class="tile" href="#/settings"><b>設定</b><span>声・読み上げの速さ・秒数</span></a>
      </div>
      <p class="small sub" style="margin-top:16px">問題はすべてこのアプリ用のオリジナルです。TOEIC は ETS の登録商標です。このアプリは ETS・IIBC とは関係ありません。</p>
    `);
  }

  function guide() {
    const tips = Object.entries(window.P5_TIPS).map(([k, t]) => `<h3>${U.P5_TYPES[k]}</h3>
      <p class="small"><b>見分け方：</b>${U.esc(t.spot)}</p><p class="small"><b>解き方：</b>${U.esc(t.how)}</p><p class="small"><b>ひっかけ：</b>${U.esc(t.trap)}</p>`).join('');
    App.render(`<h1>コツ</h1>` + window.GUIDE.map((g, i) => `<details class="g" ${i === 0 ? 'open' : ''}><summary>${U.esc(g.title)}</summary><div>${g.html === '__P5_TIPS__' ? tips : g.html}</div></details>`).join(''));
  }

  /* ---------- 記録 ---------- */
  function typeIndex() {
    const m = {};
    window.P5.forEach((q) => { m[q.id] = { sec: 'p5', t: q.t }; });
    window.P6.forEach((s) => s.qs.forEach((q, k) => { m[Reading.qid(s, k)] = { sec: 'p6', t: q.t }; }));
    window.P7.forEach((s) => s.qs.forEach((q, k) => { m[Reading.qid(s, k)] = { sec: 'p7', t: q.qt }; }));
    window.L2.forEach((q) => { m[q.id] = { sec: 'l2', t: q.qt }; });
    window.L34.forEach((s) => s.qs.forEach((q, k) => { m[`${s.id}-q${k + 1}`] = { sec: 'l' + s.part, t: 'all' }; }));
    return m;
  }
  function stats() {
    const s = Store.all();
    const idx = typeIndex();
    const agg = {};
    Object.entries(s.q).forEach(([id, r]) => {
      const info = idx[id]; if (!info) return;
      const key = info.sec + ':' + info.t;
      const a = agg[key] || (agg[key] = { n: 0, ok: 0, t: 0, tn: 0, items: 0 });
      a.n += r.n; a.ok += r.ok; a.t += r.t || 0; a.tn += r.tn || 0; a.items++;
    });
    const table = (sec, labels, showTime) => {
      const rows = Object.entries(labels).map(([k, l]) => ({ l, a: agg[sec + ':' + k] })).filter((x) => x.a);
      if (!rows.length) return '<p class="sub small">まだ記録がありません。</p>';
      rows.sort((x, y) => x.a.ok / x.a.n - y.a.ok / y.a.n);
      return `<table class="stats"><thead><tr><th>型</th><th class="num">解答</th><th class="num">正答率</th>${showTime ? '<th class="num">平均</th>' : ''}<th></th></tr></thead><tbody>
        ${rows.map(({ l, a }) => `<tr><td>${l}</td><td class="num">${a.n}</td><td class="num">${U.pct(a.ok, a.n)}%</td>${showTime ? `<td class="num" style="color:${a.tn && a.t / a.tn > Store.settings().p5sec * 1000 ? 'var(--ng)' : 'inherit'}">${a.tn ? U.sec(a.t / a.tn) + '秒' : '—'}</td>` : ''}<td><div class="bar"><i style="width:${U.pct(a.ok, a.n)}%"></i></div></td></tr>`).join('')}
      </tbody></table>`;
    };
    const total = Object.values(s.q).reduce((x, r) => ({ n: x.n + r.n, ok: x.ok + r.ok }), { n: 0, ok: 0 });
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const d0 = startOfDay(Date.now() - i * DAY), d1 = d0 + DAY;
      days.push({ d: new Date(d0), n: s.log.filter((l) => l.at >= d0 && l.at < d1).reduce((x, l) => x + l.n, 0) });
    }
    const maxN = Math.max(1, ...days.map((d) => d.n));
    App.render(`
      <h1>記録</h1>
      <div class="card row between"><div><div class="sub small">解いた問題（のべ）</div><div class="big">${total.n}</div></div><div style="text-align:right"><div class="sub small">正答率</div><div class="big">${U.pct(total.ok, total.n)}%</div></div></div>
      <div class="card"><h3>この2週間</h3>
        <div style="display:flex;gap:4px;align-items:flex-end;height:80px">${days.map((d) => `<div title="${d.d.getMonth() + 1}/${d.d.getDate()}：${d.n}問" style="flex:1;background:var(--main);opacity:${d.n ? 1 : 0.15};height:${Math.max(4, (d.n / maxN) * 76)}px;border-radius:3px"></div>`).join('')}</div>
        <div class="row between small sub"><span>${days[0].d.getMonth() + 1}/${days[0].d.getDate()}</span><span>今日</span></div>
      </div>
      <div class="card"><h3>Part 5（正答率の低い順）</h3>${table('p5', U.P5_TYPES, true)}</div>
      <div class="card"><h3>Part 6</h3>${table('p6', U.P6_TYPES, false)}</div>
      <div class="card"><h3>Part 7 設問の型</h3>${table('p7', U.P7_TYPES, false)}</div>
      <div class="card"><h3>Part 2</h3>${table('l2', U.L2_TYPES, false)}</div>
      <div class="card"><h3>Part 3・4</h3>${table('l3', { all: 'Part 3' }, false)}${table('l4', { all: 'Part 4' }, false)}</div>
      <div class="card"><h3>バックアップ</h3>
        <p class="small sub">記録はこの端末の中だけにあります。機種変更のときは「書き出す」の文字をメモなどに保存し、新しい端末で「読み込む」に貼り付けてください。</p>
        <div class="row"><button class="btn ghost small" id="exp">書き出す</button><button class="btn ghost small" id="imp">読み込む</button><button class="btn ghost small" id="rst" style="border-color:var(--ng);color:var(--ng)">記録を消す</button></div>
        <textarea id="bk" class="hidden" spellcheck="false"></textarea>
        <div class="row end"><button class="btn small hidden" id="doimp">この内容で読み込む</button></div>
      </div>
    `);
    const bk = U.$('#bk');
    U.$('#exp').onclick = async () => {
      bk.classList.remove('hidden'); bk.value = Store.exportText(); bk.select();
      try { await navigator.clipboard.writeText(bk.value); App.toast('コピーしました'); } catch (e) { App.toast('表示した文字をコピーしてください'); }
    };
    U.$('#imp').onclick = () => { bk.classList.remove('hidden'); bk.value = ''; U.$('#doimp').classList.remove('hidden'); bk.focus(); };
    U.$('#doimp').onclick = () => {
      try { Store.importText(bk.value.trim()); App.toast('読み込みました'); stats(); } catch (e) { App.toast('読み込めませんでした：' + e.message); }
    };
    U.$('#rst').onclick = () => { if (confirm('記録をすべて消しますか？（設定は残ります）')) { Store.reset(); stats(); } };
  }

  /* ---------- 設定 ---------- */
  const CODES = ['W-US', 'M-US', 'W-GB', 'M-GB', 'W-AU', 'M-AU', 'W-CA', 'M-CA'];
  const SAMPLE = { US: 'Could you send me the sales figures by Friday?', GB: 'The meeting has been moved to three o\'clock.', AU: 'Welcome to the factory tour. It will last about an hour.', CA: 'I\'d like to exchange this jacket for a larger size.' };
  function settings() {
    const st = Store.settings();
    const draw = () => {
      const voices = Speech.list();
      App.render(`
        <h1>設定</h1>
        <div class="card"><h3>Part 5 の目安（1問）</h3>
          <div class="chips" id="sec">${[15, 20, 25, 30].map((k) => `<button class="chip ${st.p5sec === k ? 'on' : ''}" data-k="${k}">${k}秒</button>`).join('')}</div>
        </div>
        <div class="card"><h3>Part 3・4 の先読み時間</h3>
          <div class="chips" id="pre">${[10, 15, 20, 30].map((k) => `<button class="chip ${st.preread === k ? 'on' : ''}" data-k="${k}">${k}秒</button>`).join('')}</div>
        </div>
        <div class="card"><h3>読み上げの速さ：<span id="rv">${st.rate.toFixed(2)}</span> 倍</h3>
          <input type="range" id="rate" min="0.7" max="1.3" step="0.05" value="${st.rate}" style="width:100%">
          <p class="small sub">慣れてきたら 1.1〜1.2 倍で聞くと、本番が遅く感じられます。</p>
        </div>
        <div class="card"><h3>声</h3>
          ${Speech.supported() ? `<p class="small sub">この端末で使える英語の声：${voices.length} 個。「自動」のままで、男女と国ごとにできるだけ違う声を選びます。</p>
          ${CODES.map((c) => `<div class="voice-row"><span class="small">${Listening.who(c)}</span>
            <select data-code="${c}"><option value="">自動（${U.esc((Speech.pick(c).v || {}).name || 'なし')}）</option>
            ${voices.map((v) => `<option value="${U.esc(v.voiceURI)}" ${st.voices[c] === v.voiceURI ? 'selected' : ''}>${U.esc(v.name)}（${U.esc(v.lang)}）</option>`).join('')}</select>
            <button class="icon-btn" data-test="${c}">▶</button></div>`).join('')}
          <div class="notice"><b>iPhone で声を自然にする方法</b><br>iPhone の「設定」→「アクセシビリティ」→「読み上げコンテンツ」→「声」→「英語」で、好きな声をダウンロードします（「拡張」「高品質」と付いた声が自然です）。そのあとアプリを開き直すと、ここで選べるようになります。</div>`
          : '<div class="warnbox">このブラウザは読み上げに対応していません。</div>'}
        </div>
        <div class="card"><h3>このアプリについて</h3>
          <p class="small">問題・音声の台本はすべてオリジナルです。誤りに気づいたら、問題番号（例：p5-012）を控えて知らせてください。</p>
          <p class="small sub">バージョン ${App.VERSION}</p>
        </div>
      `);
      const chips = (sel, key) => U.$$(`#${sel} .chip`).forEach((b) => b.onclick = () => { Store.setSetting(key, Number(b.dataset.k)); U.$$(`#${sel} .chip`).forEach((x) => x.classList.toggle('on', x === b)); });
      chips('sec', 'p5sec'); chips('pre', 'preread');
      const rate = U.$('#rate');
      rate.oninput = () => { Store.setSetting('rate', Number(rate.value)); U.$('#rv').textContent = Number(rate.value).toFixed(2); };
      U.$$('select[data-code]').forEach((sel) => sel.onchange = () => {
        const v = Object.assign({}, Store.settings().voices); if (sel.value) v[sel.dataset.code] = sel.value; else delete v[sel.dataset.code];
        Store.setSetting('voices', v);
      });
      U.$$('[data-test]').forEach((b) => b.onclick = () => { Speech.unlock(); const c = b.dataset.test; Speech.play([{ code: c, text: SAMPLE[c.split('-')[1]] }]); });
    };
    draw();
    // 声の一覧は後から届くことがある
    if (Speech.supported() && !Speech.list().length) setTimeout(() => { if (location.hash === '#/settings') draw(); }, 800);
  }

  return { home, guide, stats, settings };
})();
