/* 学習記録（端末の localStorage に保存。登録不要） */
const Store = (() => {
  const KEY = 'toeicip.v1';
  const DAY = 86400000;
  const INTERVAL_DAYS = [1, 3, 7, 21, 60];
  const defaults = () => ({
    v: 1,
    q: {},        // 問題ごとの記録 { n, ok, ng, t(ms合計), box, due, last, lastOk }
    log: [],      // セッションの記録 { at, kind, n, ok, ms }
    mock: [],     // 模試の結果
    settings: { p5sec: 20, rate: 1.0, preread: 15, voices: {} },
  });
  let s;
  try { s = JSON.parse(localStorage.getItem(KEY)) || defaults(); } catch (e) { s = defaults(); }
  const d = defaults();
  for (const k of Object.keys(d)) if (s[k] == null) s[k] = d[k];
  s.settings = Object.assign(d.settings, s.settings || {});

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* 容量不足などは無視 */ }
  }

  // 1問の結果を記録する。間違えた問題は復習に回し、復習で正解するたびに間隔をのばす。
  function record(id, ok, ms) {
    const r = s.q[id] || (s.q[id] = { n: 0, ok: 0, ng: 0, t: 0, tn: 0, box: 0, due: 0 });
    r.n++; r.last = Date.now(); r.lastOk = !!ok;
    if (ms != null && ms > 0) { r.t += ms; r.tn = (r.tn || 0) + 1; }
    if (ok) {
      r.ok++;
      if (r.ng > 0) {
        r.due = Date.now() + INTERVAL_DAYS[Math.min(r.box, INTERVAL_DAYS.length - 1)] * DAY;
        r.box++;
      }
    } else {
      r.ng++; r.box = 0; r.due = Date.now();
    }
    save();
  }
  const rec = (id) => s.q[id];
  // 1問の平均時間（ms）。計測していなければ null
  const avgMs = (id) => { const r = s.q[id]; return r && r.tn ? r.t / r.tn : null; };
  const isDue = (id) => { const r = s.q[id]; return !!r && r.ng > 0 && r.due <= Date.now(); };

  function logSession(kind, n, ok, ms) {
    s.log.push({ at: Date.now(), kind, n, ok, ms: Math.round(ms || 0) });
    if (s.log.length > 600) s.log = s.log.slice(-600);
    save();
  }
  function addMock(r) { s.mock.push(r); if (s.mock.length > 50) s.mock = s.mock.slice(-50); save(); }

  function setSetting(k, v) { s.settings[k] = v; save(); }
  const settings = () => s.settings;

  function exportText() { return JSON.stringify(s); }
  function importText(txt) {
    const o = JSON.parse(txt);
    if (!o || typeof o !== 'object' || !o.q || !o.settings) throw new Error('形式が違います');
    s = Object.assign(defaults(), o);
    save();
  }
  function reset() { const keep = s.settings; s = defaults(); s.settings = keep; save(); }
  const all = () => s;

  return { record, rec, avgMs, isDue, logSession, addMock, setSetting, settings, exportText, importText, reset, all };
})();
