/* 共通の小さな道具 */
const U = (() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }
  const BLANK = '-------';
  const LETTERS = ['A', 'B', 'C', 'D'];

  // 文字列の中の phrases（部分一致）を <mark> で囲む。text は未エスケープの生文字列。
  function highlight(text, phrases) {
    const src = String(text);
    const ranges = [];
    (phrases || []).forEach((p) => {
      if (!p) return;
      let from = 0;
      while (true) {
        const i = src.indexOf(p, from);
        if (i < 0) break;
        ranges.push([i, i + p.length]);
        from = i + p.length;
      }
    });
    if (!ranges.length) return esc(src);
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [];
    ranges.forEach((r) => {
      const last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
      else merged.push(r.slice());
    });
    let out = '', pos = 0;
    merged.forEach(([s, e]) => { out += esc(src.slice(pos, s)) + '<mark>' + esc(src.slice(s, e)) + '</mark>'; pos = e; });
    return out + esc(src.slice(pos));
  }

  // Part 5 の文。空所を表示用の箱に置き換える。fill を渡すと答えを入れる。
  function sentence(q, opts = {}) {
    let html = opts.key ? highlight(q, opts.key) : esc(q);
    const box = opts.fill != null
      ? `<span class="blank filled">${esc(opts.fill)}</span>`
      : '<span class="blank">&nbsp;</span>';
    html = html.split(esc(BLANK)).join(box);
    return html;
  }

  // 本文（文書）を HTML にする。
  //  - 空行で段落を分ける
  //  - 行頭が "|" の行は表
  //  - {1} {2} … は Part 6 の空所
  //  - [1] [2] … は文挿入の位置
  function doc(text, opts = {}) {
    const ev = opts.ev || [];
    const lines = String(text).split('\n');
    const blocks = [];
    let buf = [], tbl = [];
    const flushP = () => { if (buf.length) { blocks.push({ t: 'p', lines: buf }); buf = []; } };
    const flushT = () => { if (tbl.length) { blocks.push({ t: 'table', rows: tbl }); tbl = []; } };
    lines.forEach((ln) => {
      if (/^\s*\|/.test(ln)) { flushP(); tbl.push(ln.replace(/^\s*\|/, '').split('|').map((c) => c.trim())); }
      else if (!ln.trim()) { flushP(); flushT(); }
      else { flushT(); buf.push(ln); }
    });
    flushP(); flushT();
    const inline = (s) => {
      let h = highlight(s, ev);
      h = h.replace(/\{(\d)\}/g, (m, n) => {
        const f = opts.fills && opts.fills[n];
        const cur = opts.cur == n ? ' cur' : '';
        return f != null
          ? `<span class="blank filled${cur}" data-blank="${n}">${esc(f)}</span>`
          : `<span class="blank${cur}" data-blank="${n}">(${n})</span>`;
      });
      h = h.replace(/— \[(\d)\] —|\[(\d)\]/g, (m, a, b) => `<span class="ins">[${a || b}]</span>`);
      return h;
    };
    return blocks.map((b) => {
      if (b.t === 'p') return '<p>' + b.lines.map(inline).join('<br>') + '</p>';
      const [head, ...body] = b.rows;
      return '<table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
    }).join('');
  }

  const sec = (ms) => (ms / 1000).toFixed(1);
  function mmss(ms) {
    const t = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  }
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // 選択肢の並びを変える（[1]〜[4] の文挿入は並べ替えない）
  function order(choices, fixed) {
    const idx = choices.map((_, i) => i);
    if (fixed || choices.every((c) => /^\[\d\]$/.test(c))) return idx;
    return shuffle(idx);
  }

  const P5_TYPES = {
    pos: '品詞',
    verb: '動詞の形',
    conj: '前置詞・接続詞',
    pron: '代名詞',
    rel: '関係詞・疑問詞',
    comp: '比較',
    usage: '語法・セット表現',
    vocab: '語彙',
  };
  const P7_TYPES = {
    main: '目的・主題',
    detail: '詳細',
    not: 'NOT問題',
    infer: '推測',
    intent: '意図問題',
    insert: '文挿入',
    synonym: '同義語',
    cross: '複数文書の照合',
  };
  const P6_TYPES = Object.assign({}, P5_TYPES, { sentence: '文挿入（文脈）' });
  const L2_TYPES = {
    wh: 'WH疑問文', yn: 'Yes/No疑問文', neg: '否定・付加疑問文', choice: '選択疑問文',
    req: '依頼・提案・申し出', stmt: '平叙文', indirect: '間接的な応答',
  };

  return { esc, $, $$, shuffle, BLANK, LETTERS, highlight, sentence, doc, sec, mmss, pct, sleep, order, P5_TYPES, P6_TYPES, P7_TYPES, L2_TYPES };
})();
