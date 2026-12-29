(() => {
  const HEALTH_URL = 'https://otteria-server.amazzichi.workers.dev/health';
  const LATEST_RELEASE_API = 'https://api.github.com/repos/Lontrae/otteria/releases/latest';
  const PERMANENT_DOWNLOAD = 'https://github.com/Lontrae/otteria/releases/latest/download/Otteria.exe';

  const ELEM_LABELS = {
    eau: 'Eau',
    vapeur: 'Vapeur',
    foudre: 'Foudre',
    roche: 'Roche',
  };

  const CLASSES_DATA = [
    {
      id: 'ronin',
      name: 'Rônin des Rives',
      subtitle: 'Guerrière · Roche & Vapeur',
      role: 'Mêlée / Poussée / Tank',
      elements: ['roche', 'vapeur'],
      color: '#d97706',
      aura: 'rgba(217, 119, 6, 0.36)',
      sprite: './assets/sprites/hero_ronin.png',
      portrait: './assets/portraits/hero_ronin_portrait.png',
      sigName: 'Pression (0→5)',
      sigDesc: 'Tes coups Roche et collisions accumulent de la Pression pour libérer des Finishers dévastateurs.',
      spells: ['Sabre-Galet', 'Frappe Tectonique', 'Rempart de Cuivre', 'Fureur du Réacteur'],
      stats: { Dégâts: 84, Contrôle: 76, Survie: 96, Mobilité: 70 },
    },
    {
      id: 'harponneur',
      name: 'Harponneur de Brume',
      subtitle: 'Archer · Eau & Foudre',
      role: 'Distance / Contrôle / Crit',
      elements: ['eau', 'foudre'],
      color: '#22d3ee',
      aura: 'rgba(34, 211, 238, 0.34)',
      sprite: './assets/sprites/hero_harponneur.png',
      portrait: './assets/portraits/hero_harponneur_portrait.png',
      sigName: 'Marques & Ricochets',
      sigDesc: 'Pose la marque Ciblé pour amplifier tes tirs de précision et enchaîne les éclairs ricochets.',
      spells: ['Harpon de Brume', 'Déluge de Harpons', 'Chaîne d’Éclairs', 'Flèche d’Orage'],
      stats: { Dégâts: 94, Contrôle: 82, Survie: 62, Mobilité: 86 },
    },
    {
      id: 'hydromancien',
      name: 'Hydromancien',
      subtitle: 'Mage · Eau & Foudre',
      role: 'Glyphes / Zones / Soutien',
      elements: ['eau', 'foudre'],
      color: '#38bdf8',
      aura: 'rgba(56, 189, 248, 0.35)',
      sprite: './assets/sprites/hero_hydromancien.png',
      portrait: './assets/portraits/hero_hydromancien_portrait.png',
      sigName: 'Électrocution & Implosion',
      sigDesc: 'Trempe les ennemis avant de les électrocuter (+30%) et fais exploser tous tes glyphes à la commande.',
      spells: ['Glyphe de Flux', 'Éclair d’Aether', 'Implosion des Flux', 'Égide Prismatique'],
      stats: { Dégâts: 86, Contrôle: 95, Survie: 76, Mobilité: 68 },
    },
    {
      id: 'ombre',
      name: 'Ombre d’Écume',
      subtitle: 'Assassin · Vapeur & Roche',
      role: 'Invisibilité / Pièges / Embuscade',
      elements: ['vapeur', 'roche'],
      color: '#f59e0b',
      aura: 'rgba(245, 158, 11, 0.32)',
      sprite: './assets/sprites/hero_ombre.png',
      portrait: './assets/portraits/hero_ombre_portrait.png',
      sigName: 'Marque d’Écume & Embuscade',
      sigDesc: 'Pose tes pièges en restant invisible, bondis au contact avec Pas de l’Ombre et réduis tes cooldowns par combo.',
      spells: ['Pas de l’Ombre', 'Piège Vapeur', 'Instinct du Tueur', 'Marque d’Écume'],
      stats: { Dégâts: 96, Contrôle: 74, Survie: 64, Mobilité: 98 },
    },
    {
      id: 'mecaloutre',
      name: 'Mécaloutre',
      subtitle: 'Ingénieure · Foudre & Vapeur',
      role: 'Invocations / Mines / Contrôle',
      elements: ['foudre', 'vapeur'],
      color: '#a855f7',
      aura: 'rgba(168, 85, 247, 0.36)',
      sprite: './assets/sprites/hero_mecaloutre.png',
      portrait: './assets/portraits/hero_mecaloutre_portrait.png',
      summon: true,
      sigName: 'Overclock & Tir Synchronisé',
      sigDesc: 'Déploie Tourelle-Palourde, Mini-Loutron et Balise Magnétique puis booste-les et déclenche leurs tirs ensemble.',
      spells: ['Tourelle-Palourde', 'Coquillage Explosif', 'Surcharge Finale', 'Turbo Turbine'],
      stats: { Dégâts: 88, Contrôle: 90, Survie: 78, Mobilité: 72 },
    },
  ];

  const WORLD_DATA = [
    {
      id: 'port_galet',
      badge: 'Acte 1 · Hub Principal',
      title: 'Port-Galet',
      desc: 'Cité portuaire en laiton et pierre bleue, berceau des Guildes d’Aether, du grand Téléporteur et de la Forge de Mémé Palourde.',
      img: './assets/backdrops/portgalet_harbor.jpg',
    },
    {
      id: 'foret_brumes',
      badge: 'Acte 1 · Donjon de la Matriarche Lynx',
      title: 'Forêt des Brumes',
      desc: 'Rivière émeraude baignée de brume dorée, jalonnée de saules centenaires, passerelles en bois et lanternes d’Aether.',
      img: './assets/backdrops/foret_brumes.jpg',
    },
    {
      id: 'donjon_barrage',
      badge: 'Donjon · Acte 1',
      title: 'Grand Barrage Magitech',
      desc: 'Gorge hydroélectrique monumentale où d’immenses roues de bronze alimentent les conduits turquoise d’Otteria.',
      img: './assets/backdrops/donjon_barrage.jpg',
    },
    {
      id: 'marais_vapeur',
      badge: 'Acte 2 · Donjons Anaconda & Bayou',
      title: 'Marais de Vapeur',
      desc: 'Bayou crépusculaire jalonné de cyprès géants, de tuyaux en cuivre vert-de-gris et de passerelles éclairées à l’ambre.',
      img: './assets/backdrops/marais_vapeur.jpg',
    },
    {
      id: 'fjords_glaces',
      badge: 'Acte 3 · Donjons Geyser & Ours',
      title: 'Fjords Glacés',
      desc: 'Falaises de basalte enneigées sous les aurores boréales, éclairées par des braseros nordiques au bord d’un canal gelé.',
      img: './assets/backdrops/fjords_glaces.jpg',
    },
    {
      id: 'ocean_recifs',
      badge: 'Acte 4 · Donjons Atoll & Requin',
      title: 'Océan des Récifs',
      desc: 'Archipel corallien baigné de turquoise, gardé par des phares en laiton, des épaves anciennes et Méga-Dent.',
      img: './assets/backdrops/ocean_recifs.jpg',
    },
    {
      id: 'abysses_aether',
      badge: 'Acte 5 · Donjons Kraken & Orque',
      title: 'Abysses d’Aether',
      desc: 'Caverne engloutie aux aqueducs antiques, cristaux d’améthyste, engrenages géants et citadelle lumineuse d’Orkana.',
      img: './assets/backdrops/abysses_aether.jpg',
    },
  ];

  // Mobile Menu
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    const closeNav = () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    };
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && navLinks.classList.contains('open')) closeNav();
    });
    document.addEventListener('click', (ev) => {
      if (navLinks.classList.contains('open') && navbar && !navbar.contains(ev.target)) closeNav();
    });
  }

  // Interactive Classes Switcher
  const tabsEl = document.getElementById('class-tabs');
  const spriteEl = document.getElementById('class-sprite');
  const summonEl = document.getElementById('class-summon-badge');
  const auraEl = document.getElementById('class-aura');
  const nameEl = document.getElementById('class-name');
  const subEl = document.getElementById('class-subtitle');
  const roleEl = document.getElementById('class-role');
  const elemsEl = document.getElementById('class-elements');
  const sigNameEl = document.getElementById('class-sig-name');
  const sigDescEl = document.getElementById('class-sig-desc');
  const spellsEl = document.getElementById('class-spells');
  const statsEl = document.getElementById('class-stats');

  let activeClassIdx = 0;
  let classSwapTimer = null;

  function renderClass(idx, animate = true) {
    const cls = CLASSES_DATA[idx];
    if (!cls) return;
    if (animate && idx === activeClassIdx) return;
    activeClassIdx = idx;
    if (classSwapTimer !== null) {
      clearTimeout(classSwapTimer);
      classSwapTimer = null;
    }
    tabsEl.querySelectorAll('.class-tab').forEach((btn, i) => {
      btn.setAttribute('aria-selected', String(i === idx));
    });
    const apply = () => {
      classSwapTimer = null;
      spriteEl.src = cls.sprite;
      spriteEl.alt = cls.name;
      summonEl.classList.toggle('hidden', !cls.summon);
      auraEl.style.background = `radial-gradient(circle, ${cls.aura}, transparent 70%)`;
      nameEl.textContent = cls.name;
      subEl.textContent = cls.subtitle;
      roleEl.textContent = cls.role;
      elemsEl.innerHTML = cls.elements
        .map((el) => `<span class="elem-pill elem-${el}">${ELEM_LABELS[el]}</span>`)
        .join('');
      sigNameEl.textContent = cls.sigName;
      sigDescEl.textContent = cls.sigDesc;
      spellsEl.innerHTML = cls.spells
        .map((sp) => `<span class="spell-chip">${sp}</span>`)
        .join('');
      statsEl.innerHTML = Object.entries(cls.stats)
        .map(
          ([k, v]) => `
          <div class="stat-bar-item">
            <label><span>${k}</span><span>${v}</span></label>
            <div class="stat-track"><div class="stat-fill" style="width:${v}%"></div></div>
          </div>`,
        )
        .join('');
      spriteEl.classList.remove('swapping');
    };
    if (animate) {
      spriteEl.classList.add('swapping');
      classSwapTimer = setTimeout(apply, 150);
    } else {
      apply();
    }
  }

  if (tabsEl) {
    CLASSES_DATA.forEach((cls, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'class-tab';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.style.setProperty('--tab-color', cls.color);
      btn.innerHTML = `<img src="${cls.portrait}" alt="" /><span>${cls.name.split(' ')[0]}</span>`;
      btn.addEventListener('click', () => renderClass(idx, true));
      tabsEl.appendChild(btn);
    });
    renderClass(0, false);
  }

  // Interactive World Panorama Switcher
  const worldThumbs = document.getElementById('world-thumbs');
  const worldImg = document.getElementById('world-img');
  const worldBadge = document.getElementById('world-badge');
  const worldTitle = document.getElementById('world-title');
  const worldDesc = document.getElementById('world-desc');

  if (worldThumbs && worldImg) {
    let activeWorldIdx = 0;
    let worldSwapTimer = null;

    const selectWorld = (idx) => {
      const w = WORLD_DATA[idx];
      if (!w || idx === activeWorldIdx) return;
      activeWorldIdx = idx;
      if (worldSwapTimer !== null) {
        clearTimeout(worldSwapTimer);
        worldSwapTimer = null;
      }
      worldThumbs.querySelectorAll('.world-thumb').forEach((b, i) => {
        b.setAttribute('aria-selected', String(i === idx));
      });
      worldImg.classList.add('swapping');
      worldSwapTimer = setTimeout(() => {
        worldSwapTimer = null;
        worldImg.src = w.img;
        worldImg.alt = `${w.title} — ${w.badge}`;
        worldBadge.textContent = w.badge;
        worldTitle.textContent = w.title;
        worldDesc.textContent = w.desc;
        worldImg.classList.remove('swapping');
      }, 160);
    };

    WORLD_DATA.forEach((w, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'world-thumb';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.innerHTML = `<img src="${w.img}" alt="${w.title}" loading="lazy" /><span>${w.title}</span>`;
      btn.addEventListener('click', () => selectWorld(idx));
      worldThumbs.appendChild(btn);
    });
  }

  // Preload remaining class sprites & world panoramas for instant tab switching
  window.addEventListener('load', () => {
    const preloadUrls = [
      ...CLASSES_DATA.slice(1).map((c) => c.sprite),
      ...WORLD_DATA.slice(1).map((w) => w.img),
    ];
    preloadUrls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Helper: fetch with timeout
  async function fetchJsonTimeout(url, ms = 6000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  // Live Cloudflare Server Status
  async function loadServerStatus() {
    const navPill = document.getElementById('nav-server-status');
    const heroPill = document.getElementById('hero-server-status');
    try {
      const data = await fetchJsonTimeout(HEALTH_URL, 6000);
      if (data && data.ok) {
        const count = Number.isFinite(data.online) ? data.online : 0;
        const navText = count > 0 ? `En ligne · ${count}` : 'En ligne';
        const heroText =
          count === 0
            ? 'Serveur en ligne · Prêt 24h/24'
            : count === 1
              ? 'Serveur en ligne · 1 joueur'
              : `Serveur en ligne · ${count} joueurs`;
        if (navPill) {
          navPill.classList.add('is-online');
          navPill.querySelector('.status-label').textContent = navText;
        }
        if (heroPill) {
          heroPill.classList.add('is-online');
          heroPill.querySelector('.status-label').textContent = heroText;
        }
      } else {
        throw new Error('unhealthy');
      }
    } catch {
      if (navPill) navPill.querySelector('.status-label').textContent = '24h/24';
      if (heroPill) heroPill.querySelector('.status-label').textContent = 'Serveur Cloudflare · 24h/24';
    }
  }

  // Live GitHub Latest Release Detection
  async function loadLatestRelease() {
    const verEl = document.getElementById('release-version');
    const sizeEl = document.getElementById('release-size');
    const footerVerEl = document.getElementById('footer-version');
    const notesLink = document.getElementById('release-notes-link');
    try {
      const data = await fetchJsonTimeout(LATEST_RELEASE_API, 6000);
      const tag = typeof data?.tag_name === 'string' ? data.tag_name.trim() : '';
      const assets = Array.isArray(data?.assets) ? data.assets : [];
      const exe =
        assets.find((a) => String(a.name || '').toLowerCase() === 'otteria.exe') ||
        assets.find((a) => String(a.name || '').toLowerCase().endsWith('.exe'));

      if (tag) {
        if (verEl) verEl.textContent = tag;
        if (footerVerEl) footerVerEl.textContent = tag;
      }
      if (exe && Number(exe.size) > 0 && sizeEl) {
        const mb = (Number(exe.size) / (1024 * 1024)).toFixed(1).replace('.', ',');
        sizeEl.textContent = `${mb} Mo`;
      }
      if (typeof data?.html_url === 'string' && notesLink) {
        notesLink.href = data.html_url;
      }
      document.querySelectorAll('a.download-link').forEach((a) => {
        a.href = PERMANENT_DOWNLOAD;
      });
    } catch {
      // Keep clean default v1.0.19 & permanent link
    }
  }

  loadServerStatus();
  loadLatestRelease();

  // Subtle Ambient Aether Particle Canvas
  const canvas = document.getElementById('aether-canvas');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = 42;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = () => ({
      x: Math.random() * (width || 1280),
      y: Math.random() * (height || 800),
      r: 1 + Math.random() * 2.2,
      vy: -0.18 - Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.34,
    });

    resize();
    for (let i = 0; i < COUNT; i++) particles.push(spawn());
    window.addEventListener('resize', resize, { passive: true });

    let rafId = null;
    const tick = (t) => {
      rafId = null;
      if (document.hidden) return;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx + Math.sin(t * 0.0008 + p.phase) * 0.14;
        p.y += p.vy;
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        const alpha = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(t * 0.0018 + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? `rgba(245, 207, 122, ${alpha})` : `rgba(56, 211, 238, ${alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    });
    rafId = requestAnimationFrame(tick);
  }
})();
