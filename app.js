/* 她说没事 v7 · 六幕深情版统一引擎
   核心设计：
   1. 首页单入口进入章节选择；章节采用 1、2、3、4、5 清晰数字编号 + 终章，不出现 A/B/C/D/E。
   2. 预留多人物扩展结构（window.CHARACTERS），现阶段聚焦精磨林知夏 1 人故事线。
   3. 第 1–5 章自由解锁，终章《后来》需完成第 1–5 章后自动解锁。
   4. iPhone 17/18 Pro 拟真手机界面 + 六幕长剧情 + 5 阶心情天气 + 坦诚/共情双维结局判定。 */
(() => {
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const mqDesk = window.matchMedia('(min-width: 1024px)');
const isDesk = () => mqDesk.matches;

const CHARACTERS = window.CHARACTERS || [{
  id: 'zhixia', name: '林知夏', major: '视觉传达',
  tagline: '外柔内倔，习惯把委屈藏起来', avatar: 'assets/avatar_zhixia.jpg',
  intro: '第 1 至 5 章为校园日常，全部开放、可自由挑选；走完前五章后，毕业后的终章《后来》才会为你解锁。',
  traits: [],
}];
const STORIES = (window.STORIES || []).map(s => ({ characterId: 'zhixia', ...s }));
const SHOTS = (window.GAME_MEDIA && window.GAME_MEDIA.shots) || {};
const STORY_MAP = {};
STORIES.forEach(s => {
  STORY_MAP[s.id] = s;
  if (!s.isFinale && s.order) STORY_MAP[String(s.order)] = s;
});
const charStories = cid => STORIES.filter(s => s.characterId === cid);
const campusStoriesOf = cid => charStories(cid).filter(s => !s.isFinale);

const MOODS = [
  { key: 'storm',  name: '雷暴', desc: '她已经把心门关上了。' },
  { key: 'rain',   name: '阴雨', desc: '她在等，但不会先开口。' },
  { key: 'cloudy', name: '多云', desc: '她的防线松动了一点。' },
  { key: 'partly', name: '微晴', desc: '心结松开了，但还在等你最后一步。' },
  { key: 'clear',  name: '放晴', desc: '她的心真正暖回来了。' },
];
const EXPR_LABEL = { calm: '平静', cold: '冷战', angry: '疏离', hurt: '委屈', soft: '软化', happy: '原谅' };
const ZOOM = [1.45, 1.72, 1.98, 2.22, 2.42];
const TONE = {
  storm:  'saturate(.58) brightness(.78)',
  rain:   'saturate(.80) brightness(.88)',
  cloudy: 'saturate(.95) brightness(.96)',
  partly: 'saturate(1.04) sepia(.06) brightness(1.01)',
  clear:  'saturate(1.14) sepia(.12) brightness(1.05)',
};
const TONE_BY_MOOD = [TONE.storm, TONE.rain, TONE.cloudy, TONE.partly, TONE.clear];
const TABS = [
  { id: 'zhixia',  label: '知夏',   icon: '#tab-chat' },
  { id: 'susu',    label: '苏苏',   icon: '#tab-friend' },
  { id: 'moments', label: '朋友圈', icon: '#tab-moments' },
];
const SAVE_KEY = 'coax_her_done_v8';
const CAMPUS_AFFINITY = { best: 22, good: 16, surface: 6, cool: -5, bad: -12 };
const FINALE_AFFINITY = { best: 30, good: 22, surface: 8, cool: -8, bad: -18 };
const MAX_CAMPUS_CHAPTER = 22;
const MAX_FINALE_DELTA = 30;
const VIDEO_UNLOCK_PCT = 90;

function fmtPct(n, withPlus = true) {
  if (n > 0) return (withPlus ? '+' : '') + n + '%';
  return n + '%';
}

function loadSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch { return {}; }
}
function tierToPct(st, tier) {
  const table = st && st.isFinale ? FINALE_AFFINITY : CAMPUS_AFFINITY;
  return tier in table ? table[tier] : 0;
}
function savedEntryPct(st, entry) {
  if (!entry) return 0;
  if (typeof entry === 'object' && typeof entry.pct === 'number') return entry.pct;
  if (typeof entry === 'object' && entry.tier) return tierToPct(st, entry.tier);
  return st && st.isFinale ? 8 : 6;
}
function saveDone(id, endingTitle, endingTier) {
  const st = STORY_MAP[id];
  const pct = tierToPct(st, endingTier);
  const prev = state.completed[id];
  const prevPct = prev ? savedEntryPct(st, prev) : -999;
  if (!prev || pct >= prevPct) {
    state.completed[id] = { title: endingTitle, tier: endingTier, pct };
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state.completed)); } catch {}
  }
}
function campusDoneCount(cid = state.characterId) {
  return campusStoriesOf(cid).filter(s => Boolean(state.completed[s.id])).length;
}
function isFinaleUnlocked(cid = state.characterId) {
  const list = campusStoriesOf(cid);
  return list.length > 0 && campusDoneCount(cid) >= list.length;
}
function campusAffinitySum(cid = state.characterId) {
  return campusStoriesOf(cid).reduce((sum, s) => sum + (state.completed[s.id] ? savedEntryPct(s, state.completed[s.id]) : 0), 0);
}
function finaleSavedDelta(cid = state.characterId) {
  const fin = charStories(cid).find(s => s.isFinale);
  if (!fin || !state.completed[fin.id]) return null;
  return savedEntryPct(fin, state.completed[fin.id]);
}
function overallAffinityTotal(cid = state.characterId) {
  const base = campusAffinitySum(cid);
  const finDelta = finaleSavedDelta(cid);
  return Math.max(-100, Math.min(100, base + (finDelta !== null ? finDelta : 0)));
}
function storyChapterLabel(st) {
  return st.isFinale ? '终章' : `第 ${st.order} 章`;
}
function storyBadgeText(st) {
  return st.isFinale ? '终' : String(st.order);
}
function displayStoryTitle(st) {
  return st.isFinale ? `终章 · ${st.title}` : `第 ${st.order} 章 · ${st.title}`;
}
function hashStoryKey(st) {
  return st.isFinale ? 'F' : String(st.order);
}

/* ---------------- 全局状态 ---------------- */
const state = {
  started: false,
  screen: 'title',
  characterId: CHARACTERS[0].id,
  storyId: STORIES[0] ? STORIES[0].id : 'A',
  pendingIntroId: STORIES[0] ? STORIES[0].id : 'A',
  completed: loadSaved(),
  previewAffinity: null,
};

const curStory = () => STORY_MAP[state.storyId] || STORIES[0];
const curScene = () => curStory().scenes[state.scene];

function resetStory(id) {
  const st = STORY_MAP[id] || STORIES[0];
  const baseAff = st.isFinale ? campusAffinitySum(st.characterId) : 0;
  Object.assign(state, {
    started: true,
    characterId: st.characterId,
    storyId: st.id,
    finaleBaseAffinity: baseAff,
    previewAffinity: null,
    act: 1,
    step: 'act1_open',
    scene: st.mainScene,
    view: 'talk',            // 'talk' | 'inspect'
    visited: new Set(),
    mood: 1,                 // 0 雷暴 | 1 阴雨 | 2 多云 | 3 微晴 | 4 放晴
    honesty: 0,
    empathy: 0,
    expr: 'cold',
    actions: st.startActions,
    money: st.startMoney,
    clock: st.startClock,
    clues: [],
    items: new Set(),
    usedItems: new Set(),
    seenSpots: new Set(),
    flags: {
      admittedLie: false,
      hitCore: false,
      bonusHit: false,
      gotSpecialHelp: false,
      usedSpecialHelp: false,
      gaveWarmWell: false,
      usedCareItem: false,
      usedTrap: false,
      mutualTalk: false,
      snapped: false,
      susuFollowup: false,
      act6Acts: 0,
    },
    history: [],
    queue: [],
    onDone: null,
    awaiting: false,
    phoneTab: 'zhixia',
    readTabs: new Set(['zhixia']),
    typingShown: false,
    raining: false,
  });
}

