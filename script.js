"use strict";

const LANGUAGES = {
  python: { name: "Python", note: "Readable and beginner friendly" },
  javascript: { name: "JavaScript", note: "The language of the web" },
  java: { name: "Java", note: "Classes, objects and the JVM" },
  cpp: { name: "C++", note: "Fast, close to the hardware" }
};
const FREE_HINTS = 5;    
const REWARD_EVERY = 5;    
const AUTO_SECONDS = { win: 3, stage: 6, lose: 8 };
const LEVELS = {
  beginner: { name: "Beginner", note: "5 hearts, 5 free hints a day", lives: 5, time: 0 },
  intermediate: { name: "Intermediate", note: "5 hearts, hints cost a heart", lives: 5, time: 0 },
  pro: { name: "Pro", note: "4 hearts, 90-second timer, no hints", lives: 4, time: 90 }
};
const TIERS = Object.keys(LEVELS);  
const MODES = {
  theory: { name: "Theory quiz", note: "Answer programming questions" },
  code: { name: "Build the code", note: "Fill in the missing code" }
};
const kw = s => new Set(s.split(" "));
const KEYWORDS = {
  python: kw("def return if else elif for while in import from class try except finally with as lambda yield async await pass None True False and or not is"),
  javascript: kw("const let var function return if else for while class new try catch finally async await yield typeof this null true false"),
  java: kw("public private static void class int double boolean new if else for while return extends implements try catch finally this super import final abstract interface throws throw default enum record var true false instanceof synchronized"),
  cpp: kw("int double bool include return if else for while class new delete try catch throw template typename virtual const constexpr using namespace nullptr true false public private auto void override noexcept operator explicit friend")
};

const SVG_NS = "http://www.w3.org/2000/svg";
function setAttrs(node, attrs) {
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
}
function el(tag, attrs = {}, ...kids) { const n = document.createElement(tag); setAttrs(n, attrs); n.append(...kids); return n; }
function svgEl(tag, attrs = {}) { const n = document.createElementNS(SVG_NS, tag); setAttrs(n, attrs); return n; }
function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

const TOKEN_RE = {
  python: /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g,
  slashes: /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g
};
function highlight(text, lang) {
  const re = TOKEN_RE[lang === "python" ? "python" : "slashes"], words = KEYWORDS[lang];
  const frag = document.createDocumentFragment();
  let last = 0, m;
  re.lastIndex = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) frag.append(text.slice(last, m.index));
    if (m[1]) frag.append(el("span", { class: "tok-c" }, m[1]));
    else if (m[2]) frag.append(el("span", { class: "tok-s" }, m[2]));
    else if (m[3]) frag.append(el("span", { class: "tok-n" }, m[3]));
    else if (words.has(m[4])) frag.append(el("span", { class: "tok-k" }, m[4]));
    else frag.append(m[4]);
    last = re.lastIndex;
  }
  if (last < text.length) frag.append(text.slice(last));
  return frag;
}

const LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
const PARTS = 6;
const settings = { gamer: "", level: "beginner", lang: "python", mode: "theory", sound: true };
let game = {}, stats = {}, seen = [], run = { cleared: 0 };
const ui = {};

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
};
const level = () => LEVELS[settings.level];
const livesLost = () => game.miss.size + game.penalty;
const heartsLeft = () => Math.max(0, level().lives - livesLost());
const isSolved = () => [...game.word].every(c => !/[a-z]/.test(c) || game.got.has(c));
const letterCount = w => w.replace(/[^a-z]/g, "").length;
const norm = s => s.toLowerCase().trim().replace(/\s+/g, " ");

const todayKey = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const saveStats = () => store.set("hb-stats-" + settings.gamer, stats);
function refreshDaily() { 
  if (stats.hintDay !== todayKey()) { stats.hintDay = todayKey(); stats.hintsUsed = 0; saveStats(); }
}
const hintsLeft = () => Math.max(0, FREE_HINTS - stats.hintsUsed);
const hintCost = () => (settings.level === "beginner" && hintsLeft() > 0 ? 0 : 1);
function untilTomorrow() {
  const n = new Date(), t = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);
  const m = Math.max(1, Math.ceil((t - n) / 60000));
  return Math.floor(m / 60) + "h " + (m % 60) + "m";
}

