(() => {
  "use strict";

  // ==================== World Constants ====================
  const WORLD_W = 1400;
  const WORLD_H = 660;
  const LANE_Y = 345;
  const ALLY_CASTLE = { x: 115, y: LANE_Y, r: 62 };
  const ENEMY_CASTLE = { x: WORLD_W - 115, y: LANE_Y, r: 66 };
  const GOLD_MINE = { x: 255, y: 120, r: 44 };

  const BUILD_PADS_TEMPLATE = [
    { id: 0, x: 380, y: 205, label: "북서쪽 터" },
    { id: 1, x: 380, y: 495, label: "남서쪽 터" },
    { id: 2, x: 650, y: 205, label: "중앙 북쪽 터" },
    { id: 3, x: 650, y: 495, label: "중앙 남쪽 터" },
  ];

  const DIFF_CONFIG = {
    kids: {
      label: "🐣 키즈 모드",
      startGold: 260,
      passiveGold: 9,
      allyCastleHp: 1800,
      enemyCastleHp: 1200,
      enemyHpMult: 0.72,
      enemyDmgMult: 0.65,
      enemySpdMult: 0.78,
      waveInterval: 20,
      unlockAllHeroes: true,
    },
    standard: {
      label: "⚔️ 스탠다드",
      startGold: 180,
      passiveGold: 6,
      allyCastleHp: 1300,
      enemyCastleHp: 1650,
      enemyHpMult: 1.0,
      enemyDmgMult: 1.0,
      enemySpdMult: 1.0,
      waveInterval: 17,
      unlockAllHeroes: false,
    },
    master: {
      label: "🔥 마스터",
      startGold: 160,
      passiveGold: 5,
      allyCastleHp: 1100,
      enemyCastleHp: 2200,
      enemyHpMult: 1.32,
      enemyDmgMult: 1.25,
      enemySpdMult: 1.15,
      waveInterval: 14,
      unlockAllHeroes: false,
    },
  };

  const HERO_DEFS = [
    {
      id: "kkoryong",
      name: "꼬룡이",
      badge: "💚",
      key: "Q",
      color: "#38bdf8",
      imgSrc: "./assets/kkoryong.png",
      unlockCost: 0,
      role: "전사",
      skillName: "⚡ 번개 돌격",
      maxHp: 340,
      atk: 26,
      range: 64,
      speed: 135,
      atkCd: 0.75,
      skillCd: 9,
    },
    {
      id: "ttungryong",
      name: "뚱룡이",
      badge: "🩷",
      key: "W",
      color: "#fb7185",
      imgSrc: "./assets/ttungryong.png",
      unlockCost: 0,
      role: "탱커",
      skillName: "🍩 도넛 회복",
      maxHp: 480,
      atk: 20,
      range: 58,
      speed: 112,
      atkCd: 0.9,
      skillCd: 11,
    },
    {
      id: "gwiryeong",
      name: "귀룡이",
      badge: "💙",
      key: "E",
      color: "#e879f9",
      imgSrc: "./assets/gwiryeong.png",
      unlockCost: 80,
      role: "마법사",
      skillName: "🪞 거울 광선",
      maxHp: 250,
      atk: 30,
      range: 205,
      speed: 122,
      atkCd: 0.95,
      skillCd: 11,
    },
    {
      id: "naryong",
      name: "나룡이",
      badge: "💛",
      key: "R",
      color: "#facc15",
      imgSrc: "./assets/naryong.png",
      unlockCost: 100,
      role: "서포터",
      skillName: "💤 꿈나라 방울",
      maxHp: 270,
      atk: 19,
      range: 185,
      speed: 98,
      atkCd: 1.0,
      skillCd: 13,
    },
  ];

  const UNIT_DEFS = {
    worker: { name: "일꾼", emoji: "👷", cost: 50, pop: 1, hp: 90, atk: 6, range: 40, speed: 118, atkCd: 1.2, color: "#facc15" },
    knight: { name: "기사", emoji: "⚔️", cost: 35, pop: 1, hp: 165, atk: 15, range: 48, speed: 106, atkCd: 0.85, color: "#60a5fa" },
    archer: { name: "궁수", emoji: "🏹", cost: 45, pop: 1, hp: 95, atk: 18, range: 195, speed: 100, atkCd: 0.95, color: "#34d399" },
    healer: { name: "치유사", emoji: "✨", cost: 60, pop: 1, hp: 115, atk: 16, range: 175, speed: 96, atkCd: 1.2, color: "#f472b6", isHealer: true },
  };

  const TOWER_DEFS = {
    archer: { name: "🏹 화살 타워", desc: "빠른 단일 공격", cost: 65, range: 245, dmg: 18, cd: 0.65, color: "#38bdf8" },
    flame: { name: "🔥 파이어 캐논", desc: "넓은 폭발 스플래시", cost: 85, range: 215, dmg: 26, splash: 78, cd: 1.35, color: "#f97316" },
    frost: { name: "❄️ 빙결 첨탑", desc: "적 이동속도 45% 둔화", cost: 75, range: 225, dmg: 13, slow: 2.6, cd: 1.0, color: "#67e8f9" },
    farm: { name: "🍩 도넛 농장", desc: "골드 +4/초 · 인구 +4", cost: 70, range: 0, dmg: 0, goldPerSec: 4, popBonus: 4, cd: 99, color: "#facc15" },
  };

  const ENEMY_TYPES = {
    slime: { name: "다크 슬라임", emoji: "👾", hp: 85, atk: 9, range: 42, speed: 78, atkCd: 1.0, gold: 12, xp: 18, radius: 19, color: "#a855f7" },
    goblin: { name: "고블린 약탈자", emoji: "👺", hp: 125, atk: 14, range: 46, speed: 98, atkCd: 0.85, gold: 16, xp: 24, radius: 20, color: "#84cc16" },
    orc: { name: "강철 오크", emoji: "👹", hp: 255, atk: 21, range: 52, speed: 66, atkCd: 1.1, gold: 24, xp: 36, radius: 25, color: "#ef4444" },
    imp: { name: "화염 임프", emoji: "🔥", hp: 135, atk: 18, range: 175, speed: 84, atkCd: 1.15, gold: 20, xp: 30, radius: 20, color: "#fb923c", ranged: true },
    boss: { name: "어둠의 마왕룡", emoji: "🐲", hp: 1150, atk: 42, range: 78, speed: 54, atkCd: 1.25, gold: 140, xp: 180, radius: 42, color: "#dc2626", isBoss: true },
  };

  const BEST_KEY = "kkoryong_craft_best_v1";

  // ==================== WebAudio Synthesizer ====================
  const SFX = {
    ctx: null,
    enabled: true,
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    tone(freq, dur = 0.12, type = "triangle", vol = 0.08, slideTo = null) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + dur);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },
    hit() { this.tone(240, 0.06, "square", 0.04, 110); },
    arrow() { this.tone(720, 0.07, "sine", 0.04, 340); },
    boom() { this.tone(130, 0.22, "sawtooth", 0.09, 42); },
    gold() { this.tone(880, 0.08, "sine", 0.05, 1320); },
    heal() { this.tone(520, 0.16, "sine", 0.06, 840); },
    skill() {
      this.tone(440, 0.12, "triangle", 0.08, 880);
      setTimeout(() => this.tone(660, 0.18, "sine", 0.08, 1180), 80);
    },
    levelUp() {
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.14, "triangle", 0.08), i * 70));
    },
    bossHorn() {
      this.tone(150, 0.55, "sawtooth", 0.1, 110);
    },
  };

  // ==================== Helpers ====================
  const $ = (id) => document.getElementById(id);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);

  // Load 4 official transparent hero images
  const heroImages = {};
  HERO_DEFS.forEach((h) => {
    const img = new Image();
    img.src = h.imgSrc;
    heroImages[h.id] = img;
  });

  // ==================== Game State ====================
  let selectedDiff = "kids";
  let G = null;
  let canvas, ctx;
  let rafId = null;
  let lastTs = 0;
  let bannerTimer = null;
  let activeBuildPadId = null;

  function loadBestRecord() {
    try {
      return JSON.parse(localStorage.getItem(BEST_KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  function saveBestRecord(wave, kills, diff) {
    const prev = loadBestRecord();
    if (!prev || wave > prev.wave || (wave === prev.wave && kills > prev.kills)) {
      try {
        localStorage.setItem(BEST_KEY, JSON.stringify({ wave, kills, diff }));
      } catch (_) {}
    }
    renderBestRecordLine();
  }

  function renderBestRecordLine() {
    const el = $("bestRecordLine");
    if (!el) return;
    const rec = loadBestRecord();
    if (!rec) {
      el.textContent = "🏆 최고 기록: 첫 번째 정복자가 되어보세요!";
    } else {
      const dLabel = (DIFF_CONFIG[rec.diff] && DIFF_CONFIG[rec.diff].label) || rec.diff;
      el.textContent = `🏆 최고 기록: WAVE ${rec.wave} · 처치 ${rec.kills}마리 (${dLabel})`;
    }
  }

  function showBanner(text, duration = 2400) {
    const el = $("waveBanner");
    if (!el) return;
    el.textContent = text;
    el.classList.remove("hidden");
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.add("hidden"), duration);
  }

  function createGameState(diffKey) {
    const cfg = DIFF_CONFIG[diffKey] || DIFF_CONFIG.standard;
    const heroes = HERO_DEFS.map((def, idx) => {
      const unlocked = cfg.unlockAllHeroes || def.unlockCost === 0;
      return {
        ...def,
        isHero: true,
        side: "ally",
        unlocked,
        alive: unlocked,
        respawnTimer: 0,
        lv: 1,
        xp: 0,
        xpNext: 90,
        hp: def.maxHp,
        curMaxHp: def.maxHp,
        curAtk: def.atk,
        x: ALLY_CASTLE.x + 110 + idx * 32,
        y: LANE_Y - 75 + idx * 50,
        radius: 28,
        facing: 1,
        atkTimer: 0,
        skillTimer: 0,
        hasteTimer: 0,
        moveTarget: null,
        animPhase: idx * 1.3,
      };
    });

    const st = {
      diffKey,
      cfg,
      running: true,
      paused: false,
      ended: false,
      endless: false,
      speedMult: 1,
      stance: "attack", // attack | defend
      gold: cfg.startGold,
      goldAccum: 0,
      basePopCap: 14,
      wave: 0,
      maxWaves: 10,
      waveCountdown: 4.0,
      spawnQueue: [],
      spawnTimer: 0,
      allyCastleHp: cfg.allyCastleHp,
      allyCastleMaxHp: cfg.allyCastleHp,
      enemyCastleHp: cfg.enemyCastleHp,
      enemyCastleMaxHp: cfg.enemyCastleHp,
      heroes,
      selectedHeroId: "all", // "all" or hero id
      units: [],
      enemies: [],
      towers: BUILD_PADS_TEMPLATE.map((p) => ({ ...p, type: null, lv: 0, cdTimer: 0 })),
      projectiles: [],
      effects: [],
      floatTexts: [],
      kills: 0,
      elapsedSec: 0,
      nextUid: 1,
    };

    // Start with 2 loyal workers mining gold right away!
    spawnWorkerUnit(st, true);
    spawnWorkerUnit(st, true);
    return st;
  }

  function getPopInfo(st) {
    const farmPop = st.towers.reduce((sum, t) => sum + (t.type === "farm" ? TOWER_DEFS.farm.popBonus * t.lv : 0), 0);
    const cap = st.basePopCap + farmPop;
    const used = st.heroes.filter((h) => h.unlocked).length + st.units.length;
    return { used, cap };
  }

  function getGoldPerSec(st) {
    const farms = st.towers.reduce((sum, t) => sum + (t.type === "farm" ? TOWER_DEFS.farm.goldPerSec * t.lv : 0), 0);
    const workers = st.units.filter((u) => u.kind === "worker").length;
    return Math.round(st.cfg.passiveGold + farms + workers * 2.5);
  }

  function addFloatText(st, x, y, text, color = "#fde047", size = 16) {
    st.floatTexts.push({ x, y, text, color, size, life: 1.0, maxLife: 1.0 });
  }

  function addRingEffect(st, x, y, maxR, color, dur = 0.45) {
    st.effects.push({ kind: "ring", x, y, r: 10, maxR, color, life: dur, maxLife: dur });
  }

  function addBeamEffect(st, x1, y1, x2, y2, color, width = 14, dur = 0.45) {
    st.effects.push({ kind: "beam", x1, y1, x2, y2, color, width, life: dur, maxLife: dur });
  }

  function spawnWorkerUnit(st, free = false) {
    const def = UNIT_DEFS.worker;
    if (!free) {
      const pop = getPopInfo(st);
      if (st.gold < def.cost || pop.used >= pop.cap) return false;
      st.gold -= def.cost;
    }
    st.units.push({
      uid: st.nextUid++,
      kind: "worker",
      side: "ally",
      emoji: def.emoji,
      color: def.color,
      hp: def.hp,
      maxHp: def.hp,
      atk: def.atk,
      range: def.range,
      speed: def.speed,
      atkCd: def.atkCd,
      atkTimer: 0,
      radius: 17,
      x: ALLY_CASTLE.x + rand(30, 70),
      y: ALLY_CASTLE.y - rand(30, 70),
      workerState: "toMine", // toMine | mining | toCastle
      mineTimer: 0,
      carrying: false,
      animPhase: rand(0, 6),
    });
    if (!free) SFX.gold();
    return true;
  }

  function trainUnit(kind) {
    if (!G || G.ended) return;
    if (kind === "worker") {
      if (spawnWorkerUnit(G, false)) {
        addFloatText(G, ALLY_CASTLE.x + 20, ALLY_CASTLE.y - 60, "👷 일꾼 출격!", "#fde047", 15);
      }
      return;
    }
    const def = UNIT_DEFS[kind];
    if (!def) return;
    const pop = getPopInfo(G);
    if (G.gold < def.cost || pop.used >= pop.cap) return;
    G.gold -= def.cost;
    G.units.push({
      uid: G.nextUid++,
      kind,
      side: "ally",
      emoji: def.emoji,
      color: def.color,
      isHealer: !!def.isHealer,
      hp: def.hp,
      maxHp: def.hp,
      atk: def.atk,
      range: def.range,
      speed: def.speed,
      atkCd: def.atkCd,
      atkTimer: 0,
      hasteTimer: 0,
      radius: 18,
      x: ALLY_CASTLE.x + 68,
      y: LANE_Y + rand(-55, 55),
      facing: 1,
      animPhase: rand(0, 6),
    });
    SFX.arrow();
    addFloatText(G, ALLY_CASTLE.x + 50, ALLY_CASTLE.y - 60, `${def.emoji} ${def.name} 출격!`, "#86efac", 14);
  }

  function unlockOrSelectHero(heroId) {
    if (!G || G.ended) return;
    const h = G.heroes.find((x) => x.id === heroId);
    if (!h) return;
    if (!h.unlocked) {
      if (G.gold < h.unlockCost) return;
      G.gold -= h.unlockCost;
      h.unlocked = true;
      h.alive = true;
      h.hp = h.curMaxHp;
      h.x = ALLY_CASTLE.x + 95;
      h.y = LANE_Y + rand(-40, 40);
      SFX.levelUp();
      addRingEffect(G, h.x, h.y, 90, h.color, 0.55);
      addFloatText(G, h.x, h.y - 45, `${h.badge} ${h.name} 합류!`, "#fde047", 18);
      showBanner(`${h.badge} 영웅 ${h.name} 합류! [${h.key}] ${h.skillName}`, 2200);
      G.selectedHeroId = heroId;
      renderHeroConsole();
      return;
    }
    G.selectedHeroId = G.selectedHeroId === heroId ? "all" : heroId;
    renderHeroConsole();
  }

  function castHeroSkill(heroId) {
    if (!G || G.ended || G.paused) return;
    const h = G.heroes.find((x) => x.id === heroId);
    if (!h) return;
    if (!h.unlocked) {
      unlockOrSelectHero(heroId);
      return;
    }
    if (!h.alive || h.skillTimer > 0) return;

    h.skillTimer = h.skillCd;
    SFX.skill();

    if (h.id === "kkoryong") {
      // ⚡ 번개 돌격: Dash forward + massive AoE lightning strike!
      const targetX = clamp(h.x + 150, 120, ENEMY_CASTLE.x - 50);
      addBeamEffect(G, h.x, h.y, targetX, h.y, "#38bdf8", 18, 0.35);
      h.x = targetX;
      addRingEffect(G, h.x, h.y, 165, "#38bdf8", 0.55);
      const dmg = Math.round(78 + h.lv * 18);
      G.enemies.forEach((e) => {
        if (dist(h, e) <= 170) {
          damageEnemy(G, e, dmg, "#38bdf8");
          e.x = clamp(e.x + 48, 120, ENEMY_CASTLE.x - 30);
        }
      });
      if (Math.abs(h.x - ENEMY_CASTLE.x) < 210) damageEnemyCastle(G, Math.round(dmg * 0.7));
      addFloatText(G, h.x, h.y - 48, "⚡ 번개 돌격!!", "#38bdf8", 18);
    } else if (h.id === "ttungryong") {
      // 🍩 슈퍼 도넛 먹방: Big heal to self & nearby allies + belly slam stun!
      const healAmt = Math.round(135 + h.lv * 25);
      h.hp = Math.min(h.curMaxHp, h.hp + healAmt);
      addRingEffect(G, h.x, h.y, 185, "#fb7185", 0.6);
      G.heroes.forEach((a) => {
        if (a.alive && dist(h, a) <= 220) a.hp = Math.min(a.curMaxHp, a.hp + Math.round(healAmt * 0.7));
      });
      G.units.forEach((u) => {
        if (dist(h, u) <= 220) u.hp = Math.min(u.maxHp, u.hp + Math.round(healAmt * 0.75));
      });
      const slamDmg = Math.round(52 + h.lv * 12);
      G.enemies.forEach((e) => {
        if (dist(h, e) <= 155) {
          damageEnemy(G, e, slamDmg, "#fb7185");
          e.sleepTimer = Math.max(e.sleepTimer || 0, 1.8);
        }
      });
      SFX.heal();
      addFloatText(G, h.x, h.y - 48, `🍩 도넛 파워 +${healAmt}!`, "#fda4af", 18);
    } else if (h.id === "gwiryeong") {
      // 🪞 미러 윙크 레이저: Full-lane prism beam + ally attack haste!
      addBeamEffect(G, h.x + 15, h.y, ENEMY_CASTLE.x, h.y, "#e879f9", 26, 0.55);
      const beamDmg = Math.round(88 + h.lv * 20);
      G.enemies.forEach((e) => {
        if (e.x >= h.x - 20 && Math.abs(e.y - h.y) <= 115) {
          damageEnemy(G, e, beamDmg, "#f0abfc");
        }
      });
      damageEnemyCastle(G, Math.round(beamDmg * 0.5));
      G.heroes.forEach((a) => { if (a.alive) a.hasteTimer = 6.0; });
      G.units.forEach((u) => { u.hasteTimer = 6.0; });
      addFloatText(G, h.x, h.y - 48, "🪞 미러 윙크 광선! 공속 UP!", "#f0abfc", 18);
    } else if (h.id === "naryong") {
      // 💤 나무늘보 꿈나라 방울: Global slow + sleep bubbles on enemies!
      addRingEffect(G, h.x, h.y, 290, "#facc15", 0.75);
      const dmg = Math.round(35 + h.lv * 9);
      G.enemies.forEach((e) => {
        if (dist(h, e) <= 340) {
          e.sleepTimer = e.isBoss ? 2.2 : 4.2;
          e.slowTimer = 6.5;
          damageEnemy(G, e, dmg, "#fde047");
        }
      });
      addFloatText(G, h.x, h.y - 48, "💤 쿨쿨 꿈나라 수면!", "#fde047", 18);
    }
  }

  function grantHeroXp(st, xpAmt) {
    const aliveHeroes = st.heroes.filter((h) => h.unlocked && h.alive);
    if (!aliveHeroes.length) return;
    const share = Math.max(4, Math.round(xpAmt / aliveHeroes.length));
    aliveHeroes.forEach((h) => {
      h.xp += share;
      while (h.xp >= h.xpNext && h.lv < 10) {
        h.xp -= h.xpNext;
        h.lv += 1;
        h.xpNext = Math.round(h.xpNext * 1.45);
        h.curMaxHp = Math.round(h.maxHp * (1 + (h.lv - 1) * 0.16));
        h.curAtk = Math.round(h.atk * (1 + (h.lv - 1) * 0.18));
        h.hp = h.curMaxHp;
        SFX.levelUp();
        addRingEffect(st, h.x, h.y, 85, "#fde047", 0.65);
        addFloatText(st, h.x, h.y - 52, `⭐ ${h.name} LV.${h.lv}!`, "#fde047", 18);
      }
    });
  }

  function damageEnemy(st, e, dmg, color = "#ffffff") {
    if (e.dead) return;
    e.hp -= dmg;
    addFloatText(st, e.x + rand(-10, 10), e.y - e.radius - 6, `-${dmg}`, color, e.isBoss ? 17 : 13);
    if (e.hp <= 0) {
      e.dead = true;
      st.kills += 1;
      st.gold += e.gold;
      addRingEffect(st, e.x, e.y, e.radius * 1.8, e.color, 0.35);
      addFloatText(st, e.x, e.y - 24, `+${e.gold}G`, "#fde047", 14);
      grantHeroXp(st, e.xp);
      SFX.gold();
    }
  }

  function damageEnemyCastle(st, dmg) {
    if (st.ended) return;
    st.enemyCastleHp = Math.max(0, st.enemyCastleHp - dmg);
    addFloatText(st, ENEMY_CASTLE.x + rand(-20, 20), ENEMY_CASTLE.y - 65, `-${dmg}`, "#fb923c", 16);
    if (st.enemyCastleHp <= 0) {
      finishGame(true, "어둠의 성채를 완전히 무너뜨렸습니다!");
    }
  }

  function damageAllyCastle(st, dmg) {
    if (st.ended) return;
    st.allyCastleHp = Math.max(0, st.allyCastleHp - dmg);
    addFloatText(st, ALLY_CASTLE.x + rand(-18, 18), ALLY_CASTLE.y - 65, `-${dmg}`, "#ef4444", 15);
    if (st.allyCastleHp <= 0) {
      finishGame(false, "아군 성채가 무너졌어요. 타워와 영웅 조합을 바꿔 다시 도전해 보세요!");
    }
  }

  function startNextWave(st) {
    st.wave += 1;
    const w = st.wave;
    const q = [];
    const count = 4 + Math.floor(w * 1.6);
    for (let i = 0; i < count; i++) {
      let type = "slime";
      if (w >= 2 && i % 3 === 1) type = "goblin";
      if (w >= 3 && i % 4 === 2) type = "imp";
      if (w >= 4 && i % 4 === 0) type = "orc";
      q.push(type);
    }
    if (w % 5 === 0) {
      q.push("boss");
      SFX.bossHorn();
      showBanner(`🔥 BOSS WAVE ${w}! 어둠의 마왕룡 출현!`, 3200);
    } else {
      showBanner(`⚔️ WAVE ${w}${st.endless ? " (무한)" : ` / ${st.maxWaves}`} 시작!`, 2000);
    }
    st.spawnQueue = q;
    st.spawnTimer = 0.4;
    st.waveCountdown = st.cfg.waveInterval;
  }

  function spawnEnemy(st, typeKey) {
    const base = ENEMY_TYPES[typeKey] || ENEMY_TYPES.slime;
    const waveScale = 1 + (st.wave - 1) * 0.13;
    const hp = Math.round(base.hp * st.cfg.enemyHpMult * waveScale);
    const atk = Math.round(base.atk * st.cfg.enemyDmgMult * (1 + (st.wave - 1) * 0.08));
    st.enemies.push({
      uid: st.nextUid++,
      typeKey,
      ...base,
      hp,
      maxHp: hp,
      atk,
      speed: base.speed * st.cfg.enemySpdMult,
      atkTimer: 0,
      slowTimer: 0,
      sleepTimer: 0,
      dead: false,
      x: ENEMY_CASTLE.x - 52,
      y: LANE_Y + rand(-95, 95),
      animPhase: rand(0, 6),
    });
  }

  // ==================== Build / Upgrade Popover ====================
  function openBuildPopover(pad) {
    activeBuildPadId = pad.id;
    const pop = $("buildPopover");
    const opts = $("bpOptions");
    const title = $("bpTitle");
    if (!pop || !opts || !title) return;
    opts.innerHTML = "";

    if (!pad.type) {
      title.textContent = `🏗️ ${pad.label} — 건물 선택`;
      Object.entries(TOWER_DEFS).forEach(([key, def]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "bp-opt-btn";
        b.disabled = G.gold < def.cost;
        b.innerHTML = `<strong>${def.name}</strong><small>${def.desc}</small><span class="bp-price">🪙 ${def.cost}G</span>`;
        b.addEventListener("click", () => {
          if (G.gold < def.cost) return;
          G.gold -= def.cost;
          pad.type = key;
          pad.lv = 1;
          pad.cdTimer = 0;
          SFX.gold();
          addRingEffect(G, pad.x, pad.y, 70, def.color, 0.45);
          addFloatText(G, pad.x, pad.y - 34, `${def.name} 건설!`, "#fde047", 15);
          closeBuildPopover();
        });
        opts.appendChild(b);
      });
    } else {
      const def = TOWER_DEFS[pad.type];
      title.textContent = `🏰 ${def.name} Lv.${pad.lv}`;
      if (pad.lv < 3) {
        const upCost = Math.round(def.cost * (pad.lv === 1 ? 0.9 : 1.35));
        const upBtn = document.createElement("button");
        upBtn.type = "button";
        upBtn.className = "bp-opt-btn";
        upBtn.disabled = G.gold < upCost;
        upBtn.innerHTML = `<strong>⬆️ Lv.${pad.lv + 1} 업그레이드</strong><small>공격력·효과 +55% 강화</small><span class="bp-price">🪙 ${upCost}G</span>`;
        upBtn.addEventListener("click", () => {
          if (G.gold < upCost) return;
          G.gold -= upCost;
          pad.lv += 1;
          SFX.levelUp();
          addRingEffect(G, pad.x, pad.y, 85, "#fde047", 0.5);
          addFloatText(G, pad.x, pad.y - 38, `⭐ Lv.${pad.lv} 업그레이드!`, "#fde047", 16);
          closeBuildPopover();
        });
        opts.appendChild(upBtn);
      } else {
        const maxInfo = document.createElement("button");
        maxInfo.type = "button";
        maxInfo.className = "bp-opt-btn";
        maxInfo.disabled = true;
        maxInfo.innerHTML = `<strong>👑 최고 레벨 (MAX)</strong><small>최강 화력 가동 중!</small>`;
        opts.appendChild(maxInfo);
      }

      const refund = Math.round(def.cost * 0.6 * pad.lv);
      const sellBtn = document.createElement("button");
      sellBtn.type = "button";
      sellBtn.className = "bp-opt-btn";
      sellBtn.innerHTML = `<strong>💰 철거 (환급)</strong><small>다른 타워를 지을 수 있어요</small><span class="bp-price">+${refund}G</span>`;
      sellBtn.addEventListener("click", () => {
        G.gold += refund;
        pad.type = null;
        pad.lv = 0;
        SFX.gold();
        addFloatText(G, pad.x, pad.y - 30, `+${refund}G 환급`, "#fde047", 14);
        closeBuildPopover();
      });
      opts.appendChild(sellBtn);
    }
    pop.classList.remove("hidden");
  }

  function closeBuildPopover() {
    activeBuildPadId = null;
    if ($("buildPopover")) $("buildPopover").classList.add("hidden");
  }

  // ==================== Simulation Tick ====================
  function stepGame(dt) {
    if (!G || G.paused || G.ended) return;
    const step = Math.min(dt, 0.05) * G.speedMult;
    G.elapsedSec += step;

    // 1. Passive gold + farm income
    const farmGps = G.towers.reduce((sum, t) => sum + (t.type === "farm" ? TOWER_DEFS.farm.goldPerSec * t.lv : 0), 0);
    G.goldAccum += (G.cfg.passiveGold + farmGps) * step;
    if (G.goldAccum >= 1) {
      const whole = Math.floor(G.goldAccum);
      G.gold += whole;
      G.goldAccum -= whole;
    }

    // 2. Wave spawning
    if (G.spawnQueue.length > 0) {
      G.spawnTimer -= step;
      if (G.spawnTimer <= 0) {
        const nextType = G.spawnQueue.shift();
        spawnEnemy(G, nextType);
        G.spawnTimer = nextType === "boss" ? 1.8 : 1.05;
      }
    } else {
      if (!G.endless && G.wave >= G.maxWaves && G.enemies.length === 0) {
        finishGame(true, `WAVE ${G.maxWaves} 마왕룡 군단을 완벽히 막아냈습니다!`);
        return;
      }
      G.waveCountdown -= step;
      if (G.waveCountdown <= 0) {
        startNextWave(G);
      }
    }

    // 3. Heroes AI & movement
    G.heroes.forEach((h) => {
      if (!h.unlocked) return;
      h.animPhase += step * 7;
      if (h.skillTimer > 0) h.skillTimer = Math.max(0, h.skillTimer - step);
      if (h.hasteTimer > 0) h.hasteTimer = Math.max(0, h.hasteTimer - step);
      if (!h.alive) {
        h.respawnTimer -= step;
        if (h.respawnTimer <= 0) {
          h.alive = true;
          h.hp = h.curMaxHp;
          h.x = ALLY_CASTLE.x + 85;
          h.y = LANE_Y + rand(-40, 40);
          addRingEffect(G, h.x, h.y, 70, "#4ade80", 0.5);
          addFloatText(G, h.x, h.y - 40, `✨ ${h.name} 부활!`, "#86efac", 15);
        }
        return;
      }
      // Subtle passive regen near castle
      if (dist(h, ALLY_CASTLE) < 220) {
        h.hp = Math.min(h.curMaxHp, h.hp + 8 * step);
      }
      if (h.atkTimer > 0) h.atkTimer -= step;

      // Manual move command overrides auto-walk until arrived
      if (h.moveTarget) {
        const d = dist(h, h.moveTarget);
        if (d > 10) {
          const ang = Math.atan2(h.moveTarget.y - h.y, h.moveTarget.x - h.x);
          h.x = clamp(h.x + Math.cos(ang) * h.speed * step, 70, WORLD_W - 70);
          h.y = clamp(h.y + Math.sin(ang) * h.speed * step, 85, WORLD_H - 75);
          h.facing = Math.cos(ang) >= 0 ? 1 : -1;
          return;
        }
        h.moveTarget = null;
      }

      // Find nearest enemy
      const target = findNearest(h, G.enemies, 420);
      if (target) {
        const d = dist(h, target);
        h.facing = target.x >= h.x ? 1 : -1;
        if (d <= h.range + target.radius) {
          if (h.atkTimer <= 0) {
            h.atkTimer = h.atkCd / (h.hasteTimer > 0 ? 1.55 : 1);
            if (h.range > 100) {
              G.projectiles.push({
                side: "ally", x: h.x, y: h.y - 10, target, dmg: h.curAtk,
                speed: 440, color: h.color, radius: 6,
              });
              SFX.arrow();
            } else {
              damageEnemy(G, target, h.curAtk, "#fef08a");
              SFX.hit();
            }
          }
        } else {
          const ang = Math.atan2(target.y - h.y, target.x - h.x);
          h.x += Math.cos(ang) * h.speed * step;
          h.y += Math.sin(ang) * h.speed * step;
        }
      } else if (G.stance === "attack") {
        // March toward Enemy Castle
        const dCastle = dist(h, ENEMY_CASTLE);
        h.facing = 1;
        if (dCastle <= h.range + ENEMY_CASTLE.r) {
          if (h.atkTimer <= 0) {
            h.atkTimer = h.atkCd / (h.hasteTimer > 0 ? 1.55 : 1);
            damageEnemyCastle(G, h.curAtk);
            SFX.hit();
          }
        } else {
          const ang = Math.atan2(ENEMY_CASTLE.y - h.y, ENEMY_CASTLE.x - h.x);
          h.x += Math.cos(ang) * h.speed * 0.88 * step;
          h.y += Math.sin(ang) * h.speed * 0.88 * step;
        }
      }
    });

    // 4. Units (Workers + Army)
    G.units.forEach((u) => {
      u.animPhase += step * 8;
      if (u.hasteTimer > 0) u.hasteTimer = Math.max(0, u.hasteTimer - step);
      if (u.atkTimer > 0) u.atkTimer -= step;

      if (u.kind === "worker") {
        if (u.workerState === "toMine") {
          const d = dist(u, GOLD_MINE);
          if (d <= GOLD_MINE.r + 12) {
            u.workerState = "mining";
            u.mineTimer = 1.6;
          } else {
            const ang = Math.atan2(GOLD_MINE.y - u.y, GOLD_MINE.x - u.x);
            u.x += Math.cos(ang) * u.speed * step;
            u.y += Math.sin(ang) * u.speed * step;
          }
        } else if (u.workerState === "mining") {
          u.mineTimer -= step;
          if (u.mineTimer <= 0) {
            u.carrying = true;
            u.workerState = "toCastle";
          }
        } else {
          const d = dist(u, ALLY_CASTLE);
          if (d <= ALLY_CASTLE.r + 12) {
            u.carrying = false;
            u.workerState = "toMine";
            G.gold += 14;
            addFloatText(G, ALLY_CASTLE.x + 25, ALLY_CASTLE.y - 52, "+14G", "#fde047", 13);
          } else {
            const ang = Math.atan2(ALLY_CASTLE.y - u.y, ALLY_CASTLE.x - u.x);
            u.x += Math.cos(ang) * u.speed * step;
            u.y += Math.sin(ang) * u.speed * step;
          }
        }
        return;
      }

      // Healer AI
      if (u.isHealer) {
        const hurtAlly = findMostHurtAlly(u, G, 280);
        if (hurtAlly && dist(u, hurtAlly) <= u.range) {
          if (u.atkTimer <= 0) {
            u.atkTimer = u.atkCd;
            const maxH = hurtAlly.isHero ? hurtAlly.curMaxHp : hurtAlly.maxHp;
            hurtAlly.hp = Math.min(maxH, hurtAlly.hp + u.atk);
            addRingEffect(G, hurtAlly.x, hurtAlly.y, 34, "#4ade80", 0.35);
            addFloatText(G, hurtAlly.x, hurtAlly.y - 26, `+${u.atk}`, "#86efac", 13);
          }
          return;
        }
        const leader = G.heroes.find((h) => h.alive) || { x: ALLY_CASTLE.x + 260, y: LANE_Y };
        const goalX = clamp(leader.x - 75, 180, ENEMY_CASTLE.x - 160);
        const d = Math.hypot(goalX - u.x, leader.y - u.y);
        if (d > 26) {
          const ang = Math.atan2(leader.y - u.y, goalX - u.x);
          u.x += Math.cos(ang) * u.speed * step;
          u.y += Math.sin(ang) * u.speed * step;
        }
        return;
      }

      // Combat unit AI (Knight / Archer)
      const target = findNearest(u, G.enemies, 360);
      if (target) {
        const d = dist(u, target);
        u.facing = target.x >= u.x ? 1 : -1;
        if (d <= u.range + target.radius) {
          if (u.atkTimer <= 0) {
            u.atkTimer = u.atkCd / (u.hasteTimer > 0 ? 1.45 : 1);
            if (u.range > 90) {
              G.projectiles.push({
                side: "ally", x: u.x, y: u.y - 6, target, dmg: u.atk, speed: 420, color: u.color, radius: 5,
              });
            } else {
              damageEnemy(G, target, u.atk, "#e2e8f0");
            }
          }
        } else {
          const ang = Math.atan2(target.y - u.y, target.x - u.x);
          u.x += Math.cos(ang) * u.speed * step;
          u.y += Math.sin(ang) * u.speed * step;
        }
      } else {
        const dest = G.stance === "attack" ? ENEMY_CASTLE : { x: 460, y: LANE_Y + ((u.uid % 5) - 2) * 35 };
        const dDest = dist(u, dest);
        if (G.stance === "attack" && dDest <= u.range + ENEMY_CASTLE.r) {
          if (u.atkTimer <= 0) {
            u.atkTimer = u.atkCd;
            damageEnemyCastle(G, u.atk);
          }
        } else if (dDest > 24) {
          const ang = Math.atan2(dest.y - u.y, dest.x - u.x);
          u.x += Math.cos(ang) * u.speed * step;
          u.y += Math.sin(ang) * u.speed * step;
        }
      }
    });

    // 5. Towers firing
    G.towers.forEach((t) => {
      if (!t.type || t.type === "farm") return;
      const def = TOWER_DEFS[t.type];
      if (t.cdTimer > 0) t.cdTimer -= step;
      if (t.cdTimer > 0) return;
      const target = findNearest(t, G.enemies, def.range + (t.lv - 1) * 20);
      if (!target) return;
      t.cdTimer = def.cd / (1 + (t.lv - 1) * 0.14);
      const dmg = Math.round(def.dmg * (1 + (t.lv - 1) * 0.55));
      G.projectiles.push({
        side: "ally",
        x: t.x,
        y: t.y - 28,
        target,
        dmg,
        splash: def.splash || 0,
        slow: def.slow || 0,
        speed: t.type === "flame" ? 310 : 480,
        color: def.color,
        radius: t.type === "flame" ? 9 : 6,
      });
      SFX.arrow();
    });

    // 6. Enemies AI
    const allyTargets = [
      ...G.heroes.filter((h) => h.unlocked && h.alive),
      ...G.units.filter((u) => u.kind !== "worker"),
    ];
    G.enemies.forEach((e) => {
      if (e.dead) return;
      e.animPhase += step * 7;
      if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - step);
      if (e.sleepTimer > 0) {
        e.sleepTimer = Math.max(0, e.sleepTimer - step);
        return; // Sleeping!
      }
      if (e.atkTimer > 0) e.atkTimer -= step;

      const curSpeed = e.speed * (e.slowTimer > 0 ? 0.55 : 1);
      const target = findNearest(e, allyTargets, 220);
      if (target) {
        const d = dist(e, target);
        if (d <= e.range + target.radius) {
          if (e.atkTimer <= 0) {
            e.atkTimer = e.atkCd;
            if (e.ranged) {
              G.projectiles.push({
                side: "enemy", x: e.x, y: e.y - 6, target, dmg: e.atk, speed: 340, color: "#fb923c", radius: 6,
              });
            } else {
              damageAlly(G, target, e.atk);
            }
          }
        } else {
          const ang = Math.atan2(target.y - e.y, target.x - e.x);
          e.x += Math.cos(ang) * curSpeed * step;
          e.y += Math.sin(ang) * curSpeed * step;
        }
      } else {
        const dCastle = dist(e, ALLY_CASTLE);
        if (dCastle <= e.range + ALLY_CASTLE.r) {
          if (e.atkTimer <= 0) {
            e.atkTimer = e.atkCd;
            damageAllyCastle(G, e.atk);
            SFX.hit();
          }
        } else {
          const ang = Math.atan2(ALLY_CASTLE.y - e.y, ALLY_CASTLE.x - e.x);
          e.x += Math.cos(ang) * curSpeed * step;
          e.y += Math.sin(ang) * curSpeed * step;
        }
      }
    });

    // 7. Projectiles
    for (let i = G.projectiles.length - 1; i >= 0; i--) {
      const pr = G.projectiles[i];
      if (!pr.target || pr.target.dead || (pr.target.isHero && !pr.target.alive)) {
        G.projectiles.splice(i, 1);
        continue;
      }
      const d = dist(pr, pr.target);
      if (d <= pr.speed * step + 12) {
        if (pr.side === "ally") {
          if (pr.splash) {
            SFX.boom();
            addRingEffect(G, pr.target.x, pr.target.y, pr.splash, "#f97316", 0.35);
            G.enemies.forEach((e) => {
              if (dist(pr.target, e) <= pr.splash) damageEnemy(G, e, pr.dmg, "#fdba74");
            });
          } else {
            if (pr.slow) pr.target.slowTimer = Math.max(pr.target.slowTimer || 0, pr.slow);
            damageEnemy(G, pr.target, pr.dmg, pr.color);
          }
        } else {
          damageAlly(G, pr.target, pr.dmg);
        }
        G.projectiles.splice(i, 1);
      } else {
        const ang = Math.atan2(pr.target.y - pr.y, pr.target.x - pr.x);
        pr.x += Math.cos(ang) * pr.speed * step;
        pr.y += Math.sin(ang) * pr.speed * step;
      }
    }

    // Cleanup dead units & enemies
    G.enemies = G.enemies.filter((e) => !e.dead);
    G.units = G.units.filter((u) => u.hp > 0);

    // 8. Visual FX & Floating Texts
    for (let i = G.effects.length - 1; i >= 0; i--) {
      G.effects[i].life -= step;
      if (G.effects[i].life <= 0) G.effects.splice(i, 1);
    }
    for (let i = G.floatTexts.length - 1; i >= 0; i--) {
      const ft = G.floatTexts[i];
      ft.life -= step;
      ft.y -= 28 * step;
      if (ft.life <= 0) G.floatTexts.splice(i, 1);
    }
  }

  function damageAlly(st, ally, dmg) {
    ally.hp -= dmg;
    if (ally.hp <= 0) {
      if (ally.isHero) {
        ally.alive = false;
        ally.hp = 0;
        ally.respawnTimer = 8.0;
        addFloatText(st, ally.x, ally.y - 36, `💫 ${ally.name} 8초 후 부활!`, "#fda4af", 15);
      } else {
        ally.hp = 0;
      }
    }
  }

  function findNearest(from, list, maxRange) {
    let best = null;
    let bestD = maxRange;
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (it.dead || (it.isHero && !it.alive)) continue;
      const d = dist(from, it);
      if (d < bestD) {
        bestD = d;
        best = it;
      }
    }
    return best;
  }

  function findMostHurtAlly(from, st, maxRange) {
    const pool = [...st.heroes.filter((h) => h.unlocked && h.alive), ...st.units.filter((u) => u.kind !== "worker")];
    let best = null;
    let lowestRatio = 0.96;
    pool.forEach((a) => {
      const maxH = a.isHero ? a.curMaxHp : a.maxHp;
      const ratio = a.hp / maxH;
      if (ratio < lowestRatio && dist(from, a) <= maxRange) {
        lowestRatio = ratio;
        best = a;
      }
    });
    return best;
  }

  function finishGame(victory, desc) {
    G.ended = true;
    saveBestRecord(G.wave, G.kills, G.diffKey);
    $("resEmoji").textContent = victory ? "🏆" : "🛡️";
    $("resTitle").textContent = victory ? "승리! 꼬룡이 왕국 수호 성공!" : "아쉬운 패배! 다시 도전해요!";
    $("resDesc").textContent = desc;
    $("resStats").innerHTML = `
      <div class="rs-box"><span>도달 웨이브</span><strong>WAVE ${G.wave}</strong></div>
      <div class="rs-box"><span>처치한 적</span><strong>${G.kills}마리</strong></div>
      <div class="rs-box"><span>플레이 시간</span><strong>${Math.floor(G.elapsedSec)}초</strong></div>
    `;
    const canEndless = victory && !G.endless && G.enemyCastleHp > 0;
    $("btnContinueEndless").classList.toggle("hidden", !canEndless);
    $("resultModal").classList.remove("hidden");
  }

  // ==================== Canvas Rendering ====================
  function resizeCanvas() {
    if (!canvas) return;
    const stage = $("battleStage");
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(320, Math.floor(rect.width * dpr));
    canvas.height = Math.max(240, Math.floor(rect.height * dpr));
  }

  function getWorldTransform() {
    const sx = canvas.width / WORLD_W;
    const sy = canvas.height / WORLD_H;
    const scale = Math.min(sx, sy);
    const ox = (canvas.width - WORLD_W * scale) / 2;
    const oy = (canvas.height - WORLD_H * scale) / 2;
    return { scale, ox, oy };
  }

  function screenToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / rect.width;
    const cx = (clientX - rect.left) * dpr;
    const cy = (clientY - rect.top) * dpr;
    const { scale, ox, oy } = getWorldTransform();
    return { x: (cx - ox) / scale, y: (cy - oy) / scale };
  }

  function renderFrame() {
    if (!G || !ctx) return;
    const { scale, ox, oy } = getWorldTransform();

    // Backdrop fill
    ctx.fillStyle = "#0f3d23";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);

    // 1. Lush Emerald Fantasy Battlefield
    const bgGrad = ctx.createLinearGradient(0, 0, WORLD_W, 0);
    bgGrad.addColorStop(0, "#166534");
    bgGrad.addColorStop(0.55, "#15803d");
    bgGrad.addColorStop(1, "#3f2e2b");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // Decorative grass tufts & subtle Warcraft grid tiles
    ctx.fillStyle = "rgba(255,255,255,0.035)";
    for (let x = 0; x < WORLD_W; x += 80) {
      for (let y = 0; y < WORLD_H; y += 80) {
        if (((x + y) / 80) % 2 === 0) ctx.fillRect(x, y, 80, 80);
      }
    }

    // Golden Dirt Battle Road
    ctx.fillStyle = "#b48a54";
    ctx.beginPath();
    ctx.roundRect(70, LANE_Y - 72, WORLD_W - 140, 144, 48);
    ctx.fill();
    ctx.strokeStyle = "rgba(253, 224, 71, 0.25)";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Road center stones
    ctx.fillStyle = "rgba(255, 248, 220, 0.18)";
    for (let rx = 200; rx < WORLD_W - 200; rx += 95) {
      ctx.beginPath();
      ctx.ellipse(rx, LANE_Y, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Gold Donut Mine
    ctx.save();
    ctx.fillStyle = "#78350f";
    ctx.beginPath();
    ctx.arc(GOLD_MINE.x, GOLD_MINE.y, GOLD_MINE.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#facc15";
    ctx.stroke();
    ctx.font = "34px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("⛏️", GOLD_MINE.x - 10, GOLD_MINE.y - 4);
    ctx.fillText("🪙", GOLD_MINE.x + 14, GOLD_MINE.y + 8);
    ctx.font = "bold 14px sans-serif";
    ctx.fillStyle = "#fef08a";
    ctx.fillText("황금 도넛 광산", GOLD_MINE.x, GOLD_MINE.y + 56);
    ctx.restore();

    // 3. Build Pads & Towers
    G.towers.forEach((t) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(t.x, t.y, 38, 0, Math.PI * 2);
      if (!t.type) {
        ctx.fillStyle = "rgba(16, 185, 129, 0.26)";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 5]);
        ctx.strokeStyle = "#fde047";
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = "bold 22px sans-serif";
        ctx.fillStyle = "#fef08a";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("➕", t.x, t.y - 4);
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("타워 건설", t.x, t.y + 20);
      } else {
        const def = TOWER_DEFS[t.type];
        ctx.fillStyle = "#1e293b";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = def.color;
        ctx.stroke();
        ctx.font = "30px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(def.name.split(" ")[0], t.x, t.y - 4);
        ctx.font = "bold 12px sans-serif";
        ctx.fillStyle = "#fde047";
        ctx.fillText(`Lv.${t.lv}`, t.x, t.y + 24);
      }
      ctx.restore();
    });

    // 4. Castles (Ally Left & Dark Enemy Right)
    drawCastle(ALLY_CASTLE.x, ALLY_CASTLE.y, "🏰", "꼬룡이 성채", "#38bdf8", G.allyCastleHp, G.allyCastleMaxHp);
    drawCastle(ENEMY_CASTLE.x, ENEMY_CASTLE.y, "🏯", "어둠의 성채", "#ef4444", G.enemyCastleHp, G.enemyCastleMaxHp);

    // 5. Effects (Underlay rings & beams)
    G.effects.forEach((fx) => {
      const a = clamp(fx.life / fx.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = a;
      if (fx.kind === "ring") {
        const curR = fx.maxR * (1 - a * 0.65);
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, curR, 0, Math.PI * 2);
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = fx.color;
        ctx.globalAlpha = a * 0.16;
        ctx.fill();
      } else if (fx.kind === "beam") {
        ctx.beginPath();
        ctx.moveTo(fx.x1, fx.y1);
        ctx.lineTo(fx.x2, fx.y2);
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = fx.width * a + 4;
        ctx.lineCap = "round";
        ctx.stroke();
      }
      ctx.restore();
    });

    // 6. Units (Workers + Knights/Archers/Healers)
    G.units.forEach((u) => {
      const bob = Math.sin(u.animPhase) * 3;
      drawShadow(u.x, u.y + 16, 15);
      ctx.save();
      ctx.beginPath();
      ctx.arc(u.x, u.y + bob, u.radius, 0, Math.PI * 2);
      ctx.fillStyle = "#0f172a";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = u.hasteTimer > 0 ? "#f0abfc" : u.color;
      ctx.stroke();
      ctx.font = "20px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(u.emoji, u.x, u.y + bob + 1);
      if (u.carrying) {
        ctx.font = "14px sans-serif";
        ctx.fillText("🪙", u.x + 14, u.y + bob - 14);
      }
      drawHpBar(u.x, u.y - 26, 32, u.hp, u.maxHp, "#4ade80");
      ctx.restore();
    });

    // 7. Official 4 Kkoryong Brother Heroes (REAL cutout.png Sprites!)
    G.heroes.forEach((h) => {
      if (!h.unlocked || !h.alive) return;
      const bob = Math.sin(h.animPhase) * 4;
      const isSel = G.selectedHeroId === "all" || G.selectedHeroId === h.id;
      drawShadow(h.x, h.y + 26, 26);

      // Warcraft Selection Ring
      if (isSel) {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(h.x, h.y + 25, 31, 12, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
      }

      // Haste aura
      if (h.hasteTimer > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(h.x, h.y + bob, 36, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(232, 121, 249, 0.7)";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
      }

      const img = heroImages[h.id];
      ctx.save();
      ctx.translate(h.x, h.y + bob);
      if (h.facing < 0) ctx.scale(-1, 1);
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, -36, -38, 72, 72);
      } else {
        ctx.fillStyle = h.color;
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Hero HP bar + Level pill
      drawHpBar(h.x, h.y - 44, 54, h.hp, h.curMaxHp, "#22c55e");
      ctx.save();
      ctx.font = "bold 12px sans-serif";
      ctx.fillStyle = "#fde047";
      ctx.textAlign = "center";
      ctx.fillText(`Lv.${h.lv} ${h.name}`, h.x, h.y - 52);
      ctx.restore();
    });

    // 8. Enemies
    G.enemies.forEach((e) => {
      const bob = e.sleepTimer > 0 ? 0 : Math.sin(e.animPhase) * 3.5;
      drawShadow(e.x, e.y + e.radius - 2, e.radius * 0.9);
      ctx.save();
      ctx.beginPath();
      ctx.arc(e.x, e.y + bob, e.radius, 0, Math.PI * 2);
      ctx.fillStyle = e.slowTimer > 0 ? "#164e63" : "#1f1215";
      ctx.fill();
      ctx.lineWidth = e.isBoss ? 5 : 3;
      ctx.strokeStyle = e.sleepTimer > 0 ? "#facc15" : e.slowTimer > 0 ? "#67e8f9" : e.color;
      ctx.stroke();
      ctx.font = `${e.isBoss ? 44 : 24}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(e.emoji, e.x, e.y + bob + 2);
      if (e.sleepTimer > 0) {
        ctx.font = "bold 16px sans-serif";
        ctx.fillStyle = "#fde047";
        ctx.fillText("💤", e.x + e.radius - 4, e.y - e.radius + 4);
      }
      drawHpBar(e.x, e.y - e.radius - 10, e.isBoss ? 86 : 38, e.hp, e.maxHp, "#ef4444");
      ctx.restore();
    });

    // 9. Projectiles
    G.projectiles.forEach((pr) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
      ctx.fillStyle = pr.color;
      ctx.shadowColor = pr.color;
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.restore();
    });

    // 10. Floating Damage / Gold / Level-Up Texts
    G.floatTexts.forEach((ft) => {
      ctx.save();
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.font = `900 ${ft.size}px sans-serif`;
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(0,0,0,0.75)";
      ctx.lineWidth = 3.5;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });

    ctx.restore();
  }

  function drawShadow(x, y, rx) {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, rx * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHpBar(x, y, w, hp, maxHp, color) {
    const ratio = clamp(hp / Math.max(1, maxHp), 0, 1);
    ctx.fillStyle = "rgba(15,23,42,0.85)";
    ctx.fillRect(x - w / 2, y, w, 6);
    ctx.fillStyle = color;
    ctx.fillRect(x - w / 2, y, w * ratio, 6);
  }

  function drawCastle(x, y, emoji, label, color, hp, maxHp) {
    drawShadow(x, y + 54, 54);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 58, 0, Math.PI * 2);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.font = "54px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(emoji, x, y - 4);
    ctx.font = "bold 14px sans-serif";
    ctx.fillStyle = "#f8fafc";
    ctx.fillText(label, x, y + 74);
    drawHpBar(x, y - 74, 96, hp, maxHp, color);
    ctx.restore();
  }

  // ==================== HUD Rendering ====================
  function renderHeroConsole() {
    const wrap = $("heroConsole");
    if (!wrap || !G) return;
    wrap.innerHTML = "";
    G.heroes.forEach((h) => {
      const card = document.createElement("div");
      const isSel = h.unlocked && (G.selectedHeroId === "all" || G.selectedHeroId === h.id);
      card.className = `hero-card ${isSel ? "selected" : ""} ${!h.unlocked ? "locked" : ""}`;
      card.dataset.heroId = h.id;
      const hpPct = h.unlocked ? Math.round((h.hp / Math.max(1, h.curMaxHp)) * 100) : 0;
      card.innerHTML = `
        <div class="hc-top">
          <img class="hc-avatar" src="${h.imgSrc}" alt="${h.name}" />
          <div class="hc-meta">
            <div class="hc-name-row">
              <span>${h.badge} ${h.name}</span>
              <span class="hc-lv">${h.unlocked ? `Lv.${h.lv}` : `🪙${h.unlockCost}`}</span>
            </div>
            <div class="hc-bar-track"><div class="hc-hp-fill" id="hpFill_${h.id}" style="width:${hpPct}%"></div></div>
          </div>
        </div>
        <button type="button" class="hc-skill-btn ${!h.unlocked ? "is-summon" : ""}" id="skillBtn_${h.id}">
          ${h.unlocked ? `[${h.key}] ${h.skillName}` : `✨ 소환 (${h.unlockCost}G)`}
        </button>
      `;
      card.querySelector(".hc-top").addEventListener("click", () => unlockOrSelectHero(h.id));
      card.querySelector(".hc-skill-btn").addEventListener("click", () => castHeroSkill(h.id));
      wrap.appendChild(card);
    });
  }

  function updateHudDom() {
    if (!G) return;
    const pop = getPopInfo(G);
    $("hudGold").textContent = Math.floor(G.gold);
    $("hudGoldRate").textContent = `+${getGoldPerSec(G)}/s`;
    $("hudPop").textContent = `${pop.used} / ${pop.cap}`;
    $("hudWave").textContent = G.endless ? `무한 W${G.wave}` : `WAVE ${Math.max(1, G.wave)}/${G.maxWaves}`;
    $("hudNextWave").textContent = G.spawnQueue.length ? "진격 중" : `${Math.ceil(G.waveCountdown)}s`;

    $("barAllyHp").style.width = `${Math.round((G.allyCastleHp / G.allyCastleMaxHp) * 100)}%`;
    $("txtAllyHp").textContent = `${Math.ceil(G.allyCastleHp)}`;
    $("barEnemyHp").style.width = `${Math.round((G.enemyCastleHp / G.enemyCastleMaxHp) * 100)}%`;
    $("txtEnemyHp").textContent = `${Math.ceil(G.enemyCastleHp)}`;

    const selHero = G.heroes.find((h) => h.id === G.selectedHeroId);
    $("selectedHint").textContent = selHero ? `${selHero.badge} ${selHero.name} 선택됨` : "4형제 전체 이동";

    // Update hero HP bars & skill cooldown buttons smoothly
    G.heroes.forEach((h) => {
      const fill = $(`hpFill_${h.id}`);
      const btn = $(`skillBtn_${h.id}`);
      if (fill && h.unlocked) {
        fill.style.width = `${Math.round((h.hp / Math.max(1, h.curMaxHp)) * 100)}%`;
      }
      if (btn) {
        if (!h.unlocked) {
          btn.disabled = G.gold < h.unlockCost;
          btn.textContent = `✨ 소환 (${h.unlockCost}G)`;
        } else if (!h.alive) {
          btn.disabled = true;
          btn.textContent = `💫 부활 ${Math.ceil(h.respawnTimer)}s`;
        } else if (h.skillTimer > 0) {
          btn.disabled = true;
          btn.textContent = `⏳ ${Math.ceil(h.skillTimer)}s`;
        } else {
          btn.disabled = false;
          btn.textContent = `[${h.key}] ${h.skillName}`;
        }
      }
    });

    // Update unit train button affordability
    const popFull = pop.used >= pop.cap;
    document.querySelectorAll("[data-train]").forEach((btn) => {
      const k = btn.getAttribute("data-train");
      const def = UNIT_DEFS[k];
      btn.disabled = !def || G.gold < def.cost || popFull;
    });
  }

  // ==================== Main Loop & Input ====================
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    stepGame(dt);
    renderFrame();
    updateHudDom();
    rafId = requestAnimationFrame(loop);
  }

  function startNewGame(diffKey) {
    if (rafId) cancelAnimationFrame(rafId);
    closeBuildPopover();
    $("titleScreen").classList.add("hidden");
    $("resultModal").classList.add("hidden");
    $("gameShell").classList.remove("hidden");

    G = createGameState(diffKey || selectedDiff);
    resizeCanvas();
    renderHeroConsole();
    updateHudDom();
    showBanner(`${G.cfg.label} 전투 개시! 초록 터를 눌러 타워를 지으세요!`, 2800);
    lastTs = 0;
    rafId = requestAnimationFrame(loop);
  }

  function handleCanvasPointer(clientX, clientY) {
    if (!G || G.ended || G.paused) return;
    const pt = screenToWorld(clientX, clientY);

    // 1. Check build pads
    for (let i = 0; i < G.towers.length; i++) {
      const pad = G.towers[i];
      if (dist(pt, pad) <= 44) {
        openBuildPopover(pad);
        return;
      }
    }
    closeBuildPopover();

    // 2. Check clicking directly on a hero to select
    for (let i = 0; i < G.heroes.length; i++) {
      const h = G.heroes[i];
      if (h.unlocked && h.alive && dist(pt, h) <= 36) {
        G.selectedHeroId = h.id;
        renderHeroConsole();
        addRingEffect(G, h.x, h.y, 44, "#fde047", 0.3);
        return;
      }
    }

    // 3. Move selected hero(es) to tapped spot (Warcraft Move Command!)
    const tx = clamp(pt.x, 85, WORLD_W - 85);
    const ty = clamp(pt.y, 95, WORLD_H - 85);
    const targets = G.heroes.filter((h) => h.unlocked && h.alive && (G.selectedHeroId === "all" || G.selectedHeroId === h.id));
    targets.forEach((h, idx) => {
      const offY = targets.length > 1 ? (idx - (targets.length - 1) / 2) * 34 : 0;
      h.moveTarget = { x: tx, y: clamp(ty + offY, 95, WORLD_H - 85) };
    });
    addRingEffect(G, tx, ty, 38, "#4ade80", 0.35);
    SFX.arrow();
  }

  function init() {
    canvas = $("gameCanvas");
    ctx = canvas.getContext("2d");
    renderBestRecordLine();

    // Difficulty cards
    document.querySelectorAll(".diff-card").forEach((card) => {
      card.addEventListener("click", () => {
        selectedDiff = card.getAttribute("data-diff") || "kids";
        document.querySelectorAll(".diff-card").forEach((c) => c.classList.toggle("active", c === card));
      });
    });

    $("btnStartGame").addEventListener("click", () => startNewGame(selectedDiff));
    $("btnPlayAgain").addEventListener("click", () => startNewGame(selectedDiff));
    $("btnBackTitle").addEventListener("click", () => {
      if (rafId) cancelAnimationFrame(rafId);
      $("resultModal").classList.add("hidden");
      $("gameShell").classList.add("hidden");
      $("titleScreen").classList.remove("hidden");
    });
    $("btnContinueEndless").addEventListener("click", () => {
      G.endless = true;
      G.ended = false;
      G.waveCountdown = 3.0;
      $("resultModal").classList.add("hidden");
      showBanner("🔥 무한 챌린지 개시! 최고 기록에 도전하세요!", 2600);
    });

    // Top HUD controls
    $("btnStance").addEventListener("click", () => {
      if (!G) return;
      G.stance = G.stance === "attack" ? "defend" : "attack";
      const btn = $("btnStance");
      btn.textContent = G.stance === "attack" ? "⚔️ 총공격" : "🛡️ 기지수비";
      btn.className = `hud-mini-btn ${G.stance === "attack" ? "is-attack" : "is-defend"}`;
    });
    $("btnSpeed").addEventListener("click", () => {
      if (!G) return;
      G.speedMult = G.speedMult === 1 ? 2 : 1;
      $("btnSpeed").textContent = `⏩ ${G.speedMult}x`;
    });
    $("btnSound").addEventListener("click", () => {
      SFX.enabled = !SFX.enabled;
      $("btnSound").textContent = SFX.enabled ? "🔊" : "🔇";
    });
    $("btnPause").addEventListener("click", () => {
      if (!G) return;
      G.paused = !G.paused;
      $("btnPause").textContent = G.paused ? "▶" : "⏸";
    });
    $("btnMenuHome").addEventListener("click", () => {
      if (rafId) cancelAnimationFrame(rafId);
      $("gameShell").classList.add("hidden");
      $("titleScreen").classList.remove("hidden");
    });
    $("btnCloseBp").addEventListener("click", closeBuildPopover);

    // Train buttons
    document.querySelectorAll("[data-train]").forEach((btn) => {
      btn.addEventListener("click", () => trainUnit(btn.getAttribute("data-train")));
    });

    // Canvas mouse & touch
    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      handleCanvasPointer(e.clientX, e.clientY);
    });
    canvas.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      handleCanvasPointer(e.clientX, e.clientY);
    });

    // Keyboard shortcuts: Q/W/E/R skills, 1-4 select hero, A select all, Space pause
    document.addEventListener("keydown", (e) => {
      if (!G || G.ended) return;
      const k = e.key.toLowerCase();
      if (k === "q") castHeroSkill("kkoryong");
      else if (k === "w") castHeroSkill("ttungryong");
      else if (k === "e") castHeroSkill("gwiryeong");
      else if (k === "r") castHeroSkill("naryong");
      else if (k === "1") unlockOrSelectHero("kkoryong");
      else if (k === "2") unlockOrSelectHero("ttungryong");
      else if (k === "3") unlockOrSelectHero("gwiryeong");
      else if (k === "4") unlockOrSelectHero("naryong");
      else if (k === "a") { G.selectedHeroId = "all"; renderHeroConsole(); }
      else if (k === " ") { e.preventDefault(); $("btnPause").click(); }
    });

    window.addEventListener("resize", resizeCanvas);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