/* ---------------- 电影级实景镜头系统 ---------------- */
function cam(snap = false) {
  const stage = $('[data-stage]');
  const img = $('[data-bg] img');
  if (!stage || !img || !state.started) return;
  const sc = curScene();
  if (!sc) return;
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  if (!W || !H) return;

  const tall = W < H;
  const src = `assets/${tall ? 'p' : 'l'}${sc.photo}.webp`;
  const isFirst = !img.dataset.framed;
  if (img.getAttribute('src') !== src) img.src = src;

  const iw = tall ? 1152 : 2048;
  const ih = tall ? 2048 : 1152;
  const baseScale = Math.max(W / iw, H / ih);
  const w = iw * baseScale;
  const h = ih * baseScale;

  const shot = SHOTS[sc.photo] || { p: [50, 42], l: [50, 45], ap: [86, 48], al: [84, 48] };
  const talking = sc.hasHeroine && state.view === 'talk';
  const z = sc.away ? 2.6 : (talking ? ZOOM[state.mood] : 1);
  const f = sc.away ? (tall ? shot.ap : shot.al) : (tall ? shot.p : shot.l);
  const clamp = (v, min) => Math.min(0, Math.max(min, v));
  const targetY = sc.away ? 0.48 : (talking ? 0.30 : 0.50);
  const x = clamp(W / 2 - (f[0] / 100) * w * z, W - w * z);
  const y = clamp(H * targetY - (f[1] / 100) * h * z, H - h * z);

  if (snap || isFirst) img.classList.add('is-snap');
  img.style.width = w + 'px';
  img.style.height = h + 'px';
  img.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
  img.style.filter = talking ? TONE_BY_MOOD[state.mood] : 'none';
  if (snap || isFirst) {
    void img.offsetWidth;
    img.classList.remove('is-snap');
    img.dataset.framed = '1';
  }
}

/* ---------------- 路由与页面切换 ---------------- */
function show(name, push = true) {
  state.screen = name;
  $$('.screen').forEach(s => s.classList.toggle('is-active', s.dataset.screen === name));
  if (push) {
    const suffix = (name === 'game' || name === 'map' || name === 'ending') ? `:${hashStoryKey(curStory())}` : '';
    history.replaceState(null, '', '#' + name + suffix);
  }
  if (name === 'cases') renderCases();
  if (name === 'map') renderMap();
  if (name === 'ending') renderEnding();
  if (name === 'game') { cam(true); requestAnimationFrame(() => cam(true)); }
}

function route() {
  const raw = (location.hash || '#title').slice(1);
  const [h, sid] = raw.split(':');
  const resolved = (sid && STORY_MAP[sid]) ? STORY_MAP[sid].id : (state.started ? state.storyId : (STORIES[0] ? STORIES[0].id : 'A'));
  closeSheets(false);

  if (h.startsWith('game') || h === 'map' || h.startsWith('ending')) {
    if (!state.started || (sid && resolved !== state.storyId)) {
      startStory(resolved, false);
    }
    if (h === 'ending' || h === 'ending-90' || h === 'ending-100' || h === 'ending-video-pc' || h === 'ending-video-mobile') {
      const mode = h === 'ending' ? 'low' : (h === 'ending-90' ? 'mid90' : 'full100');
      if (!state.history.length || mode !== 'low') {
        fillSampleHistory(mode);
      }
      show('ending', false);
      if (h === 'ending-video-pc' || h === 'ending-video-mobile') {
        openVideoModal(h === 'ending-video-mobile' ? 'mobile' : 'pc');
      }
      return;
    }
    if (h === 'map') { show('map', false); return; }
    if (curStory().isFinale && state.finaleBaseAffinity === 0) {
      state.finaleBaseAffinity = 66;
      renderHUD();
    }
    show('game', false);
    if (h === 'game-choices') { flushToChoices(); }
    if (h === 'game-inspect') { flushToChoices(); setView('inspect', false); }
    if (h === 'game-side') {
      const sideId = curStory().places[1].id;
      enterScene(sideId, 0, false);
      flushToChoices();
    }
    if (h === 'game-phone') { flushToChoices(); openSheet('phone'); }
    if (h === 'game-moments') {
      flushToChoices();
      openTab('moments');
      openSheet('phone');
    }
    if (h === 'game-notes') { flushToChoices(); openSheet('notes'); }
    cam(true);
    requestAnimationFrame(() => cam(true));
    return;
  }
  show(h === 'cases' ? 'cases' : 'title', false);
}

function flushToChoices() {
  while (state.awaiting && state.queue.length) nextLine();
}

/* ---------------- 人物栏与章节目录（1–5 章清晰编号 + 终章锁定 + 多人物扩展位） ---------------- */
function renderCharacterIntro() {
  const charListEl = $('[data-char-list]');
  charListEl.innerHTML = '';
  const activeChar = CHARACTERS.find(c => c.id === state.characterId) || CHARACTERS[0];

  CHARACTERS.forEach(ch => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'char-card';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(ch.id === activeChar.id));
    b.innerHTML = `
      <img src="${ch.avatar}" alt="${ch.name}" width="100" height="100">
      <div class="char-card-body">
        <p class="char-who"><span>${ch.name}</span><span class="char-major">${ch.major}</span></p>
        <p class="char-sub">${ch.tagline}</p>
      </div>`;
    b.addEventListener('click', () => {
      if (state.characterId === ch.id) return;
      state.characterId = ch.id;
      renderCases();
    });
    charListEl.appendChild(b);
  });

  const introEl = $('[data-char-intro]');
  if (introEl) introEl.textContent = activeChar.intro;
  const traitsEl = $('[data-char-traits]');
  if (traitsEl) {
    traitsEl.innerHTML = (activeChar.traits || [])
      .map(t => `<div><dt>${t.k}</dt><dd>${t.v}</dd></div>`).join('');
    traitsEl.hidden = !(activeChar.traits && activeChar.traits.length);
  }
}

function renderCases() {
  renderCharacterIntro();
  const cid = state.characterId;
  const stories = charStories(cid);
  const campus = campusStoriesOf(cid);
  const doneCampus = campusDoneCount(cid);
  const finaleOpen = isFinaleUnlocked(cid);

  $('[data-campus-count]').textContent = `${doneCampus} / ${campus.length}`;
  $('[data-finale-status]').textContent = finaleOpen ? '已解锁' : `待解锁（${doneCampus}/${campus.length}）`;

  const campusPct = campusAffinitySum(cid);
  const finDelta = finaleSavedDelta(cid);
  const totalPct = overallAffinityTotal(cid);
  const videoUnlocked = finDelta !== null && totalPct >= VIDEO_UNLOCK_PCT;
  const affBox = $('[data-cases-affinity]');
  if (affBox) {
    affBox.classList.toggle('is-max', videoUnlocked);
    affBox.classList.toggle('is-neg', totalPct < 0);
    $('[data-total-affinity]').textContent = totalPct;
    const valWrap = $('[data-total-affinity-wrap]');
    if (valWrap) valWrap.classList.toggle('is-neg', totalPct < 0);
    $('[data-total-affinity-bar]').style.width = Math.max(0, Math.min(100, totalPct)) + '%';

    let subText = `前五章累计 ${fmtPct(campusPct, campusPct > 0)} · 好结局大幅加分、坏结局倒扣分 · 终章达 90% 以上解锁两段专属视频`;
    if (videoUnlocked) {
      subText = totalPct >= 100
        ? '已达成 100% 满额完美好感 · 两段专属纪念视频已永久解锁'
        : `已达 ${totalPct}%（过 90% 解锁线）· 两段专属视频已解锁，距 100% 满额差 ${100 - totalPct}%`;
    } else if (totalPct < 0) {
      subText = `当前处于负好感（${totalPct}%），重温失利章节打出好结局即可快速回暖；终章达 90% 以上解锁两段专属视频`;
    }
    $('[data-total-affinity-sub]').textContent = subText;
    $('[data-open-video]').hidden = !videoUnlocked;
  }

  const list = $('[data-case-list]');
  list.innerHTML = '';

  stories.forEach(st => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    const locked = Boolean(st.isFinale && !finaleOpen);
    b.className = 'case'
      + (st.isFinale ? ' is-finale' : '')
      + (locked ? ' is-locked' : '');
    if (locked) b.setAttribute('aria-disabled', 'true');

    const saved = state.completed[st.id];
    const doneTitle = typeof saved === 'string' ? saved : (saved && saved.title);
    const doneTier = typeof saved === 'object' && saved ? saved.tier : '';
    const donePct = saved ? savedEntryPct(st, saved) : 0;
    const isWarmDone = doneTier === 'best' || doneTier === 'good';
    const thumbPhoto = st.scenes[st.mainScene].photo;

    let statusHtml = '<span class="is-playable">点击开始</span>';
    if (locked) {
      statusHtml = `<span class="is-lock-text">完成第 1–${campus.length} 章解锁（${doneCampus} / ${campus.length}）</span>`;
    } else if (doneTitle) {
      const cls = donePct < 0 ? 'is-done is-neg' : (isWarmDone ? 'is-done' : 'is-done is-scar');
      statusHtml = `<span class="${cls}">已达成 · ${doneTitle}（好感 ${fmtPct(donePct)}）</span>`;
    }

    const badgeHtml = st.isFinale
      ? `<span class="case-badge">${locked ? '<svg class="ic"><use href="#i-lock"/></svg>未解锁' : '终章'}</span>`
      : '';
    const thumbLockHtml = locked
      ? '<span class="case-thumb-lock" aria-hidden="true"><svg class="ic"><use href="#i-lock"/></svg></span>'
      : '';
    const cardTitle = st.isFinale ? `终章 · ${st.title}` : st.title;

    b.innerHTML = `
      <span class="case-num" aria-hidden="true">${storyBadgeText(st)}</span>
      <span class="case-title-row">
        <span class="case-title">${cardTitle}</span>
        ${badgeHtml}
      </span>
      <span class="case-thumb">
        <img src="assets/l${thumbPhoto}.webp" alt="${st.title}" loading="lazy">
        ${thumbLockHtml}
      </span>
      <span class="case-surface">${st.surface}</span>
      <span class="case-meta"><span>${st.mins}</span>${statusHtml}</span>`;

    b.addEventListener('click', () => {
      if (locked) {
        const left = campus.length - doneCampus;
        toast(`还差 ${left} 章未完成，走完第 1–${campus.length} 章后自动解锁终章《${st.title}》`);
        return;
      }
      openIntro(st);
    });
    li.appendChild(b);
    list.appendChild(li);
  });
}