let audioCtx = null;
function tone(freq, dur, type = "sine", delay = 0, vol = 0.07) {
  if (!settings.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const t = audioCtx.currentTime + delay, o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t); o.stop(t + dur);
  } catch (e) { }
}
const sfx = {
  hit: () => tone(660, 0.09),
  miss: () => tone(170, 0.2, "sawtooth"),
  win: () => [523, 659, 784].forEach((f, i) => tone(f, 0.16, "triangle", i * 0.11)),
  lose: () => [330, 262, 196].forEach((f, i) => tone(f, 0.2, "triangle", i * 0.16)),
  cheer: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.18, "triangle", i * 0.1))
};
function toggleSound() {
  settings.sound = !settings.sound;
  store.set("hb-settings", settings);
  updateSoundBtn();
  sfx.hit();
}
function updateSoundBtn() { ui.soundBtn.textContent = settings.sound ? "Sound: on" : "Sound: off"; }

const getBoard = () => { const b = store.get("hb-board"); return Array.isArray(b) ? b : []; };
function updateBoard() {
  const rows = getBoard().filter(r => r.id !== settings.gamer);
  rows.push({ id: settings.gamer, bestRun: stats.bestRun, best: stats.best, w: stats.w });
  store.set("hb-board", rows);
}
function refreshBoard() {
  clear(ui.boardList);
  const rows = getBoard().filter(r => r.bestRun > 0)
    .sort((a, b) => b.bestRun - a.bestRun || b.best - a.best).slice(0, 5);
  if (!rows.length) { ui.boardList.append(el("li", { class: "empty" }, "No games yet. Be the first!")); return; }
  rows.forEach(r => ui.boardList.append(el("li", {}, el("strong", {}, r.id), ` reached level ${r.bestRun}, best streak ${r.best}`)));
}

function choiceGroup(title, options, key) {
  const wrap = el("div", { class: "choices", role: "group", "aria-label": title });
  const buttons = Object.entries(options).map(([id, o]) => {
    const b = el("button", { type: "button", class: "choice", "aria-pressed": String(settings[key] === id) },
      el("strong", {}, o.name), el("small", {}, o.note));
    b.addEventListener("click", () => {
      settings[key] = id;
      buttons.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    });
    return b;
  });
  wrap.append(...buttons);
  return el("div", {}, el("h2", {}, title), wrap);
}

function buildSetup() {
  const last = store.get("hb-settings");
  if (last) Object.assign(settings, last);

  ui.gamer = el("input", { id: "gamer", maxlength: "16", autocomplete: "nickname", placeholder: "e.g. byte_ninja" });
  ui.gamer.value = settings.gamer;
  ui.gamerErr = el("p", { class: "error", role: "alert" });
  ui.boardList = el("ol", { class: "board" });

  ui.setup = el("section", { class: "card setup" },
    el("div", {}, el("h2", {}, el("label", { for: "gamer" }, "Gamer ID")), ui.gamer, ui.gamerErr),
    choiceGroup("Game mode", MODES, "mode"),
    choiceGroup("Coding skill", LEVELS, "level"),
    choiceGroup("Coding language", LANGUAGES, "lang"),
    el("button", { type: "button", class: "primary", onclick: startPlaying }, "Start game"),
    el("div", {}, el("h2", {}, "Top players on this device"), ui.boardList)
  );
  ui.gamer.addEventListener("keydown", e => { if (e.key === "Enter") startPlaying(); });
  refreshBoard();
}

function startPlaying() {
  const id = ui.gamer.value.trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(id)) {
    ui.gamerErr.textContent = "Use 3 to 16 letters, numbers or underscores.";
    ui.gamer.focus();
    return;
  }
  ui.gamerErr.textContent = "";
  settings.gamer = id;
  store.set("hb-settings", settings);
  stats = Object.assign({ w: 0, l: 0, streak: 0, best: 0, bestRun: 0, hintsUsed: 0, hintDay: "" }, store.get("hb-stats-" + id));
  refreshDaily();
  seen = [];
  run = { cleared: 0 };
  ui.setup.hidden = true;
  ui.game.hidden = false;
  newWord();
}

