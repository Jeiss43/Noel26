(() => {
  "use strict";

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     1. Données des 4 dossiers culinaires (100 % Bio)
     ========================================================= */
  const PRODUCTS = {
    praline: {
      index: "Dossier 01",
      title: "Pâte à tartiner Praliné Feuilleté (Noir & Lait)",
      badge: "Pour elles (toute tentative de prélèvement masculin sera signalée)",
      theme: "gold",
      story:
        "Des noisettes torréfiées sans leur consentement, passées au robot jusqu'à reddition complète. Mariées à du chocolat noir, du chocolat au lait et des crêpes dentelles pour un résultat croustillant qui rend n'importe quelle pâte industrielle franchement gênante.",
      composition: [
        "Noisettes entières torréfiées (bio)",
        "Chocolat noir 60 % (bio)",
        "Chocolat au lait (bio)",
        "Sucre glace maison (bio)",
        "Crêpes dentelles (bio)",
        "Extrait de vanille (bio)",
        "Fleur de sel",
      ],
      noteLabel: "Conservation",
      note:
        "6 à 8 semaines au placard (15–18 °C). Ne pas mettre au frigo, sauf si vous aimez sculpter votre petit-déjeuner au burin.",
    },

    rooibos: {
      index: "Dossier 02",
      title: "Rooibos façon « Tarte Tatin »",
      badge: "Pour elles (version douce, zéro théine)",
      theme: "amber",
      story:
        "On vendait l’idée d’une tarte Tatin ; à la tasse, c’est surtout une vanille ronde et sucrée qui mène la danse. Moins un hommage pâtissier qu’un refuge thermique.",
      composition: [
        "Rooibos rouge nature (bio)",
        "Pommes séchées croquantes (bio)",
        "Pépites de sucre d’érable (bio)",
        "Cannelle de Ceylan en éclats (bio)",
        "Vanille en poudre (bio)",
      ],
      noteLabel: "Infusion",
      note:
        "Minimum 7 minutes à 95 °C (1 grosse c. à café pour 25 cl). En dessous, il fait semblant ; remuer avant de servir.",
    },

    gomasio: {
      index: "Dossier 03",
      title: "Gomasio Sésame Noir & Noisettes Torréfiées",
      badge: "Pour eux (la fin du « j'ai juste mis du sel »)",
      theme: "gold",
      story:
        "Le condiment japonais détourné au profit de la noisette. Moins de sel, plus de caractère, et une couleur noire qui transforme immédiatement une assiette banale en plat qui a l'air maîtrisé.",
      composition: [
        "Graines de sésame noir (bio)",
        "Noisettes torréfiées concassées (bio)",
        "Sel fin naturel non raffiné",
      ],
      noteLabel: "Usages possibles",
      note:
        "Salades, avocats, riz/légumes vapeur ; finition sur poisson blanc, volaille rôtie ou œufs au plat ; velouté de potimarron ou pâtes juste avant service.",
    },

    vinaigres: {
      index: "Dossier 04 • 2 fiches",
      title: "Les Vinaigres de Cidre Infusés",
      badge: "Pour eux (deux salles, deux ambiances)",
      variants: [
        {
          id: "figue",
          label: "Figue & Romarin",
          theme: "figue",
          story:
            "La douceur charnue de la figue de Lérida tenue en respect par le romarin sec. Un vinaigre d'hiver qui a de la présence et qui ne s'excuse pas.",
          composition: [
            "Vinaigre de cidre artisanal 5–6 % (bio)",
            "Figues sèches de Lérida (bio)",
            "Romarin sec (bio)",
            "Touche de miel d'acacia (bio)",
          ],
          noteLabel: "Usages",
          note:
            "Déglaçage rapide volaille/légumes racines rôtis, salades d'hiver (endives, mâche, noix), quelques gouttes sur chèvre, roquefort ou bleu.",
        },
        {
          id: "hibiscus",
          label: "Hibiscus & Miel d'acacia",
          theme: "hibiscus",
          story:
            "Une robe rouge rubis et une acidité vive façon groseille, adoucie au miel d'acacia. La preuve technique qu'un vinaigre n'est pas condamné à être beige.",
          composition: [
            "Vinaigre de cidre artisanal 5–6 % (bio)",
            "Fleurs d'hibiscus séchées (bio)",
            "Miel d'acacia (bio)",
          ],
          noteLabel: "Usages",
          note:
            "Vinaigrette sur salade verte, fenouil ou agrumes ; fromage frais ou burrata ; filet sur carpaccio de poisson blanc.",
        },
      ],
    },
  };

  /* =========================================================
     2. Révélation douce des cartes au scroll
     ========================================================= */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 48px 0px" }
    );

    elements.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 48) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  /* =========================================================
     3. Gestionnaire de modales accessible avec focus trap
     ========================================================= */
  let activeModal = null;
  let lastTrigger = null;

  function getFocusableElements(container) {
    const selector = [
      'a[href]:not([tabindex="-1"])',
      'button:not([disabled]):not([tabindex="-1"])',
      'input:not([disabled]):not([tabindex="-1"])',
      'select:not([disabled]):not([tabindex="-1"])',
      'textarea:not([disabled]):not([tabindex="-1"])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(",");

    return Array.from(container.querySelectorAll(selector)).filter((el) => {
      if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
      const style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    });
  }

  function openModal(modal, triggerEl, onCloseCallback) {
    if (activeModal && activeModal !== modal) {
      closeActiveModal();
    }

    activeModal = modal;
    activeModal._onClose = onCloseCallback || null;
    lastTrigger = triggerEl || document.activeElement;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const dialog = modal.querySelector(".modal__dialog");
    const closeBtn = modal.querySelector(".modal__close");
    requestAnimationFrame(() => {
      if (closeBtn) {
        closeBtn.focus({ preventScroll: true });
      } else if (dialog) {
        dialog.focus({ preventScroll: true });
      }
    });
  }

  function closeActiveModal() {
    if (!activeModal) return;
    const modal = activeModal;
    const callback = modal._onClose;
    const triggerToRestore = lastTrigger;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modal._onClose = null;
    activeModal = null;
    lastTrigger = null;
    document.body.classList.remove("modal-open");

    if (typeof callback === "function") {
      callback();
    }

    if (triggerToRestore && typeof triggerToRestore.focus === "function") {
      requestAnimationFrame(() => {
        triggerToRestore.focus({ preventScroll: true });
      });
    }
  }

  document.addEventListener("keydown", (event) => {
    if (!activeModal) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeActiveModal();
      return;
    }

    if (event.key === "Tab") {
      const dialog = activeModal.querySelector(".modal__dialog");
      if (!dialog) return;
      const focusables = getFocusableElements(dialog);
      if (!focusables.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* =========================================================
     4. Modale Produits & onglets des Vinaigres
     ========================================================= */
  const productModal = document.getElementById("product-modal");
  const modalIndex = document.getElementById("modal-index");
  const modalTitle = document.getElementById("modal-title");
  const modalBadge = document.getElementById("modal-badge");
  const modalTabs = document.getElementById("modal-tabs");
  const modalBody = document.getElementById("modal-body");

  function createDossierPanel(data, panelId, labelledById) {
    const panel = document.createElement("div");
    panel.className = `dossier-panel dossier-panel--${data.theme || "gold"}`;
    if (panelId) {
      panel.id = panelId;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", labelledById);
      panel.tabIndex = 0;
    }

    const story = document.createElement("p");
    story.className = "dossier-story";
    story.textContent = data.story;
    panel.appendChild(story);

    const compSection = document.createElement("section");
    compSection.className = "dossier-section";
    const compTitle = document.createElement("h3");
    compTitle.className = "dossier-section__title";
    compTitle.textContent = "Composition (100 % Bio)";
    const list = document.createElement("ul");
    list.className = "ingredient-list";

    data.composition.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    compSection.appendChild(compTitle);
    compSection.appendChild(list);
    panel.appendChild(compSection);

    const noteSection = document.createElement("section");
    noteSection.className = "dossier-section";
    const noteTitle = document.createElement("h3");
    noteTitle.className = "dossier-section__title";
    noteTitle.textContent = data.noteLabel;
    const noteText = document.createElement("p");
    noteText.className = "dossier-note";
    noteText.textContent = data.note;

    noteSection.appendChild(noteTitle);
    noteSection.appendChild(noteText);
    panel.appendChild(noteSection);

    return panel;
  }

  function renderVariantTabs(variants, activeIndex) {
    modalTabs.hidden = false;
    modalTabs.innerHTML = "";
    modalBody.innerHTML = "";

    const tabButtons = [];

    variants.forEach((variant, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "modal-tab";
      btn.id = `tab-${variant.id}`;
      btn.dataset.variant = variant.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-controls", `panel-${variant.id}`);
      btn.setAttribute("aria-selected", idx === activeIndex ? "true" : "false");
      btn.tabIndex = idx === activeIndex ? 0 : -1;

      const dot = document.createElement("span");
      dot.className = "modal-tab__dot";
      dot.setAttribute("aria-hidden", "true");

      const text = document.createElement("span");
      text.textContent = variant.label;

      btn.appendChild(dot);
      btn.appendChild(text);

      btn.addEventListener("click", () => selectTab(idx));
      btn.addEventListener("keydown", (event) => {
        let nextIdx = null;
        if (event.key === "ArrowRight") nextIdx = (idx + 1) % variants.length;
        if (event.key === "ArrowLeft") nextIdx = (idx - 1 + variants.length) % variants.length;
        if (event.key === "Home") nextIdx = 0;
        if (event.key === "End") nextIdx = variants.length - 1;
        if (nextIdx !== null) {
          event.preventDefault();
          selectTab(nextIdx);
          tabButtons[nextIdx].focus();
        }
      });

      tabButtons.push(btn);
      modalTabs.appendChild(btn);
    });

    function selectTab(nextIdx) {
      tabButtons.forEach((button, idx) => {
        const selected = idx === nextIdx;
        button.setAttribute("aria-selected", selected ? "true" : "false");
        button.tabIndex = selected ? 0 : -1;
      });
      const chosen = variants[nextIdx];
      modalBody.innerHTML = "";
      modalBody.appendChild(createDossierPanel(chosen, `panel-${chosen.id}`, `tab-${chosen.id}`));
    }

    selectTab(activeIndex);
  }

  function openProductModal(productId, triggerEl) {
    const product = PRODUCTS[productId];
    if (!product) return;

    modalIndex.textContent = product.index;
    modalTitle.textContent = product.title;
    modalBadge.textContent = product.badge;

    if (Array.isArray(product.variants)) {
      renderVariantTabs(product.variants, 0);
    } else {
      modalTabs.hidden = true;
      modalTabs.innerHTML = "";
      modalBody.innerHTML = "";
      modalBody.appendChild(createDossierPanel(product));
    }

    const dialog = productModal.querySelector(".modal__dialog");
    if (dialog) dialog.scrollTop = 0;

    openModal(productModal, triggerEl);
  }

  document.querySelectorAll("[data-open-product]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProductModal(btn.dataset.openProduct, btn);
    });
  });

  productModal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeActiveModal);
  });

  /* =========================================================
     5. Easter Egg — Space Invader de Noël (Canvas 60 FPS)
     ========================================================= */
  const gameModal = document.getElementById("game-modal");
  const openGameBtn = document.getElementById("open-game-btn");
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const scoreEl = document.getElementById("game-score");
  const bestEl = document.getElementById("game-best");
  const waveEl = document.getElementById("game-wave");
  const livesEl = document.getElementById("game-lives");

  const overlay = document.getElementById("game-overlay");
  const overlayKicker = document.getElementById("game-overlay-kicker");
  const overlayTitle = document.getElementById("game-overlay-title");
  const overlayText = document.getElementById("game-overlay-text");
  const startBtn = document.getElementById("game-start-btn");

  const muteBtn = document.getElementById("game-mute-btn");
  const muteLabel = document.getElementById("game-mute-label");
  const restartBtn = document.getElementById("game-restart-btn");
  const touchLeft = document.getElementById("touch-left");
  const touchRight = document.getElementById("touch-right");
  const touchFire = document.getElementById("touch-fire");

  const W = 640;
  const H = 420;
  const BEST_KEY = "noel26_space_invader_best";

  /* Netteté HiDPI (retina) tout en gardant des coordonnées logiques 640×420 */
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;

  /* Synthétiseur rétro léger (Web Audio API, coupé par défaut) */
  const audio = {
    enabled: false,
    ctx: null,
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    tone(freq, endFreq, duration, type = "square", gainPeak = 0.06, delay = 0) {
      const ac = this.ensure();
      if (!ac) return;
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    shoot() {
      this.tone(720, 260, 0.1, "triangle", 0.055);
    },
    pop() {
      this.tone(240, 520, 0.09, "square", 0.045);
    },
    bonus() {
      this.tone(587, 587, 0.07, "square", 0.045, 0);
      this.tone(784, 784, 0.07, "square", 0.045, 0.07);
      this.tone(1047, 1047, 0.12, "square", 0.05, 0.14);
    },
    hurt() {
      this.tone(180, 58, 0.28, "sawtooth", 0.075);
    },
    waveClear() {
      [523, 659, 784, 1047].forEach((n, i) => {
        this.tone(n, n, 0.11, "triangle", 0.055, i * 0.09);
      });
    },
    gameOver() {
      [392, 349, 311, 261].forEach((n, i) => {
        this.tone(n, n * 0.92, 0.16, "sawtooth", 0.05, i * 0.12);
      });
    },
  };

  /* Matrices pixel-art nettes */
  const SPRITE_SANTA = [
    "....WWWW.....",
    "...RRRRWW....",
    "..RRRRRR.....",
    "..WWWWWWW....",
    "..WSKSKSW....",
    "..WWWWWWW....",
    ".RRRRRRRRR...",
    ".RKKKGKKKR...",
    ".RRRRRRRRR...",
    "..KK...KK....",
  ];

  const SPRITE_GRINCH_A = [
    "...RRRRR...",
    "..RRRRRWW..",
    ".GGGGGGGGG.",
    "GGDGGGGGDGG",
    "GGGGGGGGGGG",
    "GGDDDDDDDGG",
    ".G.GGGGG.G.",
    "G..G...G..G",
  ];

  const SPRITE_GRINCH_B = [
    "...RRRRR...",
    "..RRRRRWW..",
    ".GGGGGGGGG.",
    "GGDGGGGGDGG",
    "GGGGGGGGGGG",
    "G.DDDDDDD.G",
    "..GGGGGGG..",
    ".G..G.G..G.",
  ];

  const SPRITE_JAR_BONUS = [
    "..GGGGGG..",
    ".GGGGGGGG.",
    "..BBBBBB..",
    ".BWWWWWWB.",
    ".BWAAAAWB.",
    ".BWWWWWWB.",
    "..BBBBBB..",
  ];

  const PALETTE_SANTA = {
    R: "#cf344a",
    W: "#f4f1ea",
    S: "#f0c199",
    K: "#1b2029",
    G: "#d4af37",
  };

  const PALETTE_GRINCH_ROWS = [
    { G: "#86dc68", D: "#11240e", R: "#d4af37", W: "#fff2c2" }, // Chef Grinch (or)
    { G: "#63c14d", D: "#10210e", R: "#cc3348", W: "#f4f1ea" }, // Grinch classique
    { G: "#47a354", D: "#0d1f11", R: "#b82e42", W: "#ece8df" }, // Grinch furtif
  ];

  const PALETTE_JAR = {
    G: "#d4af37",
    B: "#7bb5a0",
    W: "#18332a",
    A: "#e8cd72",
  };

  function drawSprite(sprite, x, y, scale, palette) {
    const startX = Math.round(x);
    const startY = Math.round(y);
    for (let r = 0; r < sprite.length; r++) {
      const row = sprite[r];
      for (let c = 0; c < row.length; c++) {
        const key = row[c];
        if (key === "." || !palette[key]) continue;
        ctx.fillStyle = palette[key];
        ctx.fillRect(
          Math.round(startX + c * scale),
          Math.round(startY + r * scale),
          Math.ceil(scale),
          Math.ceil(scale)
        );
      }
    }
  }

  /* État du mini-jeu */
  const keys = { left: false, right: false, fire: false };
  let rafId = null;
  let lastTimestamp = 0;

  function loadBestScore() {
    try {
      const raw = localStorage.getItem(BEST_KEY);
      const parsed = parseInt(raw || "0", 10);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      return 0;
    }
  }

  function saveBestScore(value) {
    try {
      localStorage.setItem(BEST_KEY, String(value));
    } catch {
      /* stockage indisponible (navigation privée stricte) */
    }
  }

  const state = {
    mode: "idle", // "idle" | "playing" | "wave" | "gameover"
    score: 0,
    best: loadBestScore(),
    wave: 1,
    lives: 3,
    player: { x: W / 2 - 20, y: H - 46, w: 39, h: 30, speed: 295, cooldown: 0, invuln: 0 },
    enemies: [],
    enemyDir: 1,
    enemyStepTimer: 0,
    enemyFrame: 0,
    enemyShootTimer: 1.1,
    snowballs: [],
    enemyShots: [],
    particles: [],
    shields: [],
    bonus: null,
    bonusTimer: 11,
    waveTimer: 0,
    stars: [],
    snow: [],
    dragActive: false,
    dragStartX: 0,
    dragMoved: false,
  };

  function initBackdrop() {
    state.stars = Array.from({ length: 42 }, () => ({
      x: Math.random() * W,
      y: Math.random() * (H - 80),
      r: Math.random() < 0.75 ? 1 : 1.8,
      a: 0.25 + Math.random() * 0.55,
    }));

    state.snow = Array.from({ length: 28 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      s: 14 + Math.random() * 24,
      r: Math.random() < 0.65 ? 1.2 : 2,
      drift: (Math.random() - 0.5) * 14,
    }));
  }

  function buildShields() {
    const pattern = [
      "..GGGGGG..",
      ".GGGGGGGG.",
      ".BB.BB.BB.",
      "BBBBBBBBBB",
      "BBBBBBBBBB",
      "BBBB..BBBB",
      "BBB....BBB",
    ];
    const block = 5;
    const shieldW = pattern[0].length * block;
    const centers = [150, 320, 490];
    state.shields = [];

    centers.forEach((cx) => {
      const originX = cx - shieldW / 2;
      const originY = H - 98;
      for (let r = 0; r < pattern.length; r++) {
        for (let c = 0; c < pattern[r].length; c++) {
          const ch = pattern[r][c];
          if (ch === ".") continue;
          state.shields.push({
            x: originX + c * block,
            y: originY + r * block,
            w: block,
            h: block,
            hp: ch === "G" ? 2 : 1,
            color: ch === "G" ? "#d4af37" : "#4e9a7d",
          });
        }
      }
    });
  }

  function buildWave(waveNum) {
    state.enemies = [];
    state.enemyShots = [];
    state.snowballs = [];
    state.enemyDir = 1;
    state.enemyStepTimer = Math.max(0.28, 0.72 - (waveNum - 1) * 0.06);
    state.enemyShootTimer = Math.max(0.55, 1.35 - (waveNum - 1) * 0.1);
    state.bonus = null;
    state.bonusTimer = 9 + Math.random() * 6;

    const cols = 8;
    const rows = 4;
    const scale = 2.6;
    const ew = 11 * scale;
    const eh = 8 * scale;
    const gapX = 24;
    const gapY = 18;
    const totalW = cols * ew + (cols - 1) * gapX;
    const startX = (W - totalW) / 2;
    const startY = 58 + Math.min(28, (waveNum - 1) * 6);

    for (let r = 0; r < rows; r++) {
      const tier = r === 0 ? 0 : r === 1 ? 1 : 2;
      const points = r === 0 ? 30 : r === 1 ? 20 : 10;
      for (let c = 0; c < cols; c++) {
        state.enemies.push({
          x: startX + c * (ew + gapX),
          y: startY + r * (eh + gapY),
          w: ew,
          h: eh,
          scale,
          tier,
          points,
        });
      }
    }
  }

  function updateHud() {
    scoreEl.textContent = String(state.score);
    bestEl.textContent = String(state.best);
    waveEl.textContent = String(state.wave);
    livesEl.textContent = state.lives > 0 ? "♥".repeat(state.lives) : "—";
    livesEl.setAttribute("aria-label", `${state.lives} ${state.lives > 1 ? "vies" : "vie"}`);
  }

  function setOverlay(visible, kicker, title, text, buttonLabel) {
    if (!visible) {
      overlay.hidden = true;
      return;
    }
    overlayKicker.textContent = kicker;
    overlayTitle.textContent = title;
    overlayText.textContent = text;
    startBtn.textContent = buttonLabel;
    overlay.hidden = false;
  }

  function spawnBurst(x, y, color, count = 10) {
    if (prefersReducedMotion()) return;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 45 + Math.random() * 95;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        color,
        size: 2 + Math.random() * 2,
      });
    }
  }

  function fireSnowball() {
    if (state.mode !== "playing") return;
    if (state.player.cooldown > 0 || state.snowballs.length >= 2) return;
    state.snowballs.push({
      x: state.player.x + state.player.w / 2,
      y: state.player.y - 4,
      r: 4,
      speed: 440,
    });
    state.player.cooldown = 0.24;
    audio.shoot();
  }

  function startNewGame() {
    state.score = 0;
    state.wave = 1;
    state.lives = 3;
    state.particles = [];
    state.player.x = W / 2 - state.player.w / 2;
    state.player.cooldown = 0;
    state.player.invuln = 0;
    buildShields();
    buildWave(1);
    state.mode = "playing";
    setOverlay(false);
    updateHud();
    const dialog = gameModal.querySelector(".modal__dialog");
    if (dialog) dialog.focus({ preventScroll: true });
  }

  function triggerGameOver(reasonText) {
    state.mode = "gameover";
    if (state.score > state.best) {
      state.best = state.score;
      saveBestScore(state.best);
    }
    updateHud();
    audio.gameOver();
    setOverlay(
      true,
      "Alerte rouge",
      "Les bocaux ont été dérobés",
      `${reasonText} Score final : ${state.score} pts (Record : ${state.best}).`,
      "Rejouer"
    );
    requestAnimationFrame(() => startBtn.focus({ preventScroll: true }));
  }

  function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  function stepEnemies() {
    if (!state.enemies.length) return;
    let minX = Infinity;
    let maxX = -Infinity;
    for (const e of state.enemies) {
      if (e.x < minX) minX = e.x;
      if (e.x + e.w > maxX) maxX = e.x + e.w;
    }

    const stepX = 14 + Math.min(8, (state.wave - 1) * 1.5);
    let dropDown = false;
    if (state.enemyDir > 0 && maxX + stepX > W - 18) {
      dropDown = true;
    } else if (state.enemyDir < 0 && minX - stepX < 18) {
      dropDown = true;
    }

    if (dropDown) {
      state.enemyDir *= -1;
      for (const e of state.enemies) {
        e.y += 16;
      }
    } else {
      for (const e of state.enemies) {
        e.x += stepX * state.enemyDir;
      }
    }

    state.enemyFrame = 1 - state.enemyFrame;

    // Vérifie si les Grinchs atteignent la ligne des bocaux / Père Noël
    for (const e of state.enemies) {
      if (e.y + e.h >= state.player.y - 8) {
        triggerGameOver("Les Grinchs ont franchi le périmètre de sécurité !");
        return;
      }
    }
  }

  function updateGame(dt) {
    // Neige douce en fond
    if (!prefersReducedMotion()) {
      for (const f of state.snow) {
        f.y += f.s * dt;
        f.x += f.drift * dt;
        if (f.y > H) {
          f.y = -4;
          f.x = Math.random() * W;
        }
        if (f.x < 0) f.x = W;
        if (f.x > W) f.x = 0;
      }
    }

    // Particules
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }

    if (state.mode === "wave") {
      state.waveTimer -= dt;
      if (state.waveTimer <= 0) {
        state.wave += 1;
        buildWave(state.wave);
        state.mode = "playing";
        updateHud();
      }
      return;
    }

    if (state.mode !== "playing") return;

    // Déplacement joueur
    const p = state.player;
    if (p.cooldown > 0) p.cooldown -= dt;
    if (p.invuln > 0) p.invuln -= dt;

    let move = 0;
    if (keys.left) move -= 1;
    if (keys.right) move += 1;
    p.x += move * p.speed * dt;
    p.x = Math.max(14, Math.min(W - p.w - 14, p.x));

    if (keys.fire) {
      fireSnowball();
    }

    // Bocal d'or bonus
    if (!state.bonus) {
      state.bonusTimer -= dt;
      if (state.bonusTimer <= 0) {
        const fromLeft = Math.random() < 0.5;
        state.bonus = {
          x: fromLeft ? -34 : W + 4,
          y: 22,
          w: 30,
          h: 21,
          vx: fromLeft ? 105 : -105,
        };
        state.bonusTimer = 14 + Math.random() * 8;
      }
    } else {
      state.bonus.x += state.bonus.vx * dt;
      if (state.bonus.x < -50 || state.bonus.x > W + 50) {
        state.bonus = null;
      }
    }

    // Avancée rythmée des Grinchs (accélère au fil des éliminations)
    const remainingRatio = state.enemies.length / 32;
    const baseInterval = Math.max(0.11, 0.66 - (state.wave - 1) * 0.055);
    const dynamicInterval = Math.max(0.085, baseInterval * (0.28 + 0.72 * remainingRatio));
    state.enemyStepTimer -= dt;
    if (state.enemyStepTimer <= 0) {
      state.enemyStepTimer = dynamicInterval;
      stepEnemies();
      if (state.mode !== "playing") return;
    }

    // Tir des Grinchs
    state.enemyShootTimer -= dt;
    if (state.enemyShootTimer <= 0 && state.enemies.length) {
      const shooter = state.enemies[Math.floor(Math.random() * state.enemies.length)];
      state.enemyShots.push({
        x: shooter.x + shooter.w / 2 - 2,
        y: shooter.y + shooter.h,
        w: 4,
        h: 11,
        speed: 175 + Math.min(110, (state.wave - 1) * 20),
      });
      state.enemyShootTimer = Math.max(0.42, 1.25 - (state.wave - 1) * 0.1 + Math.random() * 0.5);
    }

    // Boules de neige joueur
    for (let i = state.snowballs.length - 1; i >= 0; i--) {
      const s = state.snowballs[i];
      s.y -= s.speed * dt;
      if (s.y < -10) {
        state.snowballs.splice(i, 1);
        continue;
      }

      let hit = false;

      // Touche bouclier (bocal)
      for (let j = state.shields.length - 1; j >= 0; j--) {
        const b = state.shields[j];
        if (rectsOverlap(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2, b.x, b.y, b.w, b.h)) {
          b.hp -= 1;
          if (b.hp <= 0) state.shields.splice(j, 1);
          spawnBurst(s.x, s.y, "#dcebf5", 4);
          hit = true;
          break;
        }
      }
      if (hit) {
        state.snowballs.splice(i, 1);
        continue;
      }

      // Touche Bocal d'or bonus
      if (state.bonus && rectsOverlap(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2, state.bonus.x, state.bonus.y, state.bonus.w, state.bonus.h)) {
        state.score += 150;
        if (state.score > state.best) {
          state.best = state.score;
          saveBestScore(state.best);
        }
        spawnBurst(state.bonus.x + state.bonus.w / 2, state.bonus.y + 10, "#e8cd72", 14);
        state.bonus = null;
        state.snowballs.splice(i, 1);
        audio.bonus();
        updateHud();
        continue;
      }

      // Touche un Grinch
      for (let k = state.enemies.length - 1; k >= 0; k--) {
        const e = state.enemies[k];
        if (rectsOverlap(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2, e.x, e.y, e.w, e.h)) {
          state.score += e.points;
          if (state.score > state.best) {
            state.best = state.score;
            saveBestScore(state.best);
          }
          spawnBurst(e.x + e.w / 2, e.y + e.h / 2, PALETTE_GRINCH_ROWS[e.tier].G, 10);
          state.enemies.splice(k, 1);
          hit = true;
          audio.pop();
          updateHud();
          break;
        }
      }
      if (hit) {
        state.snowballs.splice(i, 1);
      }
    }

    // Projectiles ennemis
    for (let i = state.enemyShots.length - 1; i >= 0; i--) {
      const shot = state.enemyShots[i];
      shot.y += shot.speed * dt;
      if (shot.y > H + 12) {
        state.enemyShots.splice(i, 1);
        continue;
      }

      let removed = false;
      for (let j = state.shields.length - 1; j >= 0; j--) {
        const b = state.shields[j];
        if (rectsOverlap(shot.x, shot.y, shot.w, shot.h, b.x, b.y, b.w, b.h)) {
          b.hp -= 1;
          if (b.hp <= 0) state.shields.splice(j, 1);
          spawnBurst(shot.x, shot.y, "#68c152", 4);
          removed = true;
          break;
        }
      }
      if (removed) {
        state.enemyShots.splice(i, 1);
        continue;
      }

      if (p.invuln <= 0 && rectsOverlap(shot.x, shot.y, shot.w, shot.h, p.x + 4, p.y + 4, p.w - 8, p.h - 6)) {
        state.enemyShots.splice(i, 1);
        state.lives -= 1;
        p.invuln = 1.6;
        spawnBurst(p.x + p.w / 2, p.y + p.h / 2, "#e06a7e", 14);
        audio.hurt();
        updateHud();

        if (state.lives <= 0) {
          triggerGameOver("Le Père Noël a pris trop de glaçons.");
          return;
        }
      }
    }

    // Vague nettoyée !
    if (state.enemies.length === 0) {
      state.mode = "wave";
      state.waveTimer = 1.65;
      state.score += 100;
      if (state.score > state.best) {
        state.best = state.score;
        saveBestScore(state.best);
      }
      updateHud();
      audio.waveClear();
    }
  }

  function renderGame() {
    // Fond nuit hivernale profonde
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#080b12");
    grad.addColorStop(1, "#0f1920");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Étoiles
    for (const st of state.stars) {
      ctx.fillStyle = `rgba(232, 205, 114, ${st.a})`;
      ctx.fillRect(st.x, st.y, st.r, st.r);
    }

    // Neige légère
    ctx.fillStyle = "rgba(242, 239, 233, 0.35)";
    for (const f of state.snow) {
      ctx.fillRect(f.x, f.y, f.r, f.r);
    }

    // Ligne sol enneigé & doré
    ctx.fillStyle = "rgba(212, 175, 55, 0.32)";
    ctx.fillRect(0, H - 14, W, 1);
    ctx.fillStyle = "rgba(242, 239, 233, 0.08)";
    ctx.fillRect(0, H - 13, W, 13);

    // Boucliers bocaux
    for (const b of state.shields) {
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x, b.y, b.w, b.h);
      if (b.hp === 2) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
        ctx.fillRect(b.x, b.y, b.w, 1);
      }
    }

    // Bonus bocal d'or
    if (state.bonus) {
      drawSprite(SPRITE_JAR_BONUS, state.bonus.x, state.bonus.y, 3, PALETTE_JAR);
    }

    // Grinchs
    const grinchSprite = state.enemyFrame === 0 ? SPRITE_GRINCH_A : SPRITE_GRINCH_B;
    for (const e of state.enemies) {
      drawSprite(grinchSprite, e.x, e.y, e.scale, PALETTE_GRINCH_ROWS[e.tier]);
    }

    // Père Noël (clignote doucement en invulnérabilité sans flash agressif)
    const hideSanta = state.player.invuln > 0 && Math.floor(state.player.invuln * 10) % 2 === 0;
    if (!hideSanta) {
      drawSprite(SPRITE_SANTA, state.player.x, state.player.y, 3, PALETTE_SANTA);
    }

    // Boules de neige
    ctx.fillStyle = "#f4f7fb";
    for (const s of state.snowballs) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#cde5f7";
      ctx.fillRect(s.x - 1, s.y + 3, 2, 5);
      ctx.fillStyle = "#f4f7fb";
    }

    // Tirs Grinchs
    for (const shot of state.enemyShots) {
      ctx.fillStyle = "#7fe067";
      ctx.fillRect(shot.x, shot.y, shot.w, shot.h);
      ctx.fillStyle = "#e8ffd6";
      ctx.fillRect(shot.x + 1, shot.y, 2, 3);
    }

    // Particules
    for (const pt of state.particles) {
      const alpha = Math.max(0, pt.life / pt.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    // Bandeau de transition inter-vague
    if (state.mode === "wave") {
      ctx.fillStyle = "rgba(7, 10, 16, 0.68)";
      ctx.fillRect(0, H / 2 - 36, W, 72);
      ctx.fillStyle = "#e8cd72";
      ctx.font = '600 26px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = "center";
      ctx.fillText(`Vague ${state.wave} sécurisée !`, W / 2, H / 2 - 2);
      ctx.fillStyle = "#b9e2cf";
      ctx.font = '500 13px "JetBrains Mono", monospace';
      ctx.fillText(`Préparation de la vague ${state.wave + 1}...`, W / 2, H / 2 + 22);
      ctx.textAlign = "left";
    }
  }

  function gameLoop(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
    lastTimestamp = timestamp;

    updateGame(dt);
    renderGame();

    if (gameModal.classList.contains("is-open")) {
      rafId = requestAnimationFrame(gameLoop);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (rafId !== null) return;
    lastTimestamp = 0;
    rafId = requestAnimationFrame(gameLoop);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    keys.left = false;
    keys.right = false;
    keys.fire = false;
    touchLeft.classList.remove("is-active");
    touchRight.classList.remove("is-active");
    touchFire.classList.remove("is-active");
  }

  function openGameModal() {
    initBackdrop();
    buildShields();
    buildWave(1);
    state.mode = "idle";
    state.score = 0;
    state.wave = 1;
    state.lives = 3;
    state.best = loadBestScore();
    updateHud();
    setOverlay(
      true,
      "Livraison en péril",
      "Défendez les bocaux Bio",
      "Flèches / A–D (ou Q–D) pour bouger • Espace / tap pour lancer une boule de neige.",
      "Lancer la défense"
    );
    openModal(gameModal, openGameBtn, stopLoop);
    startLoop();
  }

  openGameBtn.addEventListener("click", openGameModal);
  gameModal.querySelectorAll("[data-close-game]").forEach((el) => {
    el.addEventListener("click", closeActiveModal);
  });

  startBtn.addEventListener("click", () => {
    startNewGame();
  });

  restartBtn.addEventListener("click", () => {
    startNewGame();
  });

  muteBtn.addEventListener("click", () => {
    audio.enabled = !audio.enabled;
    muteBtn.setAttribute("aria-pressed", audio.enabled ? "true" : "false");
    muteLabel.textContent = audio.enabled ? "Son : Activé" : "Son : Coupé";
    if (audio.enabled) {
      audio.tone(523, 659, 0.09, "triangle", 0.05);
    }
  });

  /* Contrôles clavier */
  document.addEventListener("keydown", (event) => {
    if (!gameModal.classList.contains("is-open")) return;
    const isActionButton =
      event.target &&
      typeof event.target.closest === "function" &&
      Boolean(event.target.closest("button"));

    if (event.code === "ArrowLeft" || event.code === "KeyA" || event.code === "KeyQ") {
      if (event.code === "ArrowLeft") event.preventDefault();
      keys.left = true;
    }
    if (event.code === "ArrowRight" || event.code === "KeyD") {
      if (event.code === "ArrowRight") event.preventDefault();
      keys.right = true;
    }
    if (event.code === "Space" && !isActionButton) {
      event.preventDefault();
      if (state.mode === "playing") {
        keys.fire = true;
        fireSnowball();
      }
    }
  });

  document.addEventListener("keyup", (event) => {
    if (event.code === "ArrowLeft" || event.code === "KeyA" || event.code === "KeyQ") {
      keys.left = false;
    }
    if (event.code === "ArrowRight" || event.code === "KeyD") {
      keys.right = false;
    }
    if (event.code === "Space") {
      keys.fire = false;
    }
  });

  /* Contrôles tactiles */
  function bindHoldButton(btn, keyName, onPress) {
    const activate = (e) => {
      e.preventDefault();
      keys[keyName] = true;
      btn.classList.add("is-active");
      if (onPress) onPress();
    };
    const deactivate = () => {
      keys[keyName] = false;
      btn.classList.remove("is-active");
    };
    btn.addEventListener("pointerdown", activate);
    btn.addEventListener("pointerup", deactivate);
    btn.addEventListener("pointercancel", deactivate);
    btn.addEventListener("pointerleave", deactivate);
  }

  bindHoldButton(touchLeft, "left");
  bindHoldButton(touchRight, "right");
  bindHoldButton(touchFire, "fire", () => fireSnowball());

  /* Contrôle direct sur le canvas (glisser = déplacer, tap = tirer) */
  function clientXToLogical(clientX) {
    const rect = canvas.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * W;
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (state.mode !== "playing") return;
    state.dragActive = true;
    state.dragStartX = e.clientX;
    state.dragMoved = false;
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!state.dragActive || state.mode !== "playing") return;
    if (Math.abs(e.clientX - state.dragStartX) > 6) {
      state.dragMoved = true;
    }
    if (state.dragMoved) {
      const target = clientXToLogical(e.clientX) - state.player.w / 2;
      state.player.x = Math.max(14, Math.min(W - state.player.w - 14, target));
    }
  });

  canvas.addEventListener("pointerup", () => {
    if (state.dragActive && !state.dragMoved && state.mode === "playing") {
      fireSnowball();
    }
    state.dragActive = false;
    state.dragMoved = false;
  });

  canvas.addEventListener("pointercancel", () => {
    state.dragActive = false;
    state.dragMoved = false;
  });

  /* Pause propre quand l'onglet passe en arrière-plan */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else if (gameModal.classList.contains("is-open")) {
      startLoop();
    }
  });

  /* Initialisation */
  initScrollReveal();
})();