function openIntro(st) {
  state.pendingIntroId = st.id;
  const d = $('[data-intro]');
  $('[data-intro-case]').textContent = `${storyChapterLabel(st)} · ${st.mins}`;
  $('[data-intro-title]').textContent = st.isFinale ? `终章 · ${st.title}` : st.title;
  $('[data-intro-surface]').textContent = st.surface;
  $('[data-intro-text]').textContent = st.intro;
  const bondEl = $('[data-intro-bond]');
  if (bondEl) {
    if (st.isFinale) {
      const base = Math.max(-100, Math.min(100, campusAffinitySum(st.characterId)));
      bondEl.hidden = false;
      bondEl.innerHTML = `结合第 1–5 章的结局，你当前带着 <strong>${base}%</strong> 的基础好感度进入终章；终章表现好最高可再加 <strong>+30%</strong>（失利则会倒扣），最终达到 <strong>90% 以上</strong>即可解锁两段专属奖励视频！`;
    } else {
      bondEl.hidden = true;
    }
  }
  d.showModal();
}
$('[data-intro]').addEventListener('close', e => {
  if (e.target.returnValue === 'start') startStory(state.pendingIntroId, true);
});

/* ---------------- 启动故事与场景切换 ---------------- */
function startStory(id, go = true) {
  resetStory(id);
  const st = curStory();
  $('[data-case-name]').textContent = displayStoryTitle(st);
  $('[data-max-actions]').textContent = st.startActions;
  $('[data-prefs]').innerHTML = st.prefs.map(p => `<li>${p}</li>`).join('');
  updateBattery(st.battery ?? 68);
  renderNotebook();
  renderPhone();
  if (go) show('game');
  enterScene(st.mainScene, 0, true);
  if (isDesk()) setTimeout(showTyping, 2800);
}

function updateBattery(pct) {
  const val = Math.max(5, Math.min(100, Number(pct) || 68));
  const num = $('[data-battery]');
  const fill = $('[data-battery-fill]');
  const wrap = $('[data-bat-wrap]');
  if (num) num.textContent = val;
  if (fill) fill.style.width = val + '%';
  if (wrap) wrap.classList.toggle('is-low', val <= 25);
}

let islandTimer = null;
function showIsland(text, duration = 3400) {
  const island = $('[data-island]');
  const label = $('[data-island-text]');
  if (!island || !label) return;
  label.textContent = text;
  island.classList.add('is-live');
  clearTimeout(islandTimer);
  islandTimer = setTimeout(() => {
    island.classList.remove('is-live');
  }, duration);
}

function enterScene(sceneId, cost = 0, isOpening = false) {
  const st = curStory();
  if (cost) {
    state.actions = Math.max(0, state.actions - cost);
    state.clock += 5 * cost;
  }
  state.scene = sceneId;
  const sc = st.scenes[sceneId];
  $('[data-bg]').innerHTML = '<img alt="">';
  $('[data-scene-name]').textContent = sc.name;

  state.view = sc.hasHeroine ? 'talk' : 'inspect';
  syncStageView();
  renderHotspots();
  renderHUD();

  const first = !state.visited.has(sceneId);
  state.visited.add(sceneId);

  if (sc.hasHeroine) {
    if (isOpening) {
      setExpr('cold');
      let openingLines = sc.opening;
      if (st.isFinale) {
        const b = state.finaleBaseAffinity;
        const echo = b >= 75
          ? `一路走到现在，前五章的回忆为你攒下了 ${b}% 的深厚好感——今晚好好接住她，就能跨过 90% 甚至直达 100%。`
          : b >= 45
            ? `结合前五章的结局，你们此刻的基础好感度是 ${b}%。她记得你的多次用心，但心底仍留着一点点试探。`
            : b >= 0
              ? `前五章的磕绊让基础好感度停在 ${b}%。今晚出租屋里的空气有些凉，需要更耐心地听懂她。`
              : `前五章留下的裂痕让基础好感度降到了 ${b}%（负好感）。今晚要格外坦诚，才能把她的心一点点暖回来。`;
        openingLines = [{ who: '', text: echo }].concat(sc.opening);
      }
      say(openingLines, renderChoices);
    } else {
      say([{ who: '', text: sc.returnLine }], renderChoices);
    }
  } else {
    say([{ who: '', text: first ? sc.firstLine : sc.returnLine }], renderChoices);
  }

  if (cost && state.actions === 0 && !sc.hasHeroine) {
    toast('行动点用完了，快回她身边吧');
  }
}

/* ---------------- 对话模式 ↔ 环顾四周 ---------------- */
function setView(mode, speak = true) {
  const sc = curScene();
  if (!sc.hasHeroine && mode === 'talk') return;
  state.view = mode;
  syncStageView();
  renderHotspots();
  if (mode === 'inspect') {
    if (speak) {
      say([{ who: '', text: '你不动声色地环顾了一下四周。点一点画面或下方的物件，留意被忽略的细节。' }], renderChoices);
    } else {
      renderChoices();
    }
  } else {
    if (speak) {
      say([{ who: '', text: '你把视线收回到她身上。' }], renderChoices);
    } else {
      renderChoices();
    }
  }
}

function syncStageView() {
  const sc = curScene();
  const talking = sc.hasHeroine && state.view === 'talk';
  $('[data-hotspots]').hidden = talking;
  $('[data-inspect-tray]').hidden = talking;
  $('[data-rain-layer]').classList.toggle('is-on', state.raining);
  cam();

  const tag = $('[data-stage-tag]');
  tag.textContent = talking ? `林知夏 · ${EXPR_LABEL[state.expr] || MOODS[state.mood].name}` : sc.name;

  const vBtn = $('[data-toggle-view]');
  if (!sc.hasHeroine) {
    vBtn.hidden = true;
  } else {
    vBtn.hidden = false;
    vBtn.classList.toggle('is-inspecting', !talking);
    $('[data-view-icon]').setAttribute('href', talking ? '#i-eye' : '#i-user');
    $('[data-view-label]').textContent = talking ? '环顾四周' : '回到她身边';
    const unseen = sc.hotspots.filter(h => !state.seenSpots.has(h.id)).length;
    const cnt = $('[data-view-count]');
    cnt.textContent = unseen;
    cnt.hidden = !talking || unseen === 0;
  }
}

function renderHotspots() {
  const sc = curScene();
  const wrap = $('[data-hotspots]');
  const tray = $('[data-inspect-tray]');
  wrap.innerHTML = '';
  tray.innerHTML = '';

  sc.hotspots.forEach(h => {
    const seen = state.seenSpots.has(h.id);
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'hotspot' + (seen ? ' is-seen' : '');
    pin.style.left = h.x + '%';
    pin.style.top = h.y + '%';
    pin.setAttribute('aria-label', `查看：${h.label}`);
    pin.innerHTML = `<span class="ring" aria-hidden="true"><svg class="ic"><use href="#i-check"/></svg></span>${h.label}`;
    pin.addEventListener('click', () => inspectSpot(h));
    wrap.appendChild(pin);

    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'inspect-chip' + (seen ? ' is-seen' : '');
    chip.innerHTML = `<span>${h.label}</span><span class="chip-state">${seen ? '已查看' : '查看'}</span>`;
    chip.addEventListener('click', () => inspectSpot(h));
    tray.appendChild(chip);
  });
}