function showSetup() {
  clearAuto();
  clearTimer();
  refreshBoard();
  ui.game.hidden = true;
  ui.setup.hidden = false;
  ui.gamer.focus();
}

function buildGame() {
  ui.player = el("span", { class: "player" });
  ui.tags = el("span", { class: "row", style: "margin:0" });
  ui.stats = el("span", { class: "stats" });
  ui.soundBtn = el("button", { type: "button", onclick: toggleSound });
  const bar = el("div", { class: "bar" }, ui.player, ui.tags, ui.stats,
    ui.soundBtn, el("button", { type: "button", onclick: showSetup }, "Change setup"));
  ui.prog = el("div", { class: "progress", role: "img" });

  ui.fig = svgEl("svg", { viewBox: "0 0 150 170", role: "img", "aria-label": "Hangman drawing" });
  ui.fig.append(svgEl("path", { class: "g", d: "M10 160H110M30 160V10H95V30" }));
  ui.parts = [
    svgEl("circle", { class: "p", cx: 95, cy: 44, r: 14 }), svgEl("path", { class: "p", d: "M95 58V105" }),
    svgEl("path", { class: "p", d: "M95 70L75 92" }), svgEl("path", { class: "p", d: "M95 70L115 92" }),
    svgEl("path", { class: "p", d: "M95 105L77 138" }), svgEl("path", { class: "p", d: "M95 105L113 138" })
  ];
  ui.fig.append(...ui.parts);
  ui.lives = el("div", { class: "lives", role: "img" });
  ui.stage = el("div", { class: "stage" }, ui.fig, ui.lives);

  ui.qLabel = el("span", { class: "label" });
  ui.qText = el("p");
  ui.code = el("pre", { class: "code", role: "img" });
  ui.letters = el("span");
  ui.timer = el("span", { class: "timer" });
  ui.meta = el("div", { class: "meta" }, ui.letters, ui.timer);
  ui.revBtn = el("button", { type: "button", onclick: revealLetter });
  ui.hintInfo = el("div", { class: "hintinfo" });
  const info = el("div", { class: "info" },
    el("div", { class: "question" }, ui.qLabel, ui.qText, ui.code),
    ui.meta, el("div", {}, ui.revBtn, ui.hintInfo));

  ui.word = el("div", { class: "word", role: "img" });
  ui.kb = el("div", { class: "kb" });
  ui.keys = {};
  LETTERS.forEach(k => {
    ui.keys[k] = el("button", { type: "button", "aria-label": "Letter " + k.toUpperCase(), onclick: () => guess(k) }, k.toUpperCase());
    ui.kb.append(ui.keys[k]);
  });

  ui.guessInput = el("input", {
    class: "guess-input", autocomplete: "off", autocapitalize: "off", spellcheck: "false",
    "aria-label": "Type the whole answer", placeholder: "Know it? Type the whole answer"
  });
  ui.guessInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); guessWord(); } });
  ui.guessBtn = el("button", { type: "button", onclick: guessWord }, "Guess word");
  const wordGuess = el("div", {}, el("div", { class: "wordguess" }, ui.guessInput, ui.guessBtn),
    el("p", { class: "hintinfo center" }, "A wrong whole-word guess costs a heart."));

  ui.msg = el("div", { class: "msg", role: "status", "aria-live": "polite" });
  ui.announce = el("div", { class: "sr-only", role: "status", "aria-live": "polite" });
  ui.next = el("button", { type: "button", class: "primary", onclick: newWord }, "New question");

  ui.game = el("section", { hidden: "" }, bar, ui.prog,
    el("div", { class: "card" }, el("div", { class: "top" }, ui.stage, info),
      ui.word, ui.kb, wordGuess, ui.msg, ui.announce, el("div", { class: "row" }, ui.next)));
}

