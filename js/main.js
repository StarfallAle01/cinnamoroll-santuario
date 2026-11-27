/* =========================================================
   CINNAMOROLL · UN SANTUARIO EN LAS NUBES
   Interacciones suaves, sin dependencias externas.
   ========================================================= */
(() => {
  'use strict';

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const random = (min, max) => min + Math.random() * (max - min);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const smallScreen = window.matchMedia('(max-width: 720px)');
  const reduce = () => reducedMotion.matches;
  const fine = () => finePointer.matches;
  const isSmall = () => smallScreen.matches;

  /* ---------- Hero entrance ---------- */
  const hero = $('#inicio');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => hero?.classList.add('is-ready'));
  });

  /* ---------- Sticky navigation + active section ---------- */
  const nav = $('#siteNav');
  const navLinks = $$('.nav-links a');
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const updateNavSurface = () => {
    nav?.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateNavSurface();
  window.addEventListener('scroll', updateNavSurface, { passive: true });

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const visibleSections = new Map();
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visibleSections.set(entry.target, entry.isIntersecting));
      const current = [...sections].reverse().find((section) => visibleSections.get(section));
      if (current) setActiveLink(current.id);
    }, { rootMargin: '-42% 0px -50% 0px', threshold: 0 });

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Pause decorative loops on offscreen sections ---------- */
  const animatedSections = $$('.hero, .cozy, .vault, .poke');
  if ('IntersectionObserver' in window && animatedSections.length) {
    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-paused', !entry.isIntersecting);
      });
    }, { rootMargin: '0px' });

    animatedSections.forEach((section) => animationObserver.observe(section));
  }

  /* ---------- Scroll reveal ---------- */
  const revealElements = $$('.reveal');
  const revealAll = () => revealElements.forEach((el) => el.classList.add('is-visible'));

  if (reduce() || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Clock ---------- */
  const clockDigits = $('#clockDigits');
  const clockSeconds = $('#clockSec');
  const clockDate = $('#clockDate');
  const clockTime = $('#clockTime');
  const hourHand = $('#hourHand');
  const minuteHand = $('#minuteHand');
  const secondHand = $('#secondHand');

  if (clockDigits && clockDate && hourHand && minuteHand && secondHand) {
    const timeFormat = new Intl.DateTimeFormat('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const dateFormat = new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    const pad = (value) => String(value).padStart(2, '0');

    const tickClock = () => {
      const now = new Date();
      clockDigits.textContent = timeFormat.format(now);
      if (clockSeconds) clockSeconds.textContent = pad(now.getSeconds());
      if (clockTime) clockTime.dateTime = now.toISOString();

      const formattedDate = dateFormat.format(now);
      clockDate.textContent = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

      const seconds = now.getSeconds();
      const minutes = now.getMinutes();
      const hours = now.getHours() % 12;
      secondHand.style.transform = `rotate(${seconds * 6}deg)`;
      minuteHand.style.transform = `rotate(${minutes * 6 + seconds * 0.1}deg)`;
      hourHand.style.transform = `rotate(${hours * 30 + minutes * 0.5}deg)`;
    };

    tickClock();
    window.setInterval(tickClock, 1000);
  }

  /* ---------- Cloud radio · Lofi Girl desde YouTube ---------- */
  const musicCard = $('.card-music');
  const playerButton = $('#playBtn');
  const playerStatus = $('#playerStatus');
  const streamUrl = 'https://www.youtube.com/live/rFZHOHl-L8A';
  const videoId = 'rFZHOHl-L8A';

  if (musicCard && playerButton && playerStatus) {
    let ytPlayer = null;
    let ytReady = false;
    let ytLoading = false;
    let ytFailed = location.protocol === 'file:';
    let ytApiLoading = false;
    let ytPendingPlay = false;
    let ytState = -1;

    const openStream = () => {
      window.open(streamUrl, '_blank', 'noopener,noreferrer');
    };

    const renderPlayer = () => {
      const playing = ytState === 1;
      musicCard.classList.toggle('is-playing', playing);
      musicCard.dataset.ytState = String(ytState);
      playerButton.setAttribute('aria-pressed', String(playing));

      let label = 'Reproducir lofi hip hop radio de Lofi Girl en YouTube';
      let status = 'lofi girl · youtube';

      if (ytFailed) {
        label = 'Abrir lofi hip hop radio en YouTube';
        status = 'abre el stream en YouTube';
      } else if (ytLoading && !ytReady) {
        status = 'conectando con YouTube…';
      } else if (ytState === 1) {
        label = 'Pausar lofi hip hop radio de Lofi Girl';
        status = 'sonando desde YouTube';
      } else if (ytState === 2) {
        status = 'en pausa';
      } else if (ytState === 3) {
        status = 'cargando el stream…';
      } else if (ytReady) {
        status = 'lofi girl · lista para sonar';
      }

      playerButton.setAttribute('aria-label', label);
      playerStatus.textContent = status;
    };

    const onPlayerReady = (event) => {
      ytReady = true;
      ytLoading = false;
      ytPlayer = event.target;
      ytPlayer.setVolume(45);

      const iframe = ytPlayer.getIframe?.();
      if (iframe) {
        iframe.setAttribute('tabindex', '-1');
        iframe.setAttribute('aria-hidden', 'true');
      }

      if (ytPendingPlay) {
        ytPendingPlay = false;
        try {
          ytPlayer.playVideo();
        } catch {
          // The browser may still refuse the queued play; a second click retries.
        }
      }

      renderPlayer();
    };

    const onPlayerStateChange = (event) => {
      ytState = event.data;
      if (ytState === 1) ytPendingPlay = false;
      renderPlayer();
    };

    const onPlayerError = () => {
      ytFailed = true;
      ytLoading = false;
      renderPlayer();
    };

    const createPlayer = () => {
      if (ytPlayer || ytFailed || ytReady) return;
      if (!window.YT || typeof window.YT.Player !== 'function') return;

      ytLoading = true;
      renderPlayer();

      ytPlayer = new window.YT.Player('ytPlayer', {
        width: '1',
        height: '1',
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          playsinline: 1,
          rel: 0,
          iv_load_policy: 3,
        },
        events: {
          onReady: onPlayerReady,
          onStateChange: onPlayerStateChange,
          onError: onPlayerError,
        },
      });
    };

    const loadYouTubeApi = () => {
      if (ytApiLoading || ytReady || ytFailed) return;
      if (location.protocol === 'file:') {
        ytFailed = true;
        renderPlayer();
        return;
      }

      ytApiLoading = true;
      ytLoading = true;
      renderPlayer();

      window.onYouTubeIframeAPIReady = () => {
        ytApiLoading = false;
        createPlayer();
      };

      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.addEventListener('error', () => {
        ytApiLoading = false;
        ytFailed = true;
        ytLoading = false;
        renderPlayer();
      });
      document.head.appendChild(script);
    };

    const wakeYouTube = () => {
      if (ytPlayer || ytReady || ytFailed) return;
      if (window.YT && typeof window.YT.Player === 'function') createPlayer();
      else loadYouTubeApi();
    };

    playerButton.addEventListener('click', () => {
      if (ytFailed) {
        openStream();
        return;
      }

      if (!ytReady) {
        ytPendingPlay = true;
        wakeYouTube();
        return;
      }

      if (ytState === 1) {
        ytPlayer.pauseVideo();
      } else {
        ytPlayer.setVolume(45);
        ytPlayer.playVideo();
      }
    });

    // El reproductor llega antes del primer clic cuando la tarjeta se acerca al viewport.
    if ('IntersectionObserver' in window) {
      const youtubeObserver = new IntersectionObserver((entries, observer) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          wakeYouTube();
          observer.disconnect();
        }
      }, { rootMargin: '200px' });

      youtubeObserver.observe(musicCard);
    } else {
      window.setTimeout(wakeYouTube, 1200);
    }

    renderPlayer();
  }

  /* ---------- Nota que cambia ---------- */
  const quoteText = $('#quoteText');
  const quoteButton = $('#quoteBtn');
  const quoteDots = $$('#quoteDots i');

  if (quoteText && quoteButton) {
    const quotes = [
      'study plan,<br><span class="quote-highlight">do your best</span>',
      'página a página,<br><span class="quote-highlight">sin prisa</span>',
      'un mimo hoy,<br><span class="quote-highlight">un cielo mejor</span>',
      'respira hondo,<br><span class="quote-highlight">flota un rato</span>',
    ];
    let quoteIndex = 0;
    let quoteBusy = false;

    quoteButton.addEventListener('click', () => {
      if (quoteBusy) return;
      quoteBusy = true;
      quoteText.classList.add('is-changing');

      window.setTimeout(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        quoteText.innerHTML = quotes[quoteIndex];
        quoteDots.forEach((dot, index) => dot.classList.toggle('is-on', index === quoteIndex));
        quoteText.classList.remove('is-changing');
        quoteBusy = false;
      }, reduce() ? 0 : 180);
    });
  }

  /* ---------- Lluvia de estrellas y corazones ---------- */
  const rainLayer = $('#rainLayer');
  const activeMotes = [];
  const moteLimit = () => (isSmall() ? 26 : 42);

  const removeOldestMote = () => {
    if (activeMotes.length <= moteLimit()) return;
    const oldest = activeMotes.shift();
    if (oldest) {
      oldest.getAnimations().forEach((animation) => animation.cancel());
      oldest.remove();
    }
  };

  const spawnPop = (x, y) => {
    if (!rainLayer) return;
    const ring = document.createElement('span');
    ring.className = 'pop-ring';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    rainLayer.appendChild(ring);

    if (reduce()) {
      const fade = ring.animate(
        [{ opacity: 0 }, { opacity: 0.8, offset: 0.35 }, { opacity: 0 }],
        { duration: 480, easing: 'ease-out' }
      );
      fade.addEventListener('finish', () => ring.remove(), { once: true });
      return;
    }

    const animation = ring.animate(
      [
        { transform: 'translate(-50%, -50%) scale(.42)', opacity: 0.9 },
        { transform: 'translate(-50%, -50%) scale(1.28)', opacity: 0 },
      ],
      { duration: 620, easing: 'cubic-bezier(.23, 1, .32, 1)' }
    );
    animation.addEventListener('finish', () => ring.remove(), { once: true });
  };

  const spawnRain = (x, y, amount = 12) => {
    if (!rainLayer) return;

    // Reduced motion: a quiet, opacity-only glimmer instead of a fall.
    if (reduce()) {
      for (let i = 0; i < 4; i += 1) {
        const mote = document.createElement('span');
        mote.className = `mote mote--${i % 2 ? 'heart' : 'star'}`;
        mote.style.left = `${x + random(-34, 34)}px`;
        mote.style.top = `${y + random(-22, 18)}px`;
        mote.style.setProperty('--size', `${random(10, 16)}px`);
        rainLayer.appendChild(mote);
        const fade = mote.animate(
          [{ opacity: 0 }, { opacity: 0.85, offset: 0.35 }, { opacity: 0 }],
          { duration: 620, easing: 'ease-out' }
        );
        fade.addEventListener('finish', () => mote.remove(), { once: true });
      }
      return;
    }

    const count = Math.round(amount * (isSmall() ? 0.62 : 1));

    for (let i = 0; i < count; i += 1) {
      const mote = document.createElement('span');
      const isHeart = Math.random() > 0.48;
      mote.className = `mote mote--${isHeart ? 'heart' : 'star'}`;
      mote.style.left = `${x + random(-46, 46)}px`;
      mote.style.top = `${y + random(-24, 22)}px`;
      mote.style.setProperty('--size', `${random(isSmall() ? 11 : 15, isSmall() ? 23 : 33)}px`);
      rainLayer.appendChild(mote);
      activeMotes.push(mote);
      removeOldestMote();

      const driftX = random(-190, 190);
      const dropY = random(window.innerHeight * 0.42, window.innerHeight * 0.82);
      const rotation = random(-260, 260);
      const duration = random(1350, 2350);

      const animation = mote.animate(
        [
          {
            transform: 'translate3d(-50%, -50%, 0) scale(.18) rotate(0deg)',
            opacity: 0,
          },
          {
            transform: `translate3d(calc(-50% + ${driftX * 0.32}px), calc(-50% - ${random(20, 64)}px), 0) scale(1) rotate(${rotation * 0.25}deg)`,
            opacity: 1,
            offset: 0.2,
          },
          {
            transform: `translate3d(calc(-50% + ${driftX}px), calc(-50% + ${dropY}px), 0) scale(.82) rotate(${rotation}deg)`,
            opacity: 0,
          },
        ],
        { duration, easing: 'cubic-bezier(.2, .7, .32, 1)' }
      );

      const clean = () => {
        mote.remove();
        const index = activeMotes.indexOf(mote);
        if (index > -1) activeMotes.splice(index, 1);
      };
      animation.addEventListener('finish', clean, { once: true });
    }
  };

  /* ---------- Nube de bolsillo ---------- */
  const miniCloud = $('#miniCloud');
  const rainButton = $('#rainBtn');

  const rainFromElement = (element, amount = 16) => {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    spawnRain(rect.left + rect.width / 2, rect.top + rect.height / 2, amount);
  };

  const pokeMiniCloud = () => {
    if (!miniCloud) return;
    miniCloud.classList.add('is-poked');
    rainFromElement(miniCloud, 14);
    window.setTimeout(() => miniCloud.classList.remove('is-poked'), 260);
  };

  miniCloud?.addEventListener('click', pokeMiniCloud);
  rainButton?.addEventListener('click', () => rainFromElement(miniCloud, 16));

  /* ---------- Cinnamon: mimos ---------- */
  const pokeCinnamon = $('#pokeCinnamon');
  const cloudStage = $('.cloud-stage');
  const cloudBubble = $('#cloudBubble');
  const pokeMilestone = $('#pokeMilestone');
  const pokeCounter = $('.poke-counter');
  const navMimoPill = $('.mimo-pill');
  const countTargets = $$('[data-mimo-count]');

  if (pokeCinnamon) {
    let mimos = 0;
    let bubbleTimer = null;
    const cinnamonImage = $('.cinnamon-image', pokeCinnamon);

    const whispers = [
      'me haces cosquillas',
      'otra vez, porfa',
      'esto es mi favorito',
      'un mimo más para Cinnamon',
      'mi parte favorita del día',
      'achú de Cinnamon',
      'se me escapa una sonrisa',
    ];

    const milestones = new Map([
      [1, 'Cinnamon ya te guarda un lugarcito.'],
      [10, '¡Cinnamon está feliz! Diez mimos y contando.'],
      [25, 'Cinnamon está oficialmente consentido.'],
      [50, 'Cincuenta mimos. El cielo entero se puso rosado.'],
      [100, 'Cien mimos. Esto ya es amor de Cinnamon.'],
    ]);

    const updateCounter = (amount) => {
      countTargets.forEach((target) => {
        target.textContent = String(amount);
      });
      const word = amount === 1 ? 'mimo' : 'mimos';
      pokeCinnamon.setAttribute('aria-label', `Dale mimos a Cinnamon. Lleva ${amount} ${word}.`);
      navMimoPill?.setAttribute('aria-label', `Ir a darle mimos a Cinnamon. Lleva ${amount} ${word}.`);
    };

    const bumpCounter = () => {
      if (reduce()) return;
      pokeCounter?.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.045)', offset: 0.38 },
          { transform: 'scale(1)' },
        ],
        { duration: 340, easing: 'cubic-bezier(.23, 1, .32, 1)' }
      );
      navMimoPill?.animate(
        [
          { transform: 'translateY(0) scale(1)' },
          { transform: 'translateY(-1px) scale(1.055)', offset: 0.4 },
          { transform: 'translateY(0) scale(1)' },
        ],
        { duration: 340, easing: 'cubic-bezier(.23, 1, .32, 1)' }
      );
    };

    const showBubble = (message) => {
      if (!cloudBubble) return;
      cloudBubble.textContent = message;
      cloudBubble.classList.remove('is-pop');
      void cloudBubble.offsetWidth;
      cloudBubble.classList.add('is-pop');
      window.clearTimeout(bubbleTimer);
      bubbleTimer = window.setTimeout(() => cloudBubble.classList.remove('is-pop'), 650);
    };

    const announceMimos = (amount, milestoneMessage) => {
      if (!pokeMilestone) return;
      const word = amount === 1 ? 'mimo' : 'mimos';
      pokeMilestone.textContent = `${amount} ${word} para Cinnamon.${milestoneMessage ? ` ${milestoneMessage}` : ''}`;
    };

    const boopCinnamon = () => {
      if (!cinnamonImage || reduce()) return;
      cinnamonImage.getAnimations().forEach((animation) => animation.cancel());
      cinnamonImage.animate(
        [
          { transform: 'scale(1) rotate(0deg)' },
          { transform: 'scale(1.035, .965) rotate(-1.2deg)', offset: 0.28 },
          { transform: 'scale(.99, 1.02) rotate(1deg)', offset: 0.62 },
          { transform: 'scale(1) rotate(0deg)' },
        ],
        { duration: 520, easing: 'cubic-bezier(.23, 1, .32, 1)' }
      );
    };

    const poke = (event) => {
      mimos += 1;
      updateCounter(mimos);
      bumpCounter();
      boopCinnamon();

      const rect = pokeCinnamon.getBoundingClientRect();
      const keyboard = event.detail === 0;
      const x = keyboard ? rect.left + rect.width / 2 : clamp(event.clientX, 0, window.innerWidth);
      const y = keyboard ? rect.top + rect.height * 0.52 : clamp(event.clientY, 0, window.innerHeight);

      spawnPop(x, y);
      spawnRain(x, y, milestones.has(mimos) ? 14 : 6);

      if (mimos >= 50) cloudStage?.classList.add('is-radiant');

      const milestone = milestones.get(mimos);
      announceMimos(mimos, milestone);

      showBubble(milestone || whispers[Math.floor(Math.random() * whispers.length)]);
    };

    pokeCinnamon.addEventListener('click', poke);
  }

  /* ---------- Parallax del hero ---------- */
  const heroDecos = $$('.hero-deco');
  const heroNote = $('.hero-note');
  const heroMascot = $('#heroMascot');
  let targetPointerX = 0;
  let targetPointerY = 0;
  let currentPointerX = 0;
  let currentPointerY = 0;
  let heroFrame = 0;

  const resetHeroTransforms = () => {
    targetPointerX = 0;
    targetPointerY = 0;
    currentPointerX = 0;
    currentPointerY = 0;
    heroDecos.forEach((deco) => { deco.style.transform = ''; });
    if (heroNote) heroNote.style.transform = '';
    if (heroMascot) heroMascot.style.transform = '';
  };

  const renderHeroParallax = () => {
    heroFrame = 0;
    currentPointerX += (targetPointerX - currentPointerX) * 0.075;
    currentPointerY += (targetPointerY - currentPointerY) * 0.075;

    const x = currentPointerX;
    const y = currentPointerY;

    heroDecos.forEach((deco) => {
      const depth = Number.parseFloat(deco.dataset.depth) || 0.5;
      deco.style.transform = `translate3d(${(-x * 40 * depth).toFixed(2)}px, ${(-y * 28 * depth).toFixed(2)}px, 0)`;
    });

    if (heroNote) {
      heroNote.style.transform = `translate3d(${(-x * 20).toFixed(2)}px, ${(-y * 16).toFixed(2)}px, 0)`;
    }

    if (heroMascot) {
      heroMascot.style.transform = `rotateX(${(y * 3.8).toFixed(2)}deg) rotateY(${(x * 5.6).toFixed(2)}deg) translate3d(${(x * 8).toFixed(2)}px, ${(y * 5).toFixed(2)}px, 0)`;
    }

    if (Math.abs(currentPointerX - targetPointerX) > 0.001 || Math.abs(currentPointerY - targetPointerY) > 0.001) {
      heroFrame = requestAnimationFrame(renderHeroParallax);
    }
  };

  const requestHeroParallax = () => {
    if (!heroFrame) heroFrame = requestAnimationFrame(renderHeroParallax);
  };

  window.addEventListener('pointermove', (event) => {
    if (!fine() || reduce()) return;
    targetPointerX = clamp(event.clientX / window.innerWidth - 0.5, -0.5, 0.5);
    targetPointerY = clamp(event.clientY / window.innerHeight - 0.5, -0.5, 0.5);
    requestHeroParallax();
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    targetPointerX = 0;
    targetPointerY = 0;
    requestHeroParallax();
  });

  /* ---------- Inclinación 3D del Aesthetic ---------- */
  const vaultItems = $$('.vault-item');

  // On touch screens there is no hover, so a tap gives the sticker a brief glow.
  vaultItems.forEach((item) => {
    let awakeTimer = 0;
    item.addEventListener('click', () => {
      item.classList.remove('is-awake');
      void item.offsetWidth;
      item.classList.add('is-awake');
      window.clearTimeout(awakeTimer);
      awakeTimer = window.setTimeout(() => item.classList.remove('is-awake'), 2400);
    });
  });

  const bindVaultTilt = () => {
    vaultItems.forEach((item) => {
      const lean = $('.vault-lean', item);
      if (!lean) return;
      let tiltFrame = 0;
      let pointerX = 0;
      let pointerY = 0;

      const applyTilt = () => {
        tiltFrame = 0;
        lean.style.setProperty('--ry', `${(pointerX * 9).toFixed(2)}deg`);
        lean.style.setProperty('--rx', `${(-pointerY * 7).toFixed(2)}deg`);
      };

      item.addEventListener('pointermove', (event) => {
        if (!fine() || reduce()) return;
        const rect = item.getBoundingClientRect();
        pointerX = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
        pointerY = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
        if (!tiltFrame) tiltFrame = requestAnimationFrame(applyTilt);
      }, { passive: true });

      item.addEventListener('pointerleave', () => {
        lean.style.setProperty('--ry', '0deg');
        lean.style.setProperty('--rx', '0deg');
      });
    });
  };

  if (fine()) bindVaultTilt();

  /* ---------- Preferencias que cambian ---------- */
  const handleMotionPreference = () => {
    if (reduce()) {
      revealAll();
      resetHeroTransforms();
      activeMotes.forEach((mote) => {
        mote.getAnimations().forEach((animation) => animation.cancel());
        mote.remove();
      });
      activeMotes.length = 0;
      if (heroFrame) {
        cancelAnimationFrame(heroFrame);
        heroFrame = 0;
      }
    }
  };

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', handleMotionPreference);
  } else if (typeof reducedMotion.addListener === 'function') {
    reducedMotion.addListener(handleMotionPreference);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    activeMotes.forEach((mote) => {
      mote.getAnimations().forEach((animation) => animation.cancel());
      mote.remove();
    });
    activeMotes.length = 0;
    resetHeroTransforms();
    if (heroFrame) {
      cancelAnimationFrame(heroFrame);
      heroFrame = 0;
    }
  });
})();