function inspectSpot(h) {
  if (state.awaiting) return toast('先点对话框把这句话看完');
  state.seenSpots.add(h.id);
  if (h.flag) state.flags[h.flag] = true;
  if (h.clue) addClue(h.clue);
  renderHotspots();
  syncStageView();
  say(h.lines, renderChoices);
}

/* ---------------- 六幕深情状态机（全六章共用） ---------------- */
function getChoices() {
  const st = curStory();
  const sc = curScene();
  const S = st.script;

  // 1) 非主场景（探索与商店）
  if (!sc.hasHeroine) {
    const list = [];
    if (sc.shop) {
      sc.shop.forEach(entry => {
        if (!state.items.has(entry.item) && state.seenSpots.has(entry.needSpot)) {
          list.push({
            id: 'buy_' + entry.item,
            text: entry.text,
            wide: true,
            buy: entry.item,
            reply: [{ who: '', text: entry.reply }],
          });
        }
      });
    }
    const backName = st.scenes[st.mainScene].name;
    list.push({ id: 'back_main', text: `回到${backName}找她`, goScene: st.mainScene, cost: 1, next: true, wide: true });
    return list;
  }

  // 2) 主场景 · 环顾四周
  if (state.view === 'inspect') {
    return [{ id: 'back_to_her', text: '收起视线，回到她身边', next: true, wide: true, action: () => setView('talk', true) }];
  }

  // 3) 主场景 · 六幕对话流程
  switch (state.step) {

    case 'act1_open':
      return S.act1Open.map(c => ({
        ...c,
        after: () => triggerSusuFollowup('act1_hub'),
      }));

    case 'act1_hub': {
      const list = [
        { id: 'hub_look', text: S.hubLookText, action: () => setView('inspect', true) },
        { id: 'hub_next', text: S.hubNextText, next: true, action: () => enterAct2() },
      ];
      const warmKey = Object.keys(st.items).find(k => st.items[k].kind === 'warm');
      const trapKey = Object.keys(st.items).find(k => st.items[k].kind === 'trap');

      if (warmKey && state.items.has(warmKey) && !state.usedItems.has(warmKey)) {
        list.push({
          id: 'early_warm', text: `把刚买的${st.items[warmKey].name}递给她`, wide: true,
          action: () => {
            state.usedItems.add(warmKey);
            renderNotebook();
            if (state.mood >= 2) {
              state.flags.gaveWarmWell = true;
              state.empathy += 1;
              recordHistory(S.earlyWarmOk.you, S.earlyWarmOk.thought, 0);
              say(S.earlyWarmOk.reply, () => enterAct2());
            } else {
              recordHistory(S.earlyWarmCold.you, S.earlyWarmCold.thought, 0);
              say(S.earlyWarmCold.reply, renderChoices);
            }
          },
        });
      }
      if (trapKey && state.items.has(trapKey) && !state.usedItems.has(trapKey)) {
        list.push({
          id: 'early_trap', text: `把${st.items[trapKey].name}递给她`, wide: true,
          action: () => {
            state.usedItems.add(trapKey);
            state.flags.usedTrap = true;
            renderNotebook();
            state.honesty -= 1;
            state.empathy -= 1;
            const before = state.mood;
            setMood(state.mood - 1);
            recordHistory(S.earlyTrap.you, S.earlyTrap.thought, state.mood - before);
            say(S.earlyTrap.reply, renderChoices);
          },
        });
      }
      return list;
    }

    case 'act2_subtext':
      return S.act2Choices.map(c => ({
        ...c,
        after: () => enterAct3(),
      }));

    case 'act3_truth':
      return S.act3Choices.map(c => ({
        ...c,
        after: () => {
          if (c.admitLie) state.flags.admittedLie = true;
          enterAct4();
        },
      }));

    case 'act4_pushback':
      return S.act4Choices.map(c => ({
        ...c,
        after: () => enterAct5(),
      }));

    case 'act5_core':
      return S.act5Choices.map(c => ({
        ...c,
        after: () => {
          if (c.hitCore) {
            state.flags.hitCore = true;
            if (S.act5BonusClue && state.clues.includes(S.act5BonusClue) && S.act5BonusChoices) {
              state.step = 'act5_bonus';
              renderChoices();
              return;
            }
          }
          enterAct6();
        },
      }));

    case 'act5_bonus':
      return S.act5BonusChoices.map(c => ({
        ...c,
        after: () => {
          if (c.bonusHit) state.flags.bonusHit = true;
          enterAct6();
        },
      }));

    case 'act6_action': {
      const list = [];
      if (state.flags.gotSpecialHelp && !state.flags.usedSpecialHelp && S.act6Special) {
        list.push({
          id: 'a6_special', text: S.act6Special.text,
          wide: true, clueTag: true, breakthrough: true,
          effect: 1, honesty: 1, empathy: 1, thought: S.act6Special.thought,
          reply: S.act6Special.reply,
          after: () => { state.flags.usedSpecialHelp = true; state.flags.act6Acts++; maybeNextFinal(); },
        });
      }

      Object.keys(st.items).forEach(key => {
        if (!state.items.has(key) || state.usedItems.has(key)) return;
        const meta = st.items[key];
        const cfg = S.act6Items && S.act6Items[key];
        if (!cfg) return;

        if (meta.kind === 'warm') {
          list.push({
            id: 'a6_item_' + key, text: cfg.text, wide: true,
            action: () => {
              state.usedItems.add(key);
              renderNotebook();
              const before = state.mood;
              if (state.mood >= 2) {
                setMood(state.mood + 1);
                state.empathy += 1;
                state.flags.gaveWarmWell = true;
                recordHistory(cfg.okYou, cfg.okThought, state.mood - before);
                say(cfg.okReply, () => { state.flags.act6Acts++; maybeNextFinal(); });
              } else {
                recordHistory(cfg.coldYou, cfg.coldThought, 0);
                say(cfg.coldReply, () => { state.flags.act6Acts++; maybeNextFinal(); });
              }
            },
          });
        } else if (meta.kind === 'care') {
          list.push({
            id: 'a6_item_' + key, text: cfg.text, wide: true,
            effect: 1, honesty: 1, empathy: 1, thought: cfg.thought, reply: cfg.reply,
            after: () => {
              state.usedItems.add(key);
              renderNotebook();
              state.flags.usedCareItem = true;
              state.flags.act6Acts++;
              maybeNextFinal();
            },
          });
        } else {
          list.push({
            id: 'a6_item_' + key, text: cfg.text, wide: true,
            effect: -1, honesty: -1, empathy: -1, thought: cfg.thought, reply: cfg.reply,
            after: () => {
              state.usedItems.add(key);
              state.flags.usedTrap = true;
              renderNotebook();
              state.flags.act6Acts++;
              maybeNextFinal();
            },
          });
        }
      });

      list.push({
        id: 'a6_to_final',
        text: state.flags.act6Acts > 0 ? S.act6NextWithActs : S.act6NextPlain,
        next: true, wide: true,
        action: () => { state.step = 'act6_final'; renderChoices(); },
      });
      return list;
    }

    case 'act6_final':
      return S.act6Final.map(c => ({
        ...c,
        after: () => {
          if (c.mutual) state.flags.mutualTalk = true;
          if (c.snap) state.flags.snapped = true;
          finishStory();
        },
      }));
  }
  return [];
}

function triggerSusuFollowup(nextStep) {
  const st = curStory();
  state.step = nextStep;
  state.clock = Math.max(state.clock, st.startClock + 2);
  if (!state.flags.susuFollowup) {
    state.flags.susuFollowup = true;
    state.readTabs.delete('susu');
    renderPhone();
    showIsland('苏苏发来新消息', 3800);
    toast('手机震了一下：苏苏发来新消息');
  }
  renderHUD();
  renderChoices();
}

function enterAct2() {
  const st = curStory();
  state.act = 2;
  state.step = 'act2_subtext';
  state.clock = Math.max(state.clock, st.acts[2].minClock);
  renderHUD();
  if (!state.typingShown) showTyping();
  say(st.script.act2Intro, renderChoices);
}

function enterAct3() {
  const st = curStory();
  state.act = 3;
  state.step = 'act3_truth';
  state.clock = Math.max(state.clock, st.acts[3].minClock);
  renderHUD();
  say(st.script.act3Intro, renderChoices);
}

function enterAct4() {
  const st = curStory();
  state.act = 4;
  state.step = 'act4_pushback';
  state.clock = Math.max(state.clock, st.acts[4].minClock);
  renderHUD();
  say(st.script.act4Intro, renderChoices);
}

function enterAct5() {
  const st = curStory();
  state.act = 5;
  state.step = 'act5_core';
  state.clock = Math.max(state.clock, st.acts[5].minClock);
  renderHUD();
  say(st.script.act5Intro, renderChoices);
}