let autoTimer = null, timerId = null;
function clearAuto() { clearInterval(autoTimer); autoTimer = null; }
function startAuto(seconds) {   
  clearAuto();
  let n = seconds;
  ui.next.textContent = `Next question (${n})`;
  autoTimer = setInterval(() => {
    n--;
    if (n <= 0) newWord();
    else ui.next.textContent = `Next question (${n})`;
  }, 1000);
}

function clearTimer() { clearInterval(timerId); timerId = null; }
function startTimer() { 
  clearTimer();
  if (!level().time) return;
  game.timeLeft = level().time;
  renderTimer();
  timerId = setInterval(() => {
    if (game.over) { clearTimer(); return; }
    game.timeLeft--;
    renderTimer();
    if (game.timeLeft <= 0) endGame(false, "time");
  }, 1000);
}
function renderTimer() {
  ui.timer.hidden = !level().time;
  const t = Math.max(0, game.timeLeft || 0);
  ui.timer.textContent = "Time " + Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  ui.timer.classList.toggle("warn", t <= 15 && !game.over);
}

function currentTier() {
  return TIERS[Math.min(TIERS.length - 1, TIERS.indexOf(settings.level) + Math.floor(run.cleared / REWARD_EVERY))];
}

function newWord() {
  clearAuto();
  clearTimer();
  refreshDaily();
  const tier = currentTier();
  const pool = (settings.mode === "code" ? CODE : BANK)[settings.lang][tier];
  let fresh = pool.filter(([w]) => !seen.includes(w));
  if (!fresh.length) { seen = []; fresh = pool; }
  const [word, question, why = "", alts = []] = fresh[Math.floor(Math.random() * fresh.length)];
  seen.push(word);
  game = {
    mode: settings.mode, tier, level: run.cleared + 1, word, question, why, alts,
    got: new Set(), miss: new Set(), penalty: 0, over: false, won: false, lastPart: -1, timeLeft: 0
  };
  ui.msg.className = "msg";
  clear(ui.msg);
  ui.guessInput.value = "";
  ui.next.textContent = "Skip question";
  render();
  const shown = game.mode === "code" ? "Code challenge. " + question.replace(/____/g, "blank") : question;
  ui.announce.textContent = `Level ${game.level}. ${shown} ${letterCount(word)} letters.`;
  startTimer();
}

function partsShown() { return Math.round(livesLost() * PARTS / level().lives); }

function shake() {
  ui.stage.classList.remove("shake");
  void ui.stage.getBoundingClientRect();
  ui.stage.classList.add("shake");
}

function guess(k) {
  if (game.over || game.got.has(k) || game.miss.has(k)) return;
  if (game.word.includes(k)) { game.got.add(k); sfx.hit(); ui.announce.textContent = `${k.toUpperCase()} is in the answer.`; }
  else {
    game.miss.add(k);
    game.lastPart = partsShown() - 1;
    shake();
    sfx.miss();
    ui.announce.textContent = `${k.toUpperCase()} is not in the answer. ${heartsLeft()} hearts left.`;
  }
  render();
  if (isSolved()) endGame(true);
  else if (livesLost() >= level().lives) endGame(false);
}

function guessWord() {
  if (game.over) return;
  const t = norm(ui.guessInput.value);
  if (!t) return;
  if ([game.word, ...game.alts].includes(t)) {
    [...game.word].forEach(c => { if (/[a-z]/.test(c)) game.got.add(c); });
    ui.guessInput.value = "";
    render();
    endGame(true);
    return;
  }
  game.penalty++;
  game.lastPart = partsShown() - 1;
  shake();
  sfx.miss();
  ui.guessInput.select();
  ui.announce.textContent = `That is not the answer. ${heartsLeft()} hearts left.`;
  render();
  if (livesLost() >= level().lives) endGame(false);
}

function revealLetter() {
  refreshDaily();
  const cost = hintCost();
  if (game.over || settings.level === "pro" || (cost && livesLost() >= level().lives - 1)) return;
  const left = [...new Set([...game.word].filter(c => /[a-z]/.test(c) && !game.got.has(c)))];
  if (!left.length) return;
  game.got.add(left[Math.floor(Math.random() * left.length)]);
  sfx.hit();
  if (cost) { game.penalty++; game.lastPart = partsShown() - 1; }
  else { stats.hintsUsed++; saveStats(); }
  render();
  if (isSolved()) endGame(true);
}

