/* 端末の読み上げ機能（Web Speech API）で英語を読む。
   話し手の記号: "W-US"（女性・アメリカ）, "M-GB"（男性・イギリス）など。 */
const Speech = (() => {
  const syn = window.speechSynthesis || null;
  let voices = [];
  let token = 0;

  const FEMALE = ['Samantha', 'Karen', 'Moira', 'Tessa', 'Nicky', 'Allison', 'Ava', 'Susan', 'Victoria', 'Zoe', 'Kate', 'Serena',
    'Catherine', 'Martha', 'Fiona', 'Veena', 'Zira', 'Aria', 'Jenny', 'Libby', 'Sonia', 'Natasha', 'Clara', 'Emma', 'Michelle',
    'Ana', 'Hazel', 'Heera', 'Linda', 'Sara', 'Isla', 'Hayley', 'Kathleen', 'Joanna', 'Salli', 'Kimberly', 'Ivy', 'Amy', 'Olivia', 'Female'];
  const MALE = ['Daniel', 'Fred', 'Alex', 'Aaron', 'Tom', 'Oliver', 'Arthur', 'Gordon', 'Rishi', 'Lee', 'Evan', 'Nathan', 'David',
    'Mark', 'Guy', 'Ryan', 'Thomas', 'William', 'Liam', 'Christopher', 'Eric', 'George', 'James', 'Brian', 'Matthew', 'Joey',
    'Justin', 'Russell', 'Andrew', 'Brandon', 'Steffan', 'Roger', 'Male'];
  const NOVELTY = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Junior|Ralph|Kathy|Princess|Deranged|Hysterical|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley/i;
  const QUALITY = /Enhanced|Premium|Natural|Neural|Online|拡張|高品質/i;

  function load() {
    if (!syn) return;
    voices = syn.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
  }
  if (syn) {
    load();
    if (syn.addEventListener) syn.addEventListener('voiceschanged', load);
    else syn.onvoiceschanged = load;
  }

  const has = (list, name) => list.some((x) => new RegExp('\\b' + x + '\\b', 'i').test(name));
  function genderOf(v) {
    if (has(FEMALE, v.name)) return 'W';
    if (has(MALE, v.name)) return 'M';
    return '?';
  }
  function accentOf(v) {
    const l = v.lang.replace('_', '-').toUpperCase();
    for (const a of ['GB', 'AU', 'CA', 'US', 'IE', 'IN', 'NZ', 'ZA']) if (l.endsWith('-' + a)) return a;
    return 'OT';
  }
  const best = (list) => list.slice().sort((a, b) => (QUALITY.test(b.name) ? 1 : 0) - (QUALITY.test(a.name) ? 1 : 0))[0];

  function pick(code) {
    const [g, acc] = String(code || 'W-US').split('-');
    const chosen = Store.settings().voices[code];
    if (chosen) {
      const v = voices.find((x) => x.voiceURI === chosen || x.name === chosen);
      if (v) return { v, pitch: 1 };
    }
    const good = voices.filter((v) => !NOVELTY.test(v.name));
    const accs = acc === 'CA' ? ['CA', 'US'] : acc === 'GB' ? ['GB', 'IE'] : acc === 'AU' ? ['AU', 'NZ'] : [acc];
    let c = good.filter((v) => genderOf(v) === g && accs.includes(accentOf(v)));
    if (!c.length) c = good.filter((v) => genderOf(v) === g && ['US', 'GB', 'AU', 'CA'].includes(accentOf(v)));
    if (!c.length) c = good.filter((v) => genderOf(v) === g);
    if (c.length) return { v: best(c), pitch: 1 };
    c = good.filter((v) => accs.includes(accentOf(v)));
    if (!c.length) c = good;
    // 同じ声しかないときは、高さを変えて男女を区別する
    return { v: best(c) || null, pitch: g === 'M' ? 0.8 : 1.15 };
  }

  // iPhone は「最初の読み上げ」をタップの中で始める必要がある。ボタンを押したときに呼ぶ。
  let unlocked = false;
  function unlock() {
    if (!syn || unlocked) return;
    unlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; syn.speak(u); } catch (e) { /* noop */ }
  }

  function say(text, code, myToken) {
    return new Promise((resolve) => {
      if (!syn || myToken !== token) return resolve(false);
      const u = new SpeechSynthesisUtterance(text);
      const p = pick(code);
      if (p.v) { u.voice = p.v; u.lang = p.v.lang; } else { u.lang = 'en-US'; }
      u.pitch = p.pitch;
      u.rate = Store.settings().rate || 1;
      let done = false;
      const words = text.split(/\s+/).length;
      const timer = setTimeout(() => finish(true), (words * 650) / u.rate + 5000);
      function finish(ok) { if (done) return; done = true; clearTimeout(timer); resolve(ok); }
      u.onend = () => finish(true);
      u.onerror = () => finish(false);
      syn.speak(u);
    });
  }

  // 長い発言は文ごとに分けて読む（途中で切れるブラウザがあるため）
  const sentences = (t) => String(t).match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [t];

  // seq: [{ code, text, pause }]。onLine(i) で読んでいる行を知らせる（-1 で終了）
  async function play(seq, onLine) {
    const canceled = stop();
    const my = ++token;
    if (canceled) await U.sleep(80); // cancel 直後の speak が無視されるブラウザ対策
    for (let i = 0; i < seq.length; i++) {
      if (my !== token) return false;
      if (onLine) onLine(i);
      for (const s of sentences(seq[i].text)) {
        if (my !== token) return false;
        await say(s.trim(), seq[i].code, my);
      }
      if (my !== token) return false;
      await U.sleep(seq[i].pause != null ? seq[i].pause : 450);
    }
    if (onLine && my === token) onLine(-1);
    return my === token;
  }
  function stop() {
    token++;
    if (syn && (syn.speaking || syn.pending)) { syn.cancel(); return true; }
    return false;
  }
  const supported = () => !!syn;
  const list = () => { load(); return voices.slice(); };

  return { play, stop, unlock, supported, list, pick, genderOf, accentOf };
})();