function enterAct6() {
  const st = curStory();
  state.act = 6;
  state.step = 'act6_action';
  state.clock = Math.max(state.clock, st.acts[6].minClock);
  state.raining = !!st.rainAtAct6;
  syncStageView();
  renderHUD();
  say(st.script.act6Intro, renderChoices);
}

function maybeNextFinal() {
  if (state.flags.act6Acts >= 2) {
    state.step = 'act6_final';
  }
  renderChoices();
}

function finishStory() {
  const cid = curStory().characterId;
  const prevUnlocked = isFinaleUnlocked(cid);
  const res = evaluateEnding();
  saveDone(state.storyId, res.ending.title, res.tier);
  if (!prevUnlocked && isFinaleUnlocked(cid)) {
    toast('第 1–5 章已全部体验，终章《后来》已解锁！');
  }
  show('ending');
}

/* ---------------- 对话队列与选项渲染（无剧透高亮 + 锁定提示去重） ---------------- */
function say(lines, done) {
  state.queue = lines.slice();
  state.onDone = done || null;
  $('[data-choices]').hidden = true;
  nextLine();
}

function nextLine() {
  const l = state.queue.shift();
  if (!l) return;
  const sp = $('[data-speaker]');
  sp.textContent = l.who || '';
  sp.hidden = !l.who;
  const line = $('[data-line]');
  line.textContent = l.text;
  line.classList.toggle('is-narration', !l.who);
  if (l.expr) setExpr(l.expr);
  if (state.queue.length) {
    setAwaiting(true);
  } else {
    setAwaiting(false);
    const d = state.onDone; state.onDone = null;
    if (d) d();
  }
}

function setAwaiting(on) {
  state.awaiting = on;
  $('[data-dialogue]').classList.toggle('is-awaiting', on);
  $('[data-next-hint]').hidden = !on;
}

function checkChoiceOpen(c) {
  if (c.needsMin && c.needsFrom) {
    const have = c.needsFrom.filter(k => state.clues.includes(k)).length;
    return { open: have >= c.needsMin, have, need: c.needsMin };
  }
  if (c.needsAny) {
    const ok = c.needsAny.some(k => state.clues.includes(k));
    return { open: ok, have: ok ? 1 : 0, need: 1 };
  }
  return { open: true, have: 0, need: 0 };
}

function renderChoices() {
  const wrap = $('[data-choices]');
  wrap.innerHTML = '';
  const list = getChoices();
  const seenLockHints = new Set();

  const nodes = [];
  list.forEach(c => {
    const gate = checkChoiceOpen(c);
    if (!gate.open) {
      const hintKey = c.lockHint || c.id;
      if (seenLockHints.has(hintKey)) return;
      seenLockHints.add(hintKey);

      const prog = gate.need > 1 ? `（已收集 ${gate.have} / ${gate.need}）` : '';
      const div = document.createElement('div');
      div.className = 'choice is-locked' + (c.wide ? ' is-wide' : '');
      div.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#i-lock"/></svg><span>你隐约觉得还有更关键的话没想明白。<span class="choice-hint">${c.lockHint}${prog}</span></span>`;
      wrap.appendChild(div);
      nodes.push(div);
      return;
    }

    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice'
      + (c.wide ? ' is-wide' : '')
      + (c.next ? ' is-next' : '');
    const tagHtml = c.clueTag ? '<span class="choice-tag">线索推演</span>' : '';
    b.innerHTML = `<span>${c.text}</span>${tagHtml}`;
    b.addEventListener('click', () => choose(c));
    wrap.appendChild(b);
    nodes.push(b);
  });

  // 避免桌面双列出现奇数孤立半宽卡片
  let run = [];
  const flushRun = () => {
    if (run.length % 2 === 1) run[run.length - 1].classList.add('is-wide');
    run = [];
  };
  nodes.forEach(el => {
    if (el.classList.contains('is-wide')) flushRun();
    else run.push(el);
  });
  flushRun();

  wrap.hidden = nodes.length === 0;
}

function choose(c) {
  if (c.goScene) return enterScene(c.goScene, c.cost || 0);
  if (c.buy) return buyItem(c.buy, c.reply);
  if (c.action) return c.action();

  const before = state.mood;
  if (c.effect) setMood(state.mood + c.effect);
  if (c.honesty) state.honesty += c.honesty;
  if (c.empathy) state.empathy += c.empathy;
  if (c.thought) recordHistory(c.text, c.thought, state.mood - before);

  const dlg = $('[data-dialogue]');
  dlg.classList.toggle('is-breakthrough', !!c.breakthrough);
  if (c.breakthrough) setTimeout(() => dlg.classList.remove('is-breakthrough'), 2400);

  say(c.reply || [], c.after || renderChoices);
}

function buyItem(key, reply) {
  const meta = curStory().items[key];
  if (!meta) return;
  if (state.money < meta.price) return toast('预算不够了');
  state.money -= meta.price;
  state.items.add(key);
  renderHUD();
  renderNotebook();
  toast(`已购买：${meta.name}（-¥${meta.price}）`);
  say(reply || [], renderChoices);
}

function recordHistory(you, her, delta) {
  state.history.push({ you, her, delta });
}

function setMood(v) {
  const nv = Math.max(0, Math.min(MOODS.length - 1, v));
  const changed = nv !== state.mood;
  state.mood = nv;
  cam();
  renderHUD();
  if (changed) {
    $$('.hud-mood, .mood-card').forEach(el => {
      el.classList.remove('mood-changed'); void el.offsetWidth; el.classList.add('mood-changed');
    });
  }
}

function setExpr(e) {
  state.expr = e;
  syncStageView();
}

/* ---------------- 线索 / HUD / 小本本 / iPhone UI ---------------- */
function addClue(k) {
  const st = curStory();
  if (!k || !st.clues[k] || state.clues.includes(k)) return;
  state.clues.push(k);
  renderNotebook(k);
  toast('发现线索，已记进她的小本本');
  if (!isDesk() && !$('.screen-game').classList.contains('notes-open')) {
    $('[data-notes-badge]').hidden = false;
  }
  if (!state.awaiting) renderChoices();
}

function liveFinaleDelta() {
  const f = state.flags;
  if (f.snapped || state.mood <= 0 || state.honesty <= -3) return -18;
  const extras = [f.bonusHit, f.usedSpecialHelp, f.gaveWarmWell, f.usedCareItem].filter(Boolean).length;
  let score = 0;
  if (state.mood <= 1 && state.honesty < 0) score -= 8;
  score += Math.max(0, state.mood - 1) * 5;          // 0..15
  score += Math.max(-6, Math.min(5, state.honesty)); // -6..5
  score += Math.max(-4, Math.min(6, Math.floor(state.empathy))); // -4..6
  if (f.hitCore) score += 2;
  if (extras >= 2) score += 2;
  if (f.usedTrap) score = Math.min(score, 8);
  return Math.max(-18, Math.min(MAX_FINALE_DELTA, score));
}

function renderHUD() {
  const st = curStory();
  const m = MOODS[state.mood];
  $$('[data-mood-icon]').forEach(u => u.setAttribute('href', '#w-' + m.key));
  $$('[data-mood-name]').forEach(e => { e.textContent = m.name; });
  $$('[data-mood]').forEach(e => { e.dataset.mood = m.key; });
  $('[data-mood-desc]').textContent = m.desc;

  const act = st.acts[state.act] || st.acts[1];
  $$('[data-act-label]').forEach(e => { e.textContent = act.full; });
  $$('[data-act-short]').forEach(e => { e.textContent = act.short; });

  const hh = String(Math.floor(state.clock / 60) % 24).padStart(2, '0');
  const mm = String(state.clock % 60).padStart(2, '0');
  $$('[data-clock]').forEach(e => { e.textContent = `${hh}:${mm}`; });
  $$('[data-actions]').forEach(e => { e.textContent = state.actions; });
  $$('[data-money]').forEach(e => { e.textContent = state.money; });
  $('[data-pips]').innerHTML = Array.from({ length: st.startActions }, (_, i) => `<span class="${i >= state.actions ? 'is-spent' : ''}"></span>`).join('');

  const bondCard = $('[data-finale-bond]');
  const mobBond = $('[data-mobile-bond]');
  if (st.isFinale) {
    const base = state.finaleBaseAffinity || 0;
    const delta = liveFinaleDelta();
    const livePct = Math.max(-100, Math.min(100, base + delta));
    const sign = fmtPct(delta);
    if (bondCard) {
      bondCard.hidden = false;
      bondCard.classList.toggle('is-neg', livePct < 0);
      $('[data-live-affinity]').textContent = livePct;
      const lwrap = $('[data-live-affinity-wrap]');
      if (lwrap) lwrap.classList.toggle('is-neg', livePct < 0);
      $('[data-live-affinity-bar]').style.width = Math.max(0, Math.min(100, livePct)) + '%';
      $('[data-live-affinity-sub]').textContent = `前五章底分 ${base}% · 本章实时 ${sign}`;
    }
    if (mobBond) {
      mobBond.hidden = false;
      $('[data-live-affinity-mob]').textContent = `${livePct}%`;
      $('[data-live-affinity-mob-sub]').textContent = `底分 ${base}% · 本章 ${sign}`;
    }
  } else {
    if (bondCard) bondCard.hidden = true;
    if (mobBond) mobBond.hidden = true;
  }
}