function endGame(win, reason) {
  game.over = true;
  game.won = win;
  clearTimer();
  if (win) {
    stats.w++; stats.streak++; run.cleared++;
    stats.best = Math.max(stats.best, stats.streak);
    stats.bestRun = Math.max(stats.bestRun, run.cleared);
  } else { stats.l++; stats.streak = 0; }
  saveStats();
  updateBoard();
  const stageDone = win && run.cleared % REWARD_EVERY === 0;

  ui.msg.className = "msg " + (win ? "win" : "lose");
  clear(ui.msg);
  const lead = win ? "Nice one, " : reason === "time" ? "Time's up, " : "Out of hearts, ";
  ui.msg.append(el("p", {}, lead + settings.gamer + ". The answer was ", el("b", {}, game.word), "."));
  if (game.alts.length) ui.msg.append(el("p", { class: "why" }, "Also accepted: " + game.alts.join(", ") + "."));
  if (game.why) ui.msg.append(el("p", { class: "why" }, "Why: " + game.why));
  startAuto(win ? (stageDone ? AUTO_SECONDS.stage : AUTO_SECONDS.win) : AUTO_SECONDS.lose);
  render();
  if (stageDone) { celebrate(); sfx.cheer(); }
  else if (win) sfx.win();
  else sfx.lose();
}

function celebrate() {
  const next = currentTier();
  const msg = next !== game.tier
    ? "Next up: " + LEVELS[next].name + " questions."
    : "Keep the streak going, " + settings.gamer + ".";
  const banner = el("div", { class: "celebrate", role: "status" },
    el("strong", {}, run.cleared + " levels cleared!"), el("span", {}, msg));
  const done = () => banner.remove();
  banner.addEventListener("click", done);
  document.body.append(banner);
  setTimeout(done, 5500);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cv = el("canvas", { class: "confetti", "aria-hidden": "true" });
  cv.width = innerWidth; cv.height = innerHeight;
  document.body.append(cv);
  const ctx = cv.getContext("2d");
  if (!ctx) { cv.remove(); return; }  
  const colors = ["#2f5bea", "#ffd84d", "#1b8a5a", "#c93c3c", "#7a9bff", "#ff9f1c"];
  const bits = Array.from({ length: 160 }, () => ({
    x: Math.random() * cv.width, y: -Math.random() * cv.height * 0.4,
    vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 4,
    s: 6 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
    c: colors[Math.floor(Math.random() * colors.length)]
  }));
  const t0 = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(b => {
      b.x += b.vx; b.y += b.vy; b.r += b.vr;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r);
      ctx.fillStyle = b.c; ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); ctx.restore();
    });
    if (now - t0 < 4000 && bits.some(b => b.y < cv.height + 20)) requestAnimationFrame(frame);
    else cv.remove();
  })(t0);
}

