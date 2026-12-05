(() => {
  "use strict";

  // ==================== World & S-Curve Fairytale Map ====================
  const WORLD_W = 1360;
  const WORLD_H = 700;

  // Winding S-curve storybook path (Entry Top-Left -> Castle Bottom-Right)
  const PATH_POINTS = [
    { x: 68, y: 175 },
    { x: 380, y: 175 },
    { x: 430, y: 205 },
    { x: 430, y: 495 },
    { x: 480, y: 530 },
    { x: 845, y: 530 },
    { x: 895, y: 490 },
    { x: 895, y: 205 },
    { x: 945, y: 170 },
    { x: 1175, y: 170 },
    { x: 1215, y: 215 },
    { x: 1215, y: 510 },
  ];

  // 8 Strategic Flower Pads nestled around S-curve bends
  const PAD_SLOTS = [
    { id: 0, x: 265, y: 278 },
    { id: 1, x: 545, y: 270 },
    { id: 2, x: 545, y: 425 },
    { id: 3, x: 310, y: 445 },
    { id: 4, x: 775, y: 420 },
    { id: 5, x: 775, y: 265 },
    { id: 6, x: 1030, y: 280 },
    { id: 7, x: 1065, y: 455 },
  ];

  // Decorative storybook meadow scenery
  const TREES = [
    { x: 115, y: 85, s: 1.05 }, { x: 245, y: 78, s: 0.9 }, { x: 560, y: 92, s: 1.1 },
    { x: 730, y: 85, s: 0.95 }, { x: 1095, y: 76, s: 1.0 }, { x: 1285, y: 95, s: 1.1 },
    { x: 115, y: 365, s: 1.05 }, { x: 145, y: 585, s: 1.15 }, { x: 350, y: 625, s: 0.95 },
    { x: 660, y: 635, s: 1.0 }, { x: 955, y: 630, s: 1.05 }, { x: 1300, y: 345, s: 0.95 },
  ];

  const FLOWERS = [
    { x: 185, y: 265, c: "#fef08a" }, { x: 345, y: 100, c: "#fbcfe8" }, { x: 495, y: 145, c: "#fde047" },
    { x: 660, y: 345, c: "#ffffff" }, { x: 675, y: 185, c: "#fbcfe8" }, { x: 845, y: 615, c: "#fef08a" },
    { x: 990, y: 385, c: "#ffffff" }, { x: 1135, y: 340, c: "#fbcfe8" }, { x: 220, y: 530, c: "#fef08a" },
    { x: 645, y: 455, c: "#fde047" }, { x: 440, y: 625, c: "#ffffff" }, { x: 1110, y: 590, c: "#fbcfe8" },
  ];

  const DIFF_CFG = {
    kids: { label: "🐣 쉬움 (5~8세)", startGold: 180, lives: 15, hpMult: 0.72, spdMult: 0.80, rewardMult: 1.25 },
    standard: { label: "⭐ 보통 (9~13세)", startGold: 145, lives: 12, hpMult: 1.0, spdMult: 1.0, rewardMult: 1.0 },
    master: { label: "🔥 어려움 (고수)", startGold: 130, lives: 10, hpMult: 1.35, spdMult: 1.14, rewardMult: 0.95 },
  };

  // The 4 Official Master Kkoryong Brother Towers!
  const BROTHER_TOWERS = {
    kkoryong: {
      id: "kkoryong",
      name: "🩵 꼬룡이",
      title: "번개 별 속사",
      desc: "빠르게 팡팡! 하늘색 별빛 번개 발사",
      imgSrc: "./assets/kkoryong.png",
      cost: 50,
      range: 215,
      dmg: 22,
      cd: 0.55,
      color: "#38bdf8",
      projKind: "star",
    },
    ttungryong: {
      id: "ttungryong",
      name: "🧡 뚱룡이",
      title: "도넛 광역 대포",
      desc: "딸기 도넛 폭탄! 주변 젤리 한방에 쾅",
      imgSrc: "./assets/ttungryong.png",
      cost: 75,
      range: 205,
      dmg: 38,
      splash: 92,
      cd: 1.28,
      color: "#fb923c",
      projKind: "donut",
    },
    gwiryeong: {
      id: "gwiryeong",
      name: "🩷 귀룡이",
      title: "꽃빛 광선 + 응원",
      desc: "반짝 레이저 + 옆 형제들 속도 UP!",
      imgSrc: "./assets/gwiryeong.png",
      cost: 80,
      range: 235,
      dmg: 30,
      cd: 0.88,
      auraRange: 230,
      color: "#f472b6",
      projKind: "beam",
    },
    naryong: {
      id: "naryong",
      name: "💜 나룡이",
      title: "졸음 비눗방울",
      desc: "느리게 + 가끔 쿨쿨 잠재워요!",
      imgSrc: "./assets/naryong.png",
      cost: 65,
      range: 210,
      dmg: 14,
      cd: 0.95,
      slowDur: 2.8,
      sleepChance: 0.28,
      color: "#a78bfa",
      projKind: "bubble",
    },
  };

  // Cute Hand-Drawn Cartoon Jelly Monsters!
  const MONSTER_TYPES = {
    purple: { name: "말랑 보라 젤리", hp: 62, speed: 74, reward: 14, radius: 22, body: "#a855f7", cheek: "#f472b6", style: "slime" },
    orange: { name: "달리기 귤 젤리", hp: 48, speed: 112, reward: 16, radius: 19, body: "#fb923c", cheek: "#fef08a", style: "runner" },
    beetle: { name: "투구 딱정 젤리", hp: 165, speed: 54, reward: 24, radius: 26, body: "#14b8a6", cheek: "#99f6e4", style: "armored" },
    bat: { name: "날개 톡톡 박쥐", hp: 85, speed: 96, reward: 20, radius: 21, body: "#6366f1", cheek: "#f9a8d4", style: "bat" },
    boss: { name: "👑 거대 젤리킹", hp: 820, speed: 46, reward: 120, radius: 44, body: "#ef4444", cheek: "#fde047", style: "boss", isBoss: true },
  };

  const BEST_KEY = "kkoryong_defense_best_v2";

  // Preload 4 official master sprites
  const sprites = {};
  Object.values(BROTHER_TOWERS).forEach((t) => {
    const im = new Image();
    im.src = t.imgSrc;
    sprites[t.id] = im;
  });

  // Precompute path segment lengths for smooth movement
  const PATH_SEGS = [];
  let TOTAL_PATH_LEN = 0;
  for (let i = 0; i < PATH_POINTS.length - 1; i++) {
    const a = PATH_POINTS[i];
    const b = PATH_POINTS[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    PATH_SEGS.push({ a, b, len, startDist: TOTAL_PATH_LEN });
    TOTAL_PATH_LEN += len;
  }

  function pointOnPath(d) {
    const clamped = Math.max(0, Math.min(TOTAL_PATH_LEN, d));
    for (let i = 0; i < PATH_SEGS.length; i++) {
      const s = PATH_SEGS[i];
      if (clamped <= s.startDist + s.len || i === PATH_SEGS.length - 1) {
        const t = s.len > 0 ? (clamped - s.startDist) / s.len : 0;
        return {
          x: s.a.x + (s.b.x - s.a.x) * t,
          y: s.a.y + (s.b.y - s.a.y) * t,
          dirX: s.b.x >= s.a.x ? 1 : -1,
        };
      }
    }
    return { x: PATH_POINTS[0].x, y: PATH_POINTS[0].y, dirX: 1 };
  }

  // ==================== Cheerful Kid-Friendly Marimba SFX ====================
  const SFX = {
    ctx: null,
    on: true,
    ensure() {
      if (!this.on) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    },
    note(freq, dur = 0.11, type = "sine", vol = 0.08, slide = null) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(60, slide), t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    },
    pop() { this.note(520, 0.08, "sine", 0.07, 780); },
    shoot() { this.note(680, 0.06, "triangle", 0.045, 420); },
    donut() { this.note(220, 0.18, "triangle", 0.08, 95); },
    bubble() { this.note(420, 0.12, "sine", 0.06, 860); },
    coin() {
      this.note(880, 0.07, "sine", 0.06);
      setTimeout(() => this.note(1318, 0.1, "sine", 0.06), 55);
    },
    place() {
      [523, 659, 784].forEach((f, i) => setTimeout(() => this.note(f, 0.1, "triangle", 0.07), i * 55));
    },
    magic() {
      [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => this.note(f, 0.14, "sine", 0.08), i * 65));
    },
    hurt() { this.note(200, 0.18, "sawtooth", 0.07, 110); },
    victory() {
      [523, 659, 784, 1046, 784, 1046].forEach((f, i) => setTimeout(() => this.note(f, 0.16, "triangle", 0.09), i * 95));
    },
  };

  // ==================== Helpers & State ====================
  const $ = (id) => document.getElementById(id);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);

  let selectedDiff = "kids";
  let G = null;
  let canvas, ctx;
  let rafId = null;
  let lastTs = 0;
  let bannerTimer = null;

  function loadBest() {
    try { return JSON.parse(localStorage.getItem(BEST_KEY) || "null"); } catch (_) { return null; }
  }
  function saveBest(wave, score, diff) {
    const prev = loadBest();
    if (!prev || score > prev.score || wave > prev.wave) {
      try { localStorage.setItem(BEST_KEY, JSON.stringify({ wave, score, diff })); } catch (_) {}
    }
    renderBestLine();
  }
  function renderBestLine() {
    const el = $("bestRecordLine");
    if (!el) return;
    const b = loadBest();
    el.textContent = b
      ? `🏆 최고 기록: WAVE ${b.wave} · ${b.score.toLocaleString()}점 (${(DIFF_CFG[b.diff] || {}).label || b.diff})`
      : "🏆 최고 기록: 첫 번째 꼬룡이 마을 수호자가 되어보세요!";
  }

  function showBanner(msg, dur = 2200) {
    const el = $("waveBanner");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.add("hidden"), dur);
  }

  function setCoach(step, brotherKey, title, msg) {
    if (!G || G.coachDismissed) return;
    G.tutStep = step;
    const box = $("coachBubble");
    if (!box) return;
    if (step === 0) {
      box.classList.add("hidden");
      return;
    }
    $("coachImg").src = BROTHER_TOWERS[brotherKey].imgSrc;
    $("coachTitle").textContent = title;
    $("coachMsg").textContent = msg;
    box.classList.remove("hidden");
  }

  function createState(diffKey) {
    const cfg = DIFF_CFG[diffKey] || DIFF_CFG.kids;
    return {
      diffKey,
      cfg,
      paused: false,
      ended: false,
      endless: false,
      speedMult: 1,
      gold: cfg.startGold,
      lives: cfg.lives,
      maxLives: cfg.lives,
      score: 0,
      kills: 0,
      wave: 0,
      maxWaves: 10,
      waveActive: false,
      spawnQueue: [],
      spawnTimer: 0,
      pads: PAD_SLOTS.map((p) => ({
        ...p,
        tower: null, // { id, lv, cdTimer, recoil, facing }
      })),
      selectedPadId: null,
      monsters: [],
      projectiles: [],
      particles: [],
      beams: [],
      floatTexts: [],
      cdStar: 0,
      cdSleep: 0,
      cloudOffset: 0,
      time: 0,
      tutStep: 1, // 1=place first tower, 2=click wave start, 3=try magic/upgrade, 0=done
      coachDismissed: false,
      nextId: 1,
    };
  }

  // ==================== Wave Logic ====================
  function buildWaveQueue(waveNum) {
    const q = [];
    const count = 6 + Math.floor(waveNum * 2.1);
    for (let i = 0; i < count; i++) {
      let type = "purple";
      if (waveNum >= 2 && i % 3 === 1) type = "orange";
      if (waveNum >= 3 && i % 4 === 2) type = "bat";
      if (waveNum >= 4 && i % 4 === 0) type = "beetle";
      q.push(type);
    }
    if (waveNum % 5 === 0) q.push("boss");
    return q;
  }

  function launchNextWave() {
    if (!G || G.ended || G.waveActive) return;
    closeTowerPicker();
    G.wave += 1;
    G.waveActive = true;
    G.spawnQueue = buildWaveQueue(G.wave);
    G.spawnTimer = 0.25;

    if (G.wave % 5 === 0) {
      SFX.magic();
      showBanner(`👑 보스 등장! WAVE ${G.wave} 거대 젤리킹을 막아라!`, 3200);
    } else {
      SFX.place();
      showBanner(`🌊 WAVE ${G.wave}${G.endless ? " (무한)" : ` / ${G.maxWaves}`} 출발!`, 2000);
    }

    if (G.tutStep === 2) {
      setCoach(
        3,
        "ttungryong",
        "🧡 뚱룡이 팁!",
        "잘했어! 세운 형제를 한 번 더 누르면 ★레벨업 되고, 위험할 땐 아래 '🌟 별똥별'이나 '💤 쿨쿨 마법'을 눌러봐!"
      );
    }
  }

  function spawnMonster(typeKey) {
    const base = MONSTER_TYPES[typeKey] || MONSTER_TYPES.purple;
    const scale = 1 + (G.wave - 1) * 0.16;
    const hp = Math.round(base.hp * G.cfg.hpMult * scale);
    const reward = Math.max(8, Math.round(base.reward * G.cfg.rewardMult));
    const startPt = pointOnPath(0);
    G.monsters.push({
      uid: G.nextId++,
      typeKey,
      ...base,
      hp,
      maxHp: hp,
      speed: base.speed * G.cfg.spdMult,
      reward,
      pathDist: 0,
      x: startPt.x,
      y: startPt.y,
      dirX: 1,
      slowTimer: 0,
      sleepTimer: 0,
      hitFlash: 0,
      animPhase: rand(0, 6),
      dead: false,
    });
  }

  // ==================== Particles & Floaters ====================
  function burstParticles(x, y, color, count = 10, shapes = ["circle", "star"]) {
    for (let i = 0; i < count; i++) {
      const ang = rand(0, Math.PI * 2);
      const spd = rand(45, 165);
      G.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - rand(10, 45),
        r: rand(4, 9),
        color: Array.isArray(color) ? color[i % color.length] : color,
        shape: shapes[i % shapes.length],
        life: rand(0.35, 0.7),
        maxLife: 0.7,
      });
    }
  }

  function addFloat(x, y, text, color = "#fef08a", size = 18) {
    G.floatTexts.push({ x, y, text, color, size, life: 0.95, maxLife: 0.95 });
  }

  // ==================== Damage & Specials ====================
  function hurtMonster(m, dmg, color = "#ffffff") {
    if (m.dead) return;
    m.hp -= dmg;
    m.hitFlash = 0.14;
    if (m.hp <= 0) {
      m.dead = true;
      G.gold += m.reward;
      G.kills += 1;
      G.score += m.isBoss ? 500 : 50;
      SFX.coin();
      burstParticles(m.x, m.y, [m.body, "#fde047", "#ffffff"], m.isBoss ? 26 : 12);
      addFloat(m.x, m.y - m.radius - 6, `+${m.reward}🪙`, "#fde047", m.isBoss ? 22 : 16);
    } else {
      burstParticles(m.x, m.y, color, 3, ["circle"]);
    }
  }

  function castStarShower() {
    if (!G || G.ended || G.paused || G.cdStar > 0) return;
    if (!G.monsters.length) {
      showBanner("✨ 몬스터가 나왔을 때 쓰면 한 방에 팡팡 터져요!", 1800);
      return;
    }
    G.cdStar = 16;
    SFX.magic();
    const dmg = Math.round(75 + G.wave * 18);
    G.monsters.forEach((m) => {
      G.beams.push({ x1: m.x - 50, y1: Math.max(10, m.y - 260), x2: m.x, y2: m.y, color: "#38bdf8", width: 12, life: 0.45, maxLife: 0.45 });
      burstParticles(m.x, m.y, ["#38bdf8", "#fde047", "#fb7185"], 12);
      hurtMonster(m, dmg, "#38bdf8");
    });
    showBanner("🌟 4형제 합동 별똥별 소나기!! 팡팡!", 1800);
    if (G.tutStep === 3) setCoach(0, "kkoryong", "", "");
  }

  function castGlobalSleep() {
    if (!G || G.ended || G.paused || G.cdSleep > 0) return;
    if (!G.monsters.length) {
      showBanner("💤 몬스터가 나왔을 때 쓰면 다 같이 쿨쿨 자요!", 1800);
      return;
    }
    G.cdSleep = 18;
    SFX.bubble();
    G.monsters.forEach((m) => {
      m.sleepTimer = m.isBoss ? 2.8 : 4.6;
      m.slowTimer = 6.5;
      burstParticles(m.x, m.y, ["#c4b5fd", "#fbcfe8", "#bae6fd"], 10, ["circle"]);
      addFloat(m.x, m.y - m.radius - 10, "💤 쿨쿨!", "#e9d5ff", 16);
    });
    showBanner("💤 나룡이 전체 꿈나라 마법! 젤리들이 쿨쿨~", 1800);
    if (G.tutStep === 3) setCoach(0, "naryong", "", "");
  }

  // ==================== Tower Picker Popover ====================
  function openTowerPicker(pad) {
    G.selectedPadId = pad.id;
    const pop = $("towerPicker");
    const grid = $("tpGrid");
    const title = $("tpTitle");
    grid.innerHTML = "";

    if (!pad.tower) {
      title.textContent = "🌸 어느 꼬룡이 형제를 세울까요?";
      Object.values(BROTHER_TOWERS).forEach((def) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tp-btn";
        b.disabled = G.gold < def.cost;
        b.innerHTML = `
          <img src="${def.imgSrc}" alt="${def.name}" />
          <div class="tp-btn-info">
            <strong>${def.name} · ${def.title}</strong>
            <small>${def.desc}</small>
            <span class="tp-cost">🪙 ${def.cost} 코인</span>
          </div>
        `;
        b.addEventListener("click", () => {
          if (G.gold < def.cost) return;
          G.gold -= def.cost;
          pad.tower = { id: def.id, lv: 1, cdTimer: 0, recoil: 0, facing: 1 };
          SFX.place();
          burstParticles(pad.x, pad.y, [def.color, "#fde047", "#ffffff"], 16);
          addFloat(pad.x, pad.y - 45, `${def.name} 출동!`, "#ffffff", 18);
          closeTowerPicker();
          if (G.tutStep === 1) {
            setCoach(
              2,
              "gwiryeong",
              "🩷 귀룡이 가이드",
              "우와 멋지다!! 🎉 코인이 남으면 하나 더 세우거나, 오른쪽 아래 초록색 '▶ 웨이브 1 시작!' 버튼을 눌러봐!"
            );
          }
        });
        grid.appendChild(b);
      });
    } else {
      const t = pad.tower;
      const def = BROTHER_TOWERS[t.id];
      const stars = "⭐".repeat(t.lv);
      title.textContent = `${def.name} ${stars} (Lv.${t.lv})`;

      if (t.lv < 3) {
        const upCost = Math.round(def.cost * (t.lv === 1 ? 0.9 : 1.4));
        const upBtn = document.createElement("button");
        upBtn.type = "button";
        upBtn.className = "tp-btn";
        upBtn.disabled = G.gold < upCost;
        upBtn.innerHTML = `
          <img src="${def.imgSrc}" alt="${def.name}" />
          <div class="tp-btn-info">
            <strong>⬆️ ${t.lv === 2 ? "👑 왕관 진화! (Lv.3)" : "⭐ 레벨업! (Lv.2)"}</strong>
            <small>공격력 +60% · 사거리 UP!</small>
            <span class="tp-cost">🪙 ${upCost} 코인</span>
          </div>
        `;
        upBtn.addEventListener("click", () => {
          if (G.gold < upCost) return;
          G.gold -= upCost;
          t.lv += 1;
          SFX.magic();
          burstParticles(pad.x, pad.y, ["#fde047", def.color, "#ffffff"], 20);
          addFloat(pad.x, pad.y - 52, t.lv === 3 ? "👑 왕관 진화!!" : "⭐ 레벨업!", "#fde047", 20);
          closeTowerPicker();
          if (G.tutStep === 3) setCoach(0, "kkoryong", "", "");
        });
        grid.appendChild(upBtn);
      } else {
        const maxBtn = document.createElement("button");
        maxBtn.type = "button";
        maxBtn.className = "tp-btn";
        maxBtn.disabled = true;
        maxBtn.innerHTML = `
          <img src="${def.imgSrc}" alt="${def.name}" />
          <div class="tp-btn-info">
            <strong>👑 최강 왕관 단계!</strong>
            <small>최고 레벨로 마을을 지키는 중</small>
          </div>
        `;
        grid.appendChild(maxBtn);
      }

      const refund = Math.round(def.cost * 0.8 * t.lv);
      const sellBtn = document.createElement("button");
      sellBtn.type = "button";
      sellBtn.className = "tp-btn";
      sellBtn.innerHTML = `
        <div class="tp-btn-info" style="padding:4px 6px;">
          <strong>🔄 다른 형제로 바꾸기</strong>
          <small>이 자리를 비우고 코인을 돌려받아요</small>
          <span class="tp-cost">+${refund}🪙 환급</span>
        </div>
      `;
      sellBtn.addEventListener("click", () => {
        G.gold += refund;
        pad.tower = null;
        SFX.coin();
        addFloat(pad.x, pad.y - 34, `+${refund}🪙`, "#fde047", 17);
        closeTowerPicker();
      });
      grid.appendChild(sellBtn);
    }

    pop.classList.remove("hidden");
  }

  function closeTowerPicker() {
    if (G) G.selectedPadId = null;
    if ($("towerPicker")) $("towerPicker").classList.add("hidden");
  }

  // ==================== Simulation Loop ====================
  function stepGame(dt) {
    if (!G || G.paused || G.ended) return;
    const step = Math.min(dt, 0.05) * G.speedMult;
    G.time += step;
    G.cloudOffset = (G.cloudOffset + step * 14) % (WORLD_W + 260);

    if (G.cdStar > 0) G.cdStar = Math.max(0, G.cdStar - step);
    if (G.cdSleep > 0) G.cdSleep = Math.max(0, G.cdSleep - step);

    // 1. Spawn queue
    if (G.waveActive) {
      if (G.spawnQueue.length > 0) {
        G.spawnTimer -= step;
        if (G.spawnTimer <= 0) {
          const next = G.spawnQueue.shift();
          spawnMonster(next);
          G.spawnTimer = next === "boss" ? 1.6 : 0.92;
        }
      } else if (G.monsters.length === 0) {
        G.waveActive = false;
        const waveBonus = 25 + G.wave * 6;
        G.gold += waveBonus;
        G.score += 120;
        SFX.coin();
        if (!G.endless && G.wave >= G.maxWaves) {
          finishGame(true);
          return;
        }
        showBanner(`🎉 WAVE ${G.wave} 클리어! 보너스 +${waveBonus}🪙`, 2200);
      }
    }

    // 2. Move monsters along winding S-curve path
    for (let i = 0; i < G.monsters.length; i++) {
      const m = G.monsters[i];
      if (m.dead) continue;
      if (m.hitFlash > 0) m.hitFlash = Math.max(0, m.hitFlash - step);
      if (m.slowTimer > 0) m.slowTimer = Math.max(0, m.slowTimer - step);
      if (m.sleepTimer > 0) {
        m.sleepTimer = Math.max(0, m.sleepTimer - step);
        continue;
      }
      m.animPhase += step * 8;
      const spd = m.speed * (m.slowTimer > 0 ? 0.5 : 1);
      m.pathDist += spd * step;
      const pt = pointOnPath(m.pathDist);
      m.x = pt.x;
      m.y = pt.y;
      m.dirX = pt.dirX;

      if (m.pathDist >= TOTAL_PATH_LEN - 8) {
        m.dead = true;
        const dmgLives = m.isBoss ? 3 : 1;
        G.lives = Math.max(0, G.lives - dmgLives);
        SFX.hurt();
        addFloat(m.x, m.y - 36, `💔 -${dmgLives}`, "#fb7185", 22);
        if (G.lives <= 0) {
          finishGame(false);
          return;
        }
      }
    }

    // 3. Kkoryong Brother Towers attacking!
    G.pads.forEach((pad) => {
      const t = pad.tower;
      if (!t) return;
      if (t.recoil > 0) t.recoil = Math.max(0, t.recoil - step * 4);
      if (t.cdTimer > 0) t.cdTimer -= step;
      if (t.cdTimer > 0) return;

      const def = BROTHER_TOWERS[t.id];
      const range = def.range + (t.lv - 1) * 24;

      // Check if buffed by nearby Gwiryeong (귀룡이 응원 오라!)
      let haste = 1.0;
      G.pads.forEach((other) => {
        if (other.id !== pad.id && other.tower && other.tower.id === "gwiryeong") {
          if (dist(pad, other) <= BROTHER_TOWERS.gwiryeong.auraRange) haste = 1.32;
        }
      });

      // Pick monster furthest along the path inside range!
      let target = null;
      let maxProg = -1;
      G.monsters.forEach((m) => {
        if (!m.dead && dist(pad, m) <= range && m.pathDist > maxProg) {
          maxProg = m.pathDist;
          target = m;
        }
      });
      if (!target) return;

      t.facing = target.x >= pad.x ? 1 : -1;
      t.recoil = 1.0;
      t.cdTimer = (def.cd / (1 + (t.lv - 1) * 0.14)) / haste;
      const dmg = Math.round(def.dmg * (1 + (t.lv - 1) * 0.6));

      if (def.projKind === "beam") {
        // Instant prism flower laser from Gwiryeong!
        G.beams.push({ x1: pad.x, y1: pad.y - 18, x2: target.x, y2: target.y, color: "#f472b6", width: 8 + t.lv * 2, life: 0.24, maxLife: 0.24 });
        hurtMonster(target, dmg, "#f472b6");
        SFX.pop();
      } else {
        G.projectiles.push({
          kind: def.projKind,
          x: pad.x,
          y: pad.y - 20,
          target,
          dmg,
          splash: def.splash ? def.splash + (t.lv - 1) * 14 : 0,
          slowDur: def.slowDur || 0,
          sleepChance: def.sleepChance ? def.sleepChance + (t.lv - 1) * 0.08 : 0,
          speed: def.projKind === "donut" ? 360 : def.projKind === "bubble" ? 320 : 540,
          color: def.color,
          rot: 0,
        });
        if (def.projKind === "bubble") SFX.bubble();
        else SFX.shoot();
      }
    });

    // 4. Projectiles
    for (let i = G.projectiles.length - 1; i >= 0; i--) {
      const pr = G.projectiles[i];
      pr.rot += step * 9;
      if (!pr.target || pr.target.dead) {
        G.projectiles.splice(i, 1);
        continue;
      }
      const d = dist(pr, pr.target);
      if (d <= pr.speed * step + 14) {
        if (pr.splash) {
          SFX.donut();
          burstParticles(pr.target.x, pr.target.y, ["#fb7185", "#fde047", "#fdba74"], 14);
          G.monsters.forEach((m) => {
            if (!m.dead && dist(pr.target, m) <= pr.splash) hurtMonster(m, pr.dmg, "#fb923c");
          });
        } else {
          if (pr.slowDur) pr.target.slowTimer = Math.max(pr.target.slowTimer, pr.slowDur);
          if (pr.sleepChance && Math.random() < pr.sleepChance) {
            pr.target.sleepTimer = Math.max(pr.target.sleepTimer, pr.target.isBoss ? 1.2 : 2.5);
            addFloat(pr.target.x, pr.target.y - 28, "💤", "#c4b5fd", 16);
          }
          hurtMonster(pr.target, pr.dmg, pr.color);
        }
        G.projectiles.splice(i, 1);
      } else {
        const ang = Math.atan2(pr.target.y - pr.y, pr.target.x - pr.x);
        pr.x += Math.cos(ang) * pr.speed * step;
        pr.y += Math.sin(ang) * pr.speed * step;
      }
    }

    G.monsters = G.monsters.filter((m) => !m.dead);

    // 5. Particles, Beams, Floating texts
    for (let i = G.particles.length - 1; i >= 0; i--) {
      const pt = G.particles[i];
      pt.life -= step;
      pt.x += pt.vx * step;
      pt.y += pt.vy * step;
      pt.vy += 220 * step;
      if (pt.life <= 0) G.particles.splice(i, 1);
    }
    for (let i = G.beams.length - 1; i >= 0; i--) {
      G.beams[i].life -= step;
      if (G.beams[i].life <= 0) G.beams.splice(i, 1);
    }
    for (let i = G.floatTexts.length - 1; i >= 0; i--) {
      const f = G.floatTexts[i];
      f.life -= step;
      f.y -= 32 * step;
      if (f.life <= 0) G.floatTexts.splice(i, 1);
    }
  }

  function finishGame(victory) {
    G.ended = true;
    saveBest(G.wave, G.score, G.diffKey);
    const ratio = G.lives / Math.max(1, G.maxLives);
    const stars = !victory ? "💪" : ratio >= 0.8 ? "⭐⭐⭐" : ratio >= 0.45 ? "⭐⭐" : "⭐";
    if (victory) SFX.victory();
    $("resStars").textContent = stars;
    $("resTitle").textContent = victory ? "대성공! 꼬룡이 마을을 지켜냈어요!" : "아쉬워요! 한 번 더 도전해 볼까요?";
    $("resDesc").textContent = victory
      ? "꼬룡이·뚱룡이·귀룡이·나룡이가 신나게 박수쳐요! 🎉"
      : "나룡이(느리게)와 뚱룡이(도넛 폭탄)를 같이 세우면 훨씬 쉬워요!";
    $("resStats").innerHTML = `
      <div class="rs-box"><span>도달 웨이브</span><strong>WAVE ${G.wave}</strong></div>
      <div class="rs-box"><span>잡은 젤리</span><strong>${G.kills}마리</strong></div>
      <div class="rs-box"><span>총 점수</span><strong>${G.score.toLocaleString()}</strong></div>
    `;
    $("btnContinueEndless").classList.toggle("hidden", !(victory && !G.endless));
    $("resultModal").classList.remove("hidden");
  }

  // ==================== Sunny Storybook Canvas Renderer ====================
  function resizeCanvas() {
    if (!canvas) return;
    const rect = $("stageWrap").getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(320, Math.floor(rect.width * dpr));
    canvas.height = Math.max(240, Math.floor(rect.height * dpr));
  }

  function getTransform() {
    const sx = canvas.width / WORLD_W;
    const sy = canvas.height / WORLD_H;
    const scale = Math.min(sx, sy);
    return {
      scale,
      ox: (canvas.width - WORLD_W * scale) / 2,
      oy: (canvas.height - WORLD_H * scale) / 2,
    };
  }

  function screenToWorld(cx, cy) {
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / rect.width;
    const px = (cx - rect.left) * dpr;
    const py = (cy - rect.top) * dpr;
    const { scale, ox, oy } = getTransform();
    return { x: (px - ox) / scale, y: (py - oy) / scale };
  }

  function renderFrame() {
    if (!G || !ctx) return;
    const { scale, ox, oy } = getTransform();

    ctx.fillStyle = "#65c452";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.rect(0, 0, WORLD_W, WORLD_H);
    ctx.clip();

    // 1. Bright Sunlit Meadow Gradient
    const grassGrad = ctx.createLinearGradient(0, 0, 0, WORLD_H);
    grassGrad.addColorStop(0, "#86efac");
    grassGrad.addColorStop(0.3, "#65c452");
    grassGrad.addColorStop(1, "#4ade80");
    ctx.fillStyle = grassGrad;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // Soft sunlit rolling hills patches
    ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
    ctx.beginPath(); ctx.ellipse(240, 120, 220, 80, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(980, 560, 260, 90, 0, 0, Math.PI * 2); ctx.fill();

    // Sparkling Turquoise Brook running diagonally under bridge
    ctx.save();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 46;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(645, -20);
    ctx.quadraticCurveTo(695, 340, 620, WORLD_H + 20);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 8;
    ctx.setLineDash([24, 28]);
    ctx.lineDashOffset = -G.time * 28;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 2. Winding Fairytale Cream Pebble Road
    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    // Road shadow / border
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 76;
    tracePath(ctx);
    ctx.stroke();
    // Main creamy warm path
    ctx.strokeStyle = "#fef3c7";
    ctx.lineWidth = 64;
    tracePath(ctx);
    ctx.stroke();
    // Stepping stones dashed center
    ctx.strokeStyle = "rgba(245, 158, 11, 0.28)";
    ctx.lineWidth = 10;
    ctx.setLineDash([12, 26]);
    tracePath(ctx);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Cute Wooden Bridge over the brook on bottom straight
    ctx.save();
    ctx.fillStyle = "#b45309";
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(606, 488, 72, 84, 8);
    ctx.fill();
    ctx.stroke();
    for (let bx = 618; bx < 672; bx += 14) {
      ctx.beginPath(); ctx.moveTo(bx, 490); ctx.lineTo(bx, 570); ctx.stroke();
    }
    ctx.restore();

    // 3. Cute Trees & Daisies
    FLOWERS.forEach((f) => drawDaisy(f.x, f.y, f.c));
    TREES.forEach((tr) => drawCartoonTree(tr.x, tr.y, tr.s, Math.sin(G.time * 2 + tr.x) * 2));

    // Entry Portal (Top Left)
    drawMonsterCave(PATH_POINTS[0].x, PATH_POINTS[0].y);
    // Pastel Dragon Star Castle (Bottom Right)
    drawFairytaleCastle(PATH_POINTS[PATH_POINTS.length - 1].x, PATH_POINTS[PATH_POINTS.length - 1].y + 18);

    // 4. Range Preview for Selected Pad
    if (G.selectedPadId !== null) {
      const selPad = G.pads.find((p) => p.id === G.selectedPadId);
      if (selPad) {
        const r = selPad.tower
          ? BROTHER_TOWERS[selPad.tower.id].range + (selPad.tower.lv - 1) * 24
          : 215;
        ctx.save();
        ctx.beginPath();
        ctx.arc(selPad.x, selPad.y, r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 8]);
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // 5. 8 Flower Pads & Official Kkoryong Brother Towers!
    G.pads.forEach((pad) => {
      const isTutHighlight = G.tutStep === 1 && pad.id === 0 && !pad.tower;
      if (!pad.tower) {
        const pulse = 1 + Math.sin(G.time * 5 + pad.id) * 0.06;
        ctx.save();
        ctx.translate(pad.x, pad.y);
        ctx.scale(pulse, pulse);
        ctx.beginPath();
        ctx.arc(0, 0, 35, 0, Math.PI * 2);
        ctx.fillStyle = isTutHighlight ? "rgba(254, 240, 138, 0.88)" : "rgba(255, 255, 255, 0.72)";
        ctx.fill();
        ctx.lineWidth = isTutHighlight ? 5 : 3.5;
        ctx.strokeStyle = isTutHighlight ? "#f59e0b" : "#16a34a";
        ctx.stroke();
        ctx.font = "900 28px sans-serif";
        ctx.fillStyle = isTutHighlight ? "#d97706" : "#15803d";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("+", 0, 1);
        ctx.restore();

        // Tutorial bouncing pointer finger on Pad #0!
        if (isTutHighlight) {
          const fingerY = pad.y - 52 + Math.sin(G.time * 7) * 7;
          ctx.save();
          ctx.font = "900 32px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("👇", pad.x, fingerY);
          ctx.font = "900 15px sans-serif";
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#d97706";
          ctx.lineWidth = 4;
          ctx.strokeText("여기를 눌러요!", pad.x, fingerY - 26);
          ctx.fillText("여기를 눌러요!", pad.x, fingerY - 26);
          ctx.restore();
        }
      } else {
        const t = pad.tower;
        const def = BROTHER_TOWERS[t.id];
        const bob = Math.sin(G.time * 4.5 + pad.id) * 3 - t.recoil * 7;

        // Cute pastel pedestal + Gwiryeong aura ring
        if (t.id === "gwiryeong") {
          ctx.save();
          ctx.beginPath();
          ctx.arc(pad.x, pad.y, 46 + Math.sin(G.time * 4) * 3, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(244, 114, 182, 0.45)";
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(pad.x, pad.y + 24, 34, 13, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pad.x, pad.y + 8, 34, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = def.color;
        ctx.stroke();

        // Draw REAL Official Master Character Sprite!
        const img = sprites[t.id];
        ctx.save();
        ctx.translate(pad.x, pad.y - 6 + bob);
        if (t.facing < 0) ctx.scale(-1, 1);
        if (img && img.complete && img.naturalWidth > 0) {
          const sz = 78 + (t.lv - 1) * 6;
          ctx.drawImage(img, -sz / 2, -sz / 2, sz, sz);
        }
        ctx.restore();

        // Level stars / Lv.3 Golden Crown!
        ctx.font = "900 15px sans-serif";
        ctx.textAlign = "center";
        if (t.lv === 3) {
          ctx.fillText("👑", pad.x, pad.y - 46 + bob);
        }
        ctx.fillStyle = "#f59e0b";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        const stTxt = "★".repeat(t.lv);
        ctx.strokeText(stTxt, pad.x, pad.y + 48);
        ctx.fillText(stTxt, pad.x, pad.y + 48);
        ctx.restore();
      }
    });

    // 6. Hand-Drawn Cute Cartoon Jelly Monsters!
    G.monsters.forEach((m) => drawCuteMonster(m));

    // 7. Beams (Gwiryeong Flower Laser & Star Shower)
    G.beams.forEach((b) => {
      const a = clamp(b.life / b.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.strokeStyle = b.color;
      ctx.lineWidth = b.width * a + 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(2, b.width * a * 0.4);
      ctx.stroke();
      ctx.restore();
    });

    // 8. Illustrated Projectiles (Star Bolt, Spinning Strawberry Donut, Rainbow Bubble)
    G.projectiles.forEach((pr) => {
      ctx.save();
      ctx.translate(pr.x, pr.y);
      ctx.rotate(pr.rot);
      if (pr.kind === "donut") {
        // Spinning frosted strawberry donut bomb!
        ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill();
        ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fillStyle = "#fb7185"; ctx.fill();
        ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fillStyle = "#fef3c7"; ctx.fill();
      } else if (pr.kind === "bubble") {
        ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(196, 181, 253, 0.55)"; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = "#ffffff"; ctx.stroke();
        ctx.beginPath(); ctx.arc(-4, -4, 3, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
      } else {
        drawStarShape(ctx, 0, 0, 5, 11, 5, "#38bdf8", "#ffffff");
      }
      ctx.restore();
    });

    // 9. Juicy Star & Confetti Particles
    G.particles.forEach((pt) => {
      const a = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = a;
      if (pt.shape === "star") {
        drawStarShape(ctx, pt.x, pt.y, 5, pt.r * 1.2, pt.r * 0.5, pt.color, "#ffffff");
      } else {
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r * a, 0, Math.PI * 2);
        ctx.fillStyle = pt.color; ctx.fill();
      }
      ctx.restore();
    });

    // 10. Fluffy Clouds drifting gently across top
    drawCloud(((G.cloudOffset + 120) % (WORLD_W + 260)) - 130, 42, 0.9);
    drawCloud(((G.cloudOffset + 780) % (WORLD_W + 260)) - 130, 54, 1.05);

    // 11. Floating Coins & Pop Texts
    G.floatTexts.forEach((f) => {
      const a = clamp(f.life / f.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.font = `900 ${f.size}px sans-serif`;
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(15, 23, 42, 0.72)";
      ctx.lineWidth = 4;
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    });

    ctx.restore();
  }

  function tracePath(c) {
    c.beginPath();
    c.moveTo(PATH_POINTS[0].x, PATH_POINTS[0].y);
    for (let i = 1; i < PATH_POINTS.length; i++) c.lineTo(PATH_POINTS[i].x, PATH_POINTS[i].y);
  }

  function drawStarShape(c, cx, cy, spikes, outerR, innerR, fill, stroke) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    c.beginPath();
    c.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      c.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      c.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = stroke;
    c.stroke();
  }

  function drawDaisy(x, y, col) {
    ctx.save();
    ctx.fillStyle = col;
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill();
    ctx.restore();
  }

  function drawCartoonTree(x, y, s, sway) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,0.14)";
    ctx.beginPath(); ctx.ellipse(0, 26, 26, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#92400e";
    ctx.fillRect(-7, 2, 14, 24);
    ctx.fillStyle = "#16a34a";
    ctx.beginPath(); ctx.arc(sway, -10, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath(); ctx.arc(sway - 8, -16, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fb7185";
    ctx.beginPath(); ctx.arc(sway + 9, -8, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(sway - 10, -4, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCloud(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.arc(24, -6, 28, 0, Math.PI * 2);
    ctx.arc(52, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMonsterCave(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#581c87";
    ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = "#c084fc"; ctx.stroke();
    ctx.fillStyle = "#1e1b4b";
    ctx.beginPath(); ctx.arc(0, 4, 28, 0, Math.PI * 2); ctx.fill();
    ctx.font = "900 13px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText("젤리 출입구", 0, 56);
    ctx.restore();
  }

  function drawFairytaleCastle(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(15,23,42,0.18)";
    ctx.beginPath(); ctx.ellipse(0, 44, 62, 18, 0, 0, Math.PI * 2); ctx.fill();
    // Main cream walls
    ctx.fillStyle = "#fffbeb";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(-48, -18, 96, 60, 12); ctx.fill(); ctx.stroke();
    // Side turrets + pastel blue roofs
    [-42, 42].forEach((tx) => {
      ctx.fillStyle = "#fffbeb";
      ctx.fillRect(tx - 14, -44, 28, 52);
      ctx.strokeRect(tx - 14, -44, 28, 52);
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath(); ctx.moveTo(tx - 20, -42); ctx.lineTo(tx, -74); ctx.lineTo(tx + 20, -42); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    // Pink arch door
    ctx.fillStyle = "#fb7185";
    ctx.beginPath(); ctx.roundRect(-16, 8, 32, 34, [16, 16, 0, 0]); ctx.fill();
    ctx.font = "900 14px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 4;
    ctx.textAlign = "center";
    ctx.strokeText("🏰 꼬룡이 마을 성", 0, 66);
    ctx.fillText("🏰 꼬룡이 마을 성", 0, 66);
    ctx.restore();
  }

  function drawCuteMonster(m) {
    const bounce = m.sleepTimer > 0 ? 0 : Math.abs(Math.sin(m.animPhase)) * 7;
    const squash = m.sleepTimer > 0 ? 1.06 : 1 + Math.sin(m.animPhase * 2) * 0.06;
    const r = m.radius;

    ctx.save();
    // Shadow
    ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
    ctx.beginPath(); ctx.ellipse(m.x, m.y + r * 0.78, r * 0.9, r * 0.34, 0, 0, Math.PI * 2); ctx.fill();

    ctx.translate(m.x, m.y - bounce);
    ctx.scale(squash, 2 - squash);

    // Flapping bat wings
    if (m.style === "bat") {
      const flap = Math.sin(m.animPhase * 2.5) * 10;
      ctx.fillStyle = "#4338ca";
      ctx.beginPath(); ctx.ellipse(-r - 6, -4 + flap * 0.5, 13, 7, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(r + 6, -4 + flap * 0.5, 13, 7, 0.4, 0, Math.PI * 2); ctx.fill();
    }

    // Squishy Jelly Body
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = m.hitFlash > 0 ? "#ffffff" : m.slowTimer > 0 ? "#38bdf8" : m.body;
    ctx.fill();
    ctx.lineWidth = m.isBoss ? 4.5 : 3;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // Glossy jelly highlight
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.beginPath(); ctx.ellipse(-r * 0.32, -r * 0.35, r * 0.25, r * 0.14, -0.5, 0, Math.PI * 2); ctx.fill();

    // Cute Armored Helmet or Boss Crown or Runner Headband
    if (m.style === "armored") {
      ctx.fillStyle = "#475569";
      ctx.beginPath(); ctx.arc(0, -r * 0.2, r * 0.92, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.5; ctx.stroke();
    } else if (m.style === "runner") {
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(-r * 0.92, -r * 0.42, r * 1.84, 6);
    } else if (m.isBoss) {
      ctx.font = "30px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("👑", 0, -r - 2);
    }

    // Big Expressive Eyes + Blush Cheeks
    const eyeOff = r * 0.32;
    if (m.sleepTimer > 0) {
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-eyeOff - 5, -2); ctx.lineTo(-eyeOff + 5, -2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(eyeOff - 5, -2); ctx.lineTo(eyeOff + 5, -2); ctx.stroke();
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(-eyeOff, -3, r * 0.24, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(eyeOff, -3, r * 0.24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(-eyeOff + m.dirX * 1.5, -3, r * 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(eyeOff + m.dirX * 1.5, -3, r * 0.12, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = m.cheek;
    ctx.globalAlpha = 0.65;
    ctx.beginPath(); ctx.arc(-r * 0.52, r * 0.2, r * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.52, r * 0.2, r * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // Cute smile/wobble mouth
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, r * 0.16, r * 0.18, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    ctx.restore();

    // Sleep Zzz icon + Crisp HP bar
    if (m.sleepTimer > 0) {
      ctx.font = "900 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("💤", m.x + r * 0.8, m.y - r - 6);
    }
    const barW = m.isBoss ? 78 : 38;
    const ratio = clamp(m.hp / Math.max(1, m.maxHp), 0, 1);
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.beginPath(); ctx.roundRect(m.x - barW / 2, m.y - r - 18, barW, 7, 4); ctx.fill();
    ctx.fillStyle = m.isBoss ? "#f59e0b" : "#ef4444";
    ctx.beginPath(); ctx.roundRect(m.x - barW / 2 + 1, m.y - r - 17, Math.max(0, (barW - 2) * ratio), 5, 3); ctx.fill();
  }

  // ==================== HUD Sync & Loop ====================
  function syncHud() {
    if (!G) return;
    $("hudGold").textContent = Math.floor(G.gold);
    $("hudLives").textContent = G.lives;
    $("hudWave").textContent = G.endless ? `무한 ${G.wave}` : `${G.wave} / ${G.maxWaves}`;
    $("hudScore").textContent = G.score.toLocaleString();

    const bStar = $("btnMagicStar");
    bStar.disabled = G.cdStar > 0;
    $("txtCdStar").textContent = G.cdStar > 0 ? `충전 중 ${Math.ceil(G.cdStar)}초` : "준비 완료! [Q]";

    const bSleep = $("btnMagicSleep");
    bSleep.disabled = G.cdSleep > 0;
    $("txtCdSleep").textContent = G.cdSleep > 0 ? `충전 중 ${Math.ceil(G.cdSleep)}초` : "준비 완료! [W]";

    const bWave = $("btnNextWave");
    bWave.disabled = G.waveActive;
    bWave.classList.toggle("pulse-ready", !G.waveActive && G.pads.some((p) => p.tower));
    if (G.waveActive) {
      $("btnWaveLabel").textContent = `WAVE ${G.wave} 전투 중!`;
      $("btnWaveSub").textContent = `남은 젤리 ${G.monsters.length + G.spawnQueue.length}마리`;
    } else {
      $("btnWaveLabel").textContent = `웨이브 ${G.wave + 1} 시작!`;
      $("btnWaveSub").textContent = G.wave === 0 ? "형제를 세우고 눌러요!" : "준비되면 눌러주세요";
    }
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    stepGame(dt);
    renderFrame();
    syncHud();
    rafId = requestAnimationFrame(loop);
  }

  function startNewGame(diffKey) {
    if (rafId) cancelAnimationFrame(rafId);
    closeTowerPicker();
    $("titleScreen").classList.add("hidden");
    $("resultModal").classList.add("hidden");
    $("helpModal").classList.add("hidden");
    $("gameShell").classList.remove("hidden");

    G = createState(diffKey || selectedDiff);
    resizeCanvas();
    setCoach(
      1,
      "kkoryong",
      "🩵 꼬룡이 가이드 (1단계)",
      "안녕! 먼저 반짝이는 초록 꽃자리(+)를 눌러서 우리 4형제 중 한 명을 세워봐!"
    );
    syncHud();
    lastTs = 0;
    rafId = requestAnimationFrame(loop);
  }

  function handleCanvasTap(cx, cy) {
    if (!G || G.ended || G.paused) return;
    const pt = screenToWorld(cx, cy);
    for (let i = 0; i < G.pads.length; i++) {
      const pad = G.pads[i];
      if (dist(pt, pad) <= 44) {
        SFX.pop();
        openTowerPicker(pad);
        return;
      }
    }
    closeTowerPicker();
  }

  function init() {
    canvas = $("gameCanvas");
    ctx = canvas.getContext("2d");
    renderBestLine();

    document.querySelectorAll(".diff-btn").forEach((b) => {
      b.addEventListener("click", () => {
        selectedDiff = b.getAttribute("data-diff") || "kids";
        document.querySelectorAll(".diff-btn").forEach((x) => x.classList.toggle("active", x === b));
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
      $("resultModal").classList.add("hidden");
      showBanner("🔥 무한 디펜스 시작! 최고 점수에 도전해요!", 2200);
    });

    $("btnHelp").addEventListener("click", () => {
      if (G) G.paused = true;
      $("helpModal").classList.remove("hidden");
    });
    $("btnCloseHelp").addEventListener("click", () => {
      $("helpModal").classList.add("hidden");
      if (G) G.paused = false;
    });
    $("btnDismissCoach").addEventListener("click", () => {
      if (G) G.coachDismissed = true;
      $("coachBubble").classList.add("hidden");
    });
    $("btnClosePicker").addEventListener("click", closeTowerPicker);
    $("btnNextWave").addEventListener("click", launchNextWave);
    $("btnMagicStar").addEventListener("click", castStarShower);
    $("btnMagicSleep").addEventListener("click", castGlobalSleep);

    $("btnSpeed").addEventListener("click", () => {
      if (!G) return;
      G.speedMult = G.speedMult === 1 ? 2 : 1;
      $("btnSpeed").textContent = `⏩ ${G.speedMult}x`;
    });
    $("btnSound").addEventListener("click", () => {
      SFX.on = !SFX.on;
      $("btnSound").textContent = SFX.on ? "🔊" : "🔇";
    });
    $("btnPause").addEventListener("click", () => {
      if (!G) return;
      G.paused = !G.paused;
      $("btnPause").textContent = G.paused ? "▶" : "⏸";
    });
    $("btnHome").addEventListener("click", () => {
      if (rafId) cancelAnimationFrame(rafId);
      $("gameShell").classList.add("hidden");
      $("titleScreen").classList.remove("hidden");
    });

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      handleCanvasTap(e.clientX, e.clientY);
    });

    document.addEventListener("keydown", (e) => {
      if (!G || G.ended) return;
      const k = e.key.toLowerCase();
      if (k === "q") castStarShower();
      else if (k === "w") castGlobalSleep();
      else if (k === " ") { e.preventDefault(); $("btnPause").click(); }
    });

    window.addEventListener("resize", resizeCanvas);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