function renderNotebook(fresh) {
  const st = curStory();
  const il = $('[data-items]');
  const carried = Array.from(state.items).filter(k => !state.usedItems.has(k));
  if (!carried.length) {
    il.innerHTML = '<li class="is-empty">还没有带东西。可以点“换个地方”去周围看看。</li>';
  } else {
    il.innerHTML = carried.map(k => `<li><b>${st.items[k].name}</b><span>¥${st.items[k].price}</span></li>`).join('');
  }

  const totalClues = Object.keys(st.clues).length;
  $('[data-clue-count]').textContent = `${state.clues.length} / ${totalClues}`;
  const ul = $('[data-clues]');
  if (!state.clues.length) {
    ul.innerHTML = '<li class="is-empty">还没有发现线索。点“环顾四周”看看周围，或者翻一翻手机。</li>';
    return;
  }
  ul.innerHTML = state.clues.map(k => `<li class="${k === fresh ? 'is-new' : ''}">${st.clues[k]}</li>`).join('');
  if (fresh) setTimeout(() => { const li = ul.querySelector('.is-new'); if (li) li.classList.remove('is-new'); }, 1600);
}

function renderPhone() {
  const st = curStory();
  const P = st.phone;
  const tabs = $('[data-phone-tabs]');
  tabs.innerHTML = '';

  TABS.forEach(tab => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ios-tab';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(state.phoneTab === tab.id));

    let badgeHtml = '';
    if (!state.readTabs.has(tab.id)) {
      if (tab.id === 'moments') {
        badgeHtml = '<span class="ios-unread is-dot" aria-label="有未读动态"></span>';
      } else {
        const cnt = tab.id === 'susu' ? (state.flags.susuFollowup ? 2 : 3) : 1;
        badgeHtml = `<span class="ios-unread">${cnt}</span>`;
      }
    }

    b.innerHTML = `
      <span class="ios-tab-icon">
        <svg class="ic" aria-hidden="true"><use href="${tab.icon}"/></svg>
        ${badgeHtml}
      </span>
      <span>${tab.label}</span>`;
    b.addEventListener('click', () => openTab(tab.id));
    tabs.appendChild(b);
  });

  const body = $('[data-phone-body]');
  const composer = $('[data-ios-composer]');
  const names = { zhixia: '林知夏', susu: '苏苏（她室友）', moments: '朋友圈' };
  $('[data-phone-name]').textContent = names[state.phoneTab];

  const sub = $('[data-phone-sub]');
  if (state.phoneTab !== 'zhixia') {
    sub.textContent = state.phoneTab === 'susu' ? '刚刚在线' : '';
  }

  const isMoments = state.phoneTab === 'moments';
  body.classList.toggle('is-moments', isMoments);
  if (composer) composer.hidden = isMoments;

  if (isMoments) {
    const coverSrc = (window.GAME_MEDIA && window.GAME_MEDIA.momentsCover) || 'assets/moments_cover.jpg';
    const coverHtml = `
      <div class="moments-cover">
        <div class="moments-cover-bg"><img src="${coverSrc}" alt="校园湖畔黄昏风景"></div>
        <div class="moments-me">
          <span class="moments-me-name">林知夏</span>
          <img class="moments-me-av" src="assets/avatar_zhixia.jpg" alt="林知夏">
        </div>
      </div>`;
    const postsHtml = P.moments.map(post => {
      const noted = state.clues.includes(post.clue);
      const avatar = post.isHer
        ? '<img src="assets/avatar_zhixia.jpg" alt="林知夏">'
        : (post.avatarText || '友');
      return `
        <article class="post">
          <span class="post-avatar">${avatar}</span>
          <span class="post-name">${post.name}</span>
          ${post.text ? `<p class="post-text">${post.text}</p>` : ''}
          <div class="post-photo"><img src="${post.photo}" alt="" style="object-position:${post.photoPos || '50% 50%'}"></div>
          ${post.comments ? `<div class="post-comments">${post.comments}</div>` : ''}
          <span class="post-time">${post.time}</span>
          <button type="button" class="post-clue-btn ${noted ? 'is-noted' : ''}" data-note-clue="${post.clue}">${noted ? post.notedText : post.btnText}</button>
        </article>`;
    }).join('');
    body.innerHTML = coverHtml + postsHtml;
    body.scrollTop = 0;
  } else {
    const msgs = state.phoneTab === 'zhixia'
      ? P.zhixia
      : P.susuBase.concat(state.flags.susuFollowup ? P.susuExtra : []);
    body.innerHTML = msgs.map(m => {
      if (m.t) return `<span class="msg-time">${m.t}</span>`;
      if (m.sys) return `<span class="msg-sys">${m.sys}</span>`;
      const av = m.from === 'me'
        ? '<span class="msg-av">我</span>'
        : state.phoneTab === 'zhixia'
          ? '<img class="msg-av" src="assets/avatar_zhixia.jpg" alt="知夏">'
          : '<span class="msg-av">苏</span>';
      return `<div class="msg-row ${m.from === 'me' ? 'me' : ''}">${av}<span class="msg">${m.text}</span></div>`;
    }).join('');
    body.scrollTop = body.scrollHeight;
  }

  $('[data-phone-badge]').hidden = TABS.every(t => state.readTabs.has(t.id));
}

function openTab(id) {
  const P = curStory().phone;
  state.phoneTab = id;
  state.readTabs.add(id);
  if (id === 'susu' && P.susuClue) addClue(P.susuClue);
  if (id === 'moments') {
    P.moments.forEach(p => { if (p.clue) addClue(p.clue); });
  }
  renderPhone();
}

function showTyping() {
  if (state.typingShown || state.phoneTab !== 'zhixia') return;
  state.typingShown = true;
  const sub = $('[data-phone-sub]');
  sub.textContent = '对方正在输入…';
  showIsland('林知夏 正在输入…', 3000);
  setTimeout(() => {
    if (state.phoneTab === 'zhixia') sub.textContent = '';
  }, 3000);
}

/* 手机端弹层 */
let lastFocus = null;
function openSheet(name) {
  if (isDesk()) return;
  const g = $('.screen-game');
  closeSheets(false);
  lastFocus = document.activeElement;
  g.classList.add(name + '-open');
  $('[data-backdrop]').hidden = false;
  if (name === 'notes') $('[data-notes-badge]').hidden = true;
  if (name === 'phone') setTimeout(showTyping, 450);
  const panel = name === 'notes' ? $('.panel-left') : $('.iphone-screen');
  if (panel) setTimeout(() => panel.focus({ preventScroll: true }), 50);
}
function closeSheets(restore = true) {
  const g = $('.screen-game');
  const was = g.classList.contains('notes-open') || g.classList.contains('phone-open');
  g.classList.remove('notes-open', 'phone-open');
  $('[data-backdrop]').hidden = true;
  if (restore && was && lastFocus) lastFocus.focus();
}

/* ---------------- 地图 ---------------- */
function renderMap() {
  renderHUD();
  const st = curStory();
  const grid = $('[data-map]');
  grid.innerHTML = '';
  st.places.forEach(p => {
    const here = p.id === state.scene;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'place' + (here ? ' is-here' : '');
    const cost = here ? '当前位置' : `花费 ${p.cost} 行动`;
    b.innerHTML = `<span class="place-cost">${cost}</span><span class="place-name">${p.name}</span><span class="place-note">${p.note}</span>`;
    b.addEventListener('click', () => {
      if (here) return show('game');
      if (state.actions <= 0 && p.id !== st.mainScene) return toast('行动点用完了，还是先回她身边吧');
      show('game');
      enterScene(p.id, p.cost);
    });
    grid.appendChild(b);
  });
}