function render() {
  const L = level(), lost = livesLost();

  ui.player.textContent = settings.gamer;
  clear(ui.tags);
  ui.tags.append(el("span", { class: "tag" }, LANGUAGES[settings.lang].name), el("span", { class: "tag" }, L.name),
    el("span", { class: "tag" }, MODES[settings.mode].name));
  ui.stats.textContent = `Wins ${stats.w}, losses ${stats.l}, streak ${stats.streak} (best ${stats.best})`;
  updateSoundBtn();

  const stage = Math.floor((game.level - 1) / REWARD_EVERY) + 1;
  let filled = run.cleared % REWARD_EVERY;
  if (game.over && game.won && filled === 0) filled = REWARD_EVERY;
  clear(ui.prog);
  ui.prog.append(el("span", {}, `Level ${game.level} · Stage ${stage} · ${LEVELS[game.tier].name} questions`));
  for (let i = 0; i < REWARD_EVERY; i++) ui.prog.append(el("span", { class: "pip" + (i < filled ? " on" : "") }));
  ui.prog.setAttribute("aria-label", `Level ${game.level}, stage ${stage}, ${filled} of ${REWARD_EVERY} levels cleared in this stage`);

  const isCode = game.mode === "code";
  ui.qLabel.textContent = isCode ? "Code challenge" : "Question";
  clear(ui.qText);
  clear(ui.code);
  ui.code.hidden = !isCode;
  if (isCode) {
    ui.qText.append("Type the missing code.");
    const pattern = [...game.word].map(c => c === " " ? " " : (game.got.has(c) || game.over ? c : "_")).join("");
    const pieces = game.question.split("____");
    pieces.forEach((part, i) => {
      ui.code.append(highlight(part, settings.lang));
      if (i < pieces.length - 1) ui.code.append(el("mark", {}, pattern));
    });
    ui.code.setAttribute("aria-label", "Code with a missing part: " + game.question.replace(/____/g, "blank"));
  } else {
    ui.qText.append(game.question);
    if (game.over) ui.qText.append(" ", el("mark", {}, game.word));
  }
  ui.letters.textContent = `${letterCount(game.word)} letters`;
  renderTimer();

  const shown = partsShown();
  ui.parts.forEach((p, i) => {
    p.classList.toggle("on", i < shown);
    p.classList.toggle("new", i === game.lastPart && i < shown && !game.over);
  });
  ui.stage.classList.toggle("danger", L.lives - lost <= 1 && !game.over);
  ui.lives.textContent = "♥".repeat(heartsLeft()) + "♡".repeat(Math.min(L.lives, lost));
  ui.lives.setAttribute("aria-label", `${heartsLeft()} of ${L.lives} hearts left`);

  clear(ui.word);
  [...game.word].forEach(c => {
    if (c === " ") return ui.word.append(el("span", { class: "t sp" }));
    const known = game.got.has(c);
    ui.word.append(el("span", { class: "t" + (known ? " found" : game.over ? " miss" : "") },
      known || game.over ? c.toUpperCase() : ""));
  });
  ui.word.setAttribute("aria-label", "Answer: " + [...game.word].map(c =>
    c === " " ? "space" : (game.got.has(c) || game.over ? c : "blank")).join(", "));

  for (const [k, b] of Object.entries(ui.keys)) {
    b.className = game.got.has(k) ? "hit" : game.miss.has(k) ? "no" : "";
    b.disabled = game.over || game.got.has(k) || game.miss.has(k);
  }
  ui.guessInput.disabled = game.over;
  ui.guessBtn.disabled = game.over;

  renderHints();
}

function renderHints() {
  const lost = livesLost(), L = level(), pro = settings.level === "pro";
  const cost = hintCost(), left = hintsLeft();
  ui.revBtn.hidden = pro;
  ui.revBtn.textContent = cost === 0 ? `Free hint (${left}/${FREE_HINTS} left)` : "Reveal a letter (−1 heart)";
  ui.revBtn.disabled = game.over || (cost > 0 && lost >= L.lives - 1);
  ui.hintInfo.hidden = pro;
  if (settings.level === "beginner") {
    const pips = "●".repeat(left) + "○".repeat(FREE_HINTS - left);
    ui.hintInfo.textContent = left > 0
      ? `Free hints today ${pips}. They recharge tomorrow (in ${untilTomorrow()}).`
      : `No free hints left today ${pips}. They recharge tomorrow (in ${untilTomorrow()}); hints cost a heart until then.`;
  } else ui.hintInfo.textContent = "Each hint costs a heart.";
}

document.addEventListener("DOMContentLoaded", () => {
  buildSetup();
  buildGame();
  document.getElementById("app").append(el("h1", {}, "Hang the Bug"), ui.setup, ui.game);
  setInterval(() => { if (!ui.game.hidden && game.word) { refreshDaily(); renderHints(); } }, 60000);
  document.addEventListener("keydown", e => {
    if (ui.game.hidden || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (e.target instanceof HTMLInputElement) return; 
    if (/^[a-zA-Z]$/.test(e.key)) { e.preventDefault(); guess(e.key.toLowerCase()); }
  });
});