/* ---------------- 更高难度的五结局判定与复盘 ---------------- */
function evaluateEnding() {
  const st = curStory();
  const f = state.flags;
  const extras = [f.bonusHit, f.usedSpecialHelp, f.gaveWarmWell, f.usedCareItem].filter(Boolean).length;

  if (f.snapped || state.mood <= 0 || state.honesty <= -3) {
    return { tier: 'bad', ending: st.endings.bad };
  }
  if (
    f.hitCore && f.admittedLie && f.mutualTalk &&
    state.mood >= 4 && state.honesty >= 4 && state.empathy >= 6 &&
    extras >= 2 && !f.usedTrap
  ) {
    return { tier: 'best', ending: st.endings.best };
  }
  if (
    f.hitCore && state.mood >= 3 && state.honesty >= 2 && state.empathy >= 4 && !f.usedTrap
  ) {
    return { tier: 'good', ending: st.endings.good };
  }
  if (state.mood >= 2) {
    return { tier: 'surface', ending: st.endings.surface };
  }
  return { tier: 'cool', ending: st.endings.cool };
}

function fillSampleHistory(mode = 'low') {
  const st = curStory();
  const S = st.script;
  const a1 = S.act1Open[1];
  const a2 = S.act2Choices[2];
  const a3 = S.act3Choices.find(c => c.admitLie) || S.act3Choices[3];
  const a4 = S.act4Choices[1];
  const a5 = S.act5Choices.find(c => c.hitCore) || S.act5Choices[3];
  const a6 = S.act6Final.find(c => c.mutual) || S.act6Final[1];
  state.history = [
    { you: a1.text, her: a1.thought, delta: 1 },
    { you: a2.text, her: a2.thought, delta: 1 },
    { you: a3.text, her: a3.thought, delta: 1 },
    { you: a4.text, her: a4.thought, delta: 1 },
    { you: a5.text, her: a5.thought, delta: 1 },
    { you: a6.text, her: a6.thought, delta: 1 },
  ];
  state.clues = Object.keys(st.clues).slice(0, 6);
  state.flags.hitCore = true;
  state.flags.admittedLie = true;
  state.flags.mutualTalk = true;

  if (st.isFinale && mode === 'low') {
    // 低于 90% 示例：含负好感章节（22 + 16 + 6 - 5 + 16 = 55%，终章 +8% = 63%）
    state.mood = 2;
    state.honesty = 1;
    state.empathy = 2;
    state.flags.hitCore = false;
    state.flags.bonusHit = false;
    state.flags.usedSpecialHelp = false;
    state.previewAffinity = {
      perChapter: [22, 16, 6, -5, 16],
      base: 55,
    };
  } else if (st.isFinale && mode === 'mid90') {
    // 90%+ 解锁示例：前五章 72% + 终章真正和好 +22% = 94%（解锁两段视频！）
    state.mood = 3;
    state.honesty = 4;
    state.empathy = 6;
    state.flags.bonusHit = false;
    state.flags.usedSpecialHelp = false;
    state.previewAffinity = {
      perChapter: [22, 16, 6, 6, 22],
      base: 72,
    };
  } else {
    // 100% 满额完美示例
    state.mood = 4;
    state.honesty = 6;
    state.empathy = 9;
    state.flags.bonusHit = true;
    state.flags.usedSpecialHelp = true;
    state.previewAffinity = st.isFinale ? {
      perChapter: [22, 16, 22, 16, 22],
      base: 98,
    } : null;
  }
}

function pickNextStory() {
  const cid = curStory().characterId;
  const stories = charStories(cid);
  const campus = campusStoriesOf(cid);
  const idx = stories.findIndex(s => s.id === state.storyId);
  const nextSt = stories[idx + 1];
  if (nextSt && (!nextSt.isFinale || isFinaleUnlocked(cid))) return nextSt;
  const unplayedCampus = campus.find(s => s.id !== state.storyId && !state.completed[s.id]);
  if (unplayedCampus) return unplayedCampus;
  const finale = stories.find(s => s.isFinale);
  if (finale && isFinaleUnlocked(cid) && state.storyId !== finale.id) return finale;
  return null;
}

function renderEnding() {
  const st = curStory();
  const { tier, ending: end } = evaluateEnding();
  const img = $('[data-ending-img]');
  const shot = SHOTS[st.endingPhoto] || { p: [50, 42] };
  img.src = `assets/p${st.endingPhoto}.webp`;
  img.style.objectPosition = `${shot.p[0]}% ${Math.max(18, shot.p[1] - 8)}%`;
  img.style.filter = TONE[end.moodTone] || 'none';

  $('[data-ending-type]').textContent = end.type;
  $('[data-ending-title]').textContent = end.title;
  $('[data-ending-quote]').textContent = end.quote;
  $('[data-ending-sum]').textContent = end.sum;

  const totalClues = Object.keys(st.clues).length;
  const runPct = tierToPct(st, tier);
  const metrics = [
    `<span class="metric-pill">最终心境 <b>${MOODS[state.mood].name}</b></span>`,
    `<span class="metric-pill">坦诚度 <b>${state.honesty}</b></span>`,
    `<span class="metric-pill">共情度 <b>${state.empathy}</b></span>`,
    `<span class="metric-pill">线索 <b>${state.clues.length} / ${totalClues}</b></span>`,
  ];
  if (!st.isFinale) {
    const cls = runPct < 0 ? 'metric-pill is-warn' : 'metric-pill is-affinity';
    metrics.push(`<span class="${cls}">本章好感 <b>${fmtPct(runPct)}</b></span>`);
  }
  if (state.flags.usedTrap) {
    metrics.push('<span class="metric-pill is-warn">曾用昂贵礼物敷衍</span>');
  }
  $('[data-ending-metrics]').innerHTML = metrics.join('');

  const arc = $('[data-ending-archive]');
  arc.textContent = end.archive;
  arc.classList.toggle('is-scar', !!end.scar);

  // 终章专属：结合前五章计算最终好感度（可负分，最高 100%，>= 90% 解锁两段奖励视频）
  const faBox = $('[data-finale-affinity]');
  if (faBox) {
    if (st.isFinale) {
      const campus = campusStoriesOf(st.characterId);
      const pv = state.previewAffinity;
      const perCh = campus.map((cs, i) => {
        const p = pv ? pv.perChapter[i] : (state.completed[cs.id] ? savedEntryPct(cs, state.completed[cs.id]) : 0);
        return { order: cs.order, title: cs.title, pct: p };
      });
      const basePct = pv ? pv.base : perCh.reduce((s, x) => s + x.pct, 0);
      const finDelta = runPct;
      const rawTotal = basePct + finDelta;
      const finalTotal = Math.max(-100, Math.min(100, rawTotal));
      const unlocked = finalTotal >= VIDEO_UNLOCK_PCT;
      const isPerfect = finalTotal >= 100;

      faBox.hidden = false;
      faBox.classList.toggle('is-full', unlocked);
      faBox.classList.toggle('is-neg', finalTotal < 0);
      $('[data-fa-total]').textContent = finalTotal;
      const cappedTxt = rawTotal > 100 ? ` → 满额 100%` : ` = ${finalTotal}%`;
      $('[data-fa-formula]').textContent = `前五章 ${basePct}% ${finDelta >= 0 ? '+ 终章 +' + finDelta : '- 终章 ' + Math.abs(finDelta)}%${cappedTxt}`;
      $('[data-fa-bar]').style.width = Math.max(0, Math.min(100, finalTotal)) + '%';

      const chipClass = (p, high) => (p < 0 ? 'is-neg' : (p >= high ? 'is-full' : 'is-room'));
      const chipsHtml = perCh.map(c =>
        `<li class="fa-chip ${chipClass(c.pct, 16)}"><span>第 ${c.order} 章 · ${c.title}</span><b>${fmtPct(c.pct)}</b></li>`
      ).join('') + `<li class="fa-chip ${chipClass(finDelta, 22)}"><span>终章 · ${st.title}</span><b>${fmtPct(finDelta)}</b></li>`;
      $('[data-fa-chips]').innerHTML = chipsHtml;

      const rewardEl = $('[data-video-reward]');
      if (unlocked) {
        const pcPrimary = isDesk();
        const firstBtn = pcPrimary
          ? '<button class="btn btn-primary" type="button" data-open-video="pc"><svg class="ic"><use href="#i-play"/></svg>播放横屏电影版（PC）</button>'
          : '<button class="btn btn-primary" type="button" data-open-video="mobile"><svg class="ic"><use href="#i-play"/></svg>播放竖屏近景版（手机）</button>';
        const secondBtn = pcPrimary
          ? '<button class="btn btn-ghost" type="button" data-open-video="mobile"><svg class="ic"><use href="#i-play"/></svg>播放竖屏近景版（手机）</button>'
          : '<button class="btn btn-ghost" type="button" data-open-video="pc"><svg class="ic"><use href="#i-play"/></svg>播放横屏电影版（PC）</button>';
        const kickerText = isPerfect
          ? '100% 满额完美羁绊 · 双版本专属彩蛋已解锁'
          : `好感度 ${finalTotal}%（已达 90% 解锁线）· 双版本专属彩蛋已解锁`;
        const descText = isPerfect
          ? '从校园湖畔的黄昏，走到满是白玫瑰的草坪花门。你拿到了 100% 满额好感度，两段专属视频均已为你解锁。'
          : `你已跨过 90% 彩蛋解锁线，横屏电影版与竖屏近景版两段专属视频均已开放观看！（距 100% 满额完美羁绊仅差 ${100 - finalTotal}%）`;
        rewardEl.innerHTML = `
          <div class="vr-box is-unlocked">
            <div class="vr-copy">
              <p class="vr-kicker"><svg class="ic"><use href="#i-heart"/></svg>${kickerText}</p>
              <h4 class="vr-title">《后来，她穿上白纱》· 双版本奖励视频</h4>
              <p class="vr-desc">${descText}</p>
            </div>
            <div class="vr-actions">${firstBtn}${secondBtn}</div>
          </div>`;
      } else {
        const need = VIDEO_UNLOCK_PCT - finalTotal;
        const weakChapters = perCh.filter(c => c.pct < 16).map(c => `第 ${c.order} 章`);
        if (finDelta < 22) weakChapters.push('终章');
        const hint = weakChapters.length
          ? `重温 ${weakChapters.join('、')} 并打出「真正和好 / 隐藏最佳结局」即可大幅拉升好感度，达到 90% 以上立即解锁两段专属视频！`
          : `再补齐 ${need}% 好感度达到 90% 以上，即可解锁两段专属奖励视频！`;
        rewardEl.innerHTML = `
          <div class="vr-box">
            <div class="vr-copy">
              <p class="vr-kicker"><svg class="ic"><use href="#i-lock"/></svg>隐藏奖励视频 · 距 90% 解锁线还差 ${need}%</p>
              <h4 class="vr-title">好感度拉到 90% 以上解锁两段专属视频</h4>
              <p class="vr-desc">${hint}</p>
            </div>
            <button class="btn btn-ghost" type="button" data-go="cases">去重温章节提好感</button>
          </div>`;
      }
    } else {
      faBox.hidden = true;
    }
  }

  const nextSt = pickNextStory();
  const nextBtn = $('[data-next-story]');
  if (nextSt) {
    nextBtn.hidden = false;
    nextBtn.dataset.targetStory = nextSt.id;
    nextBtn.textContent = nextSt.isFinale
      ? `进入终章 · ${nextSt.title}`
      : `第 ${nextSt.order} 章 · ${nextSt.title}`;
  } else {
    nextBtn.hidden = true;
  }

  const ol = $('[data-replay]');
  ol.innerHTML = state.history.map(h => {
    const cls = h.delta > 0 ? 'up' : h.delta < 0 ? 'down' : '';
    const txt = h.delta > 0 ? '心情变暖' : h.delta < 0 ? '心情变冷' : '心情未变';
    return `<li class="replay-item"><div class="replay-you"><span class="replay-who">你</span>${h.you}</div>
      <div class="replay-her"><span class="replay-who">她心里想</span>${h.her}</div><span class="replay-delta ${cls}">${txt}</span></li>`;
  }).join('') || '<li class="replay-item">这一局你还没有做出选择。</li>';
}

/* ---------------- 100% 专属双版本纪念视频播放器 ---------------- */
let activeVideoVer = 'pc';

function getVideoConfig(ver) {
  const map = (window.GAME_MEDIA && window.GAME_MEDIA.bonusVideos) || {};
  const key = (ver === 'pc' || ver === 'mobile') ? ver : (isDesk() ? 'pc' : 'mobile');
  return map[key] || map.pc || {
    id: 'pc', src: 'assets/ending_100_pc.mp4', poster: 'assets/moments_cover.jpg',
    aspect: 'landscape', title: '《后来，她穿上白纱》', subtitle: '100% 满好感奖励视频',
  };
}

function loadVideoVersion(ver, autoplay = true) {
  const modal = $('[data-video-modal]');
  const vid = $('[data-bonus-video]');
  const pending = $('[data-video-pending]');
  if (!modal || !vid || !pending) return;

  const vcfg = getVideoConfig(ver);
  activeVideoVer = vcfg.id;
  modal.classList.toggle('is-portrait', vcfg.aspect === 'portrait');
  $$('[data-video-ver]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.videoVer === vcfg.id)));

  $('[data-video-title]').textContent = vcfg.title;
  $('[data-video-sub]').textContent = vcfg.subtitle;
  if (vcfg.poster) {
    vid.poster = vcfg.poster;
    const pbg = pending.querySelector('.video-pending-bg');
    if (pbg) pbg.src = vcfg.poster;
  }

  pending.hidden = true;
  vid.hidden = false;
  try { vid.pause(); } catch {}
  const srcEl = vid.querySelector('source');
  if (srcEl) srcEl.setAttribute('src', vcfg.src);
  const showPending = () => {
    vid.hidden = true;
    pending.hidden = false;
  };
  vid.onerror = showPending;
  if (srcEl) srcEl.onerror = showPending;
  vid.onloadeddata = () => {
    pending.hidden = true;
    vid.hidden = false;
  };
  vid.load();
  if (autoplay) {
    const p = vid.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }
}

function openVideoModal(ver) {
  const modal = $('[data-video-modal]');
  if (!modal) return;
  loadVideoVersion(ver || (isDesk() ? 'pc' : 'mobile'), true);
  if (!modal.open) modal.showModal();
}

function closeVideoModal() {
  const modal = $('[data-video-modal]');
  const vid = $('[data-bonus-video]');
  if (vid) {
    try { vid.pause(); vid.currentTime = 0; } catch {}
  }
  if (modal && modal.open) modal.close();
}

const videoModalEl = $('[data-video-modal]');
if (videoModalEl) {
  videoModalEl.addEventListener('close', () => {
    const vid = $('[data-bonus-video]');
    if (vid) { try { vid.pause(); } catch {} }
  });
  videoModalEl.addEventListener('click', e => {
    if (e.target === videoModalEl) closeVideoModal();
  });
}

/* ---------------- 事件绑定 ---------------- */
let toastTimer = null;
function toast(msg) {
  const t = $('[data-toast]');
  t.textContent = msg;
  t.hidden = false;
  t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

document.addEventListener('click', e => {
  const openVid = e.target.closest('[data-open-video]');
  if (openVid) { openVideoModal(openVid.dataset.openVideo || ''); return; }
  const switchVid = e.target.closest('[data-video-ver]');
  if (switchVid) { loadVideoVersion(switchVid.dataset.videoVer, true); return; }
  if (e.target.closest('[data-close-video]')) { closeVideoModal(); return; }
  const go = e.target.closest('[data-go]');
  if (go) { closeSheets(false); show(go.dataset.go); return; }

  const nextBtn = e.target.closest('[data-next-story]');
  if (nextBtn) {
    const targetId = nextBtn.dataset.targetStory;
    if (targetId && STORY_MAP[targetId]) startStory(targetId, true);
    return;
  }
  const op = e.target.closest('[data-open]');
  if (op) { openSheet(op.dataset.open); return; }
  if (e.target.closest('[data-toggle-view]')) {
    if (state.awaiting) return toast('先听她说完这句话');
    setView(state.view === 'talk' ? 'inspect' : 'talk', true);
    return;
  }
  const clueBtn = e.target.closest('[data-note-clue]');
  if (clueBtn) {
    addClue(clueBtn.dataset.noteClue);
    renderPhone();
    return;
  }
  if (e.target.closest('[data-close]') || e.target.closest('[data-backdrop]')) { closeSheets(); return; }
  if (e.target.closest('[data-restart]')) { startStory(state.storyId, true); return; }
  if (e.target.closest('[data-dialogue]') && state.awaiting) nextLine();
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheets(); });
mqDesk.addEventListener('change', () => { closeSheets(false); cam(); });
new ResizeObserver(() => cam(false)).observe($('[data-stage]'));

/* 手机横屏提示 */
const mqLand = window.matchMedia('(orientation: landscape) and (max-height: 500px)');
let rotateDismissed = false;
const syncRotate = () => { $('[data-rotate]').hidden = rotateDismissed || !mqLand.matches; };
mqLand.addEventListener('change', syncRotate);
$('[data-rotate-close]').addEventListener('click', () => { rotateDismissed = true; syncRotate(); });
syncRotate();

window.addEventListener('hashchange', route);
route();
})();
