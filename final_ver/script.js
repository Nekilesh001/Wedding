/**
 * ============================================================================
 * Velvet-Red Theme + Final Sequence — Config, Content & Motion Engine
 * ============================================================================
 */

const CONFIG = {
  MUSIC: './assets/audio/bhajan.mp3',
  STAR_COUNT: 250,
  GLITTER_COUNT: 120,
  EMBER_COUNT: 14,
  VIDEO_HAS_TITLE: true,   // Verified from Video Project 12.mp4 frames: "The wedding of / Harish & Nisha" baked in
  VIDEO_HAS_EFFECTS: true, // Verified: golden glitter & golden butterfly with tail baked in
  LOOP_VIDEO: false,
  ENABLE_MIC_OPTION: true,
};

const RSVP_ENDPOINT = '';

const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Urban+Green+Vijayakumar+Layout+Main+Rd+KNG+Pudur+Pirivu+Somayampalayam+Tamil+Nadu+641108';

const CONTENT = {
  gateTitle: 'Blow this to see the invitation',
  gateSubtitle: 'TAP OR BLOW GENTLY TO REVEAL',
  scriptLine: 'You are invited',
  scriptSub: 'To celebrate our reception',

  cardKicker: 'RECEPTION INVITATION',
  cardNames: 'Harish M & Nisha R',
  cardDateMain: '14 FEBRUARY 2027 · SUNDAY',
  cardDateSub: '6:00 PM – 10:00 PM · Urban Green, KNG Pudur',
  countdownTargetIST: '2027-02-14T18:00:00+05:30',

  inviteLead:
    'Together with our families, we warmly invite you to join us in celebrating the wedding reception of',
  bride: {
    name: 'Nisha R',
    parents: 'Bride',
  },
  groom: {
    name: 'Harish M',
    parents: 'Groom',
  },

  events: [
    {
      date: '14 February 2027 · Sunday',
      title: 'Wedding Reception',
      schedule: [
        { time: '6:00 PM – 10:00 PM', label: 'Reception' },
        { time: '8:00 PM – 9:00 PM', label: 'DJ Night' },
        { time: '8:30 PM – 9:30 PM', label: 'Dining' },
      ],
      venue: 'Urban Green',
      address:
        'Vijayakumar Layout Main Rd, KNG Pudur Pirivu, Thadagam Main Road, Somayampalayam, Tamil Nadu 641108',
      mapUrl: MAP_URL,
    },
  ],

  mainLocation: {
    name: 'Urban Green',
    address:
      'Vijayakumar Layout Main Rd, KNG Pudur Pirivu, Thadagam Main Road, Somayampalayam, Tamil Nadu 641108',
    mapUrl: MAP_URL,
  },

  coupleNote:
    '"Your presence will make our celebration truly special. Join us for an evening of music, laughter, and dinner as we celebrate this new chapter together."',
  coupleSign: '— Harish M & Nisha R',

  dressCode: 'Evening festive / Traditional attire',
  closingLine: 'We cannot wait to celebrate with you.',
  closingNames: 'Harish M & Nisha R',
  whatsappText:
    'You are warmly invited to the wedding reception of Harish M & Nisha R on 14 February 2027 (6:00 PM – 10:00 PM) at Urban Green, KNG Pudur, Coimbatore! ',
};

/* ============================================================================
   Runtime State
   ============================================================================ */

const LOW_END = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
const DPR = Math.min(window.devicePixelRatio || 1, 2);

let isMuted = false;
let audioReady = true;
let sequenceStarted = false;
let activeSequenceTimer = null;

document.addEventListener('DOMContentLoaded', () => {
  populateContent();
  setupAudio();
  const fx = initSharedCanvas();
  const skipParam = new URLSearchParams(window.location.search).get('skip') === '1';

  initSequence(fx, skipParam);
  initScratchCard();
  initCountdown();
});

/* ============================================================================
   Populate Content
   ============================================================================ */

function populateContent() {
  setText('gate-title', CONTENT.gateTitle);
  setText('gate-subtitle', CONTENT.gateSubtitle);
  setText('writeon-stroke', CONTENT.scriptLine);
  setText('writeon-fill', CONTENT.scriptLine);
  setText('script-sub', CONTENT.scriptSub);

  setText('card-kicker', CONTENT.cardKicker);
  setText('card-names', CONTENT.cardNames);
  setText('card-date-main', CONTENT.cardDateMain);
  setText('card-date-sub', CONTENT.cardDateSub);

  setText('invite-lead', CONTENT.inviteLead);
  setText('bride-name', CONTENT.bride.name);
  setText('bride-parents', CONTENT.bride.parents);
  setText('groom-name', CONTENT.groom.name);
  setText('groom-parents', CONTENT.groom.parents);

  const eventsGrid = document.getElementById('events-grid');
  if (eventsGrid) {
    eventsGrid.innerHTML = CONTENT.events
      .map(
        (ev) => `
      <article class="velvet-glass event-card">
        <span class="event-pill">${esc(ev.date)}</span>
        <h3 class="event-title">${esc(ev.title)}</h3>
        <ul class="event-times">
          ${ev.schedule
            .map(
              (s) => `
            <li class="event-row">
              <span class="event-time">${esc(s.time)}</span>
              <span>${esc(s.label)}</span>
            </li>`
            )
            .join('')}
        </ul>
        <p class="event-venue">${esc(ev.venue)}</p>
        <p class="event-addr">${esc(ev.address)}</p>
        <a href="${esc(ev.mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn-gold-pill">
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <span>View Location</span>
        </a>
      </article>`
      )
      .join('');
  }

  setText('loc-name', CONTENT.mainLocation.name);
  setText('loc-addr', CONTENT.mainLocation.address);
  const locBtn = document.getElementById('loc-map-btn');
  if (locBtn) locBtn.href = CONTENT.mainLocation.mapUrl;
  const locPreview = document.getElementById('loc-map-preview');
  if (locPreview) locPreview.href = CONTENT.mainLocation.mapUrl;

  setText('couple-note', CONTENT.coupleNote);
  setText('couple-sign', CONTENT.coupleSign);

  setText('dress-text', CONTENT.dressCode);
  setText('closing-line', CONTENT.closingLine);
  setText('closing-names', CONTENT.closingNames);

  const wa = document.getElementById('whatsapp-share');
  if (wa) {
    wa.href = `https://wa.me/?text=${encodeURIComponent(CONTENT.whatsappText + window.location.href)}`;
  }

  const micBtn = document.getElementById('mic-btn');
  if (micBtn && !CONFIG.ENABLE_MIC_OPTION) micBtn.hidden = true;
}

/* ============================================================================
   Audio
   ============================================================================ */

function setupAudio() {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  if (!audio || !btn) return;

  audio.src = CONFIG.MUSIC;
  audio.addEventListener('error', () => {
    audioReady = false;
  });

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    isMuted = !isMuted;
    btn.setAttribute('aria-pressed', String(isMuted));
    document.getElementById('music-icon-on')?.classList.toggle('is-hidden', isMuted);
    document.getElementById('music-icon-off')?.classList.toggle('is-hidden', !isMuted);

    if (!audioReady) return;
    if (isMuted) audio.pause();
    else audio.play().catch(() => {});
  });
}

function startMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio || !audioReady || isMuted) return;
  audio.play().catch(() => {});
}

/* ============================================================================
   Shared Canvas: Stars (250), Golden Glitter (120/60) & Embers (14)
   ============================================================================ */

function initSharedCanvas() {
  const canvas = document.getElementById('fx-canvas');
  if (!canvas) {
    return { burst: () => {}, setMode: () => {}, pause: () => {}, resume: () => {} };
  }
  const ctx = canvas.getContext('2d');

  let w = 0;
  let h = 0;
  let rafId = 0;
  let running = true;
  let mode = 'gate'; // 'gate' | 'soft' | 'partD'
  let glitterTarget = LOW_END ? 70 : CONFIG.GLITTER_COUNT;

  const stars = [];
  const glitter = [];
  const embers = [];

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * DPR);
    canvas.height = Math.floor(h * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };

  const populate = () => {
    stars.length = 0;
    glitter.length = 0;
    embers.length = 0;

    const starCount = LOW_END ? Math.floor(CONFIG.STAR_COUNT * 0.6) : CONFIG.STAR_COUNT;
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.8,
        phase: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(Math.random() * 0.08 + 0.02),
        bvx: 0,
        bvy: 0,
      });
    }

    const goldPalette = ['#f0c75e', '#ffe39a', '#fff4cf', '#e9cf7a'];
    for (let i = 0; i < glitterTarget; i++) {
      glitter.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 3.2 + 1.6,
        vy: Math.random() * 0.65 + 0.25,
        swayPhase: Math.random() * Math.PI * 2,
        twinkle: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
        isFlare: i % 5 === 0,
        isPetal: i % 3 === 0,
        color: goldPalette[i % goldPalette.length],
        bvx: 0,
        bvy: 0,
      });
    }

    for (let i = 0; i < CONFIG.EMBER_COUNT; i++) {
      embers.push({
        x: Math.random() * w,
        y: Math.random() * h,
        w: Math.random() * 4 + 3,
        h: Math.random() * 2.5 + 2,
        vx: (Math.random() - 0.5) * 0.18,
        vy: Math.random() * 0.25 + 0.08,
        rot: Math.random() * Math.PI,
      });
    }
  };

  resize();
  populate();
  window.addEventListener('resize', resize);

  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running && !rafId) loop();
  });

  function drawStarFlare(x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r * 2.4);
    ctx.lineTo(x + r * 0.5, y - r * 0.5);
    ctx.lineTo(x + r * 2.4, y);
    ctx.lineTo(x + r * 0.5, y + r * 0.5);
    ctx.lineTo(x, y + r * 2.4);
    ctx.lineTo(x - r * 0.5, y + r * 0.5);
    ctx.lineTo(x - r * 2.4, y);
    ctx.lineTo(x - r * 0.5, y - r * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function loop() {
    if (!running) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, w, h);

    // 1. White twinkling stars
    const starAlphaScale = mode === 'gate' ? 1 : 0.72;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.phase += 0.03;
      s.x += s.vx + s.bvx;
      s.y += s.vy + s.bvy;
      s.bvx *= 0.93;
      s.bvy *= 0.93;
      if (s.y < -5) s.y = h + 5;
      if (s.x < -5) s.x = w + 5;
      if (s.x > w + 5) s.x = -5;

      const a = (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(s.phase))) * starAlphaScale;
      ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Golden glitter (additive blending)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const gScale = mode === 'gate' ? 0.95 : mode === 'soft' ? 0.45 : 0.65;
    const gLimit = mode === 'partD' ? Math.floor(glitter.length * 0.65) : glitter.length;

    for (let i = 0; i < gLimit; i++) {
      const g = glitter[i];
      g.swayPhase += 0.02;
      g.twinkle += 0.05;
      g.x += Math.sin(g.swayPhase) * 0.35 + g.bvx;
      g.y += g.vy + g.bvy;
      g.bvx *= 0.93;
      g.bvy *= 0.93;
      if (g.y > h + 8) {
        g.y = -8;
        g.x = Math.random() * w;
      }

      const alpha = (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(g.twinkle))) * gScale;
      if (g.isFlare) {
        drawStarFlare(g.x, g.y, g.size * 1.1, g.color, alpha);
      } else if (g.isPetal) {
        g.rot += 0.025;
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.rot);
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, g.size * 1.6, g.size * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // 3. Red-orange ember specks in Part D
    if (mode === 'partD') {
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        e.rot += 0.01;
        if (e.y > h + 8) e.y = -8;
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(e.rot);
        ctx.fillStyle = 'rgba(217, 85, 43, 0.58)';
        ctx.beginPath();
        ctx.ellipse(0, 0, e.w, e.h, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 4. Enchanted stardust swirl bursts (on gate reveal / video end)
    if (sparkBursts.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = sparkBursts.length - 1; i >= 0; i--) {
        const b = sparkBursts[i];
        b.life -= 0.014;
        if (b.life <= 0) {
          sparkBursts.splice(i, 1);
          continue;
        }
        b.angle += b.spin;
        b.vx = b.vx * 0.965 + Math.cos(b.angle) * 0.08;
        b.vy = b.vy * 0.965 - 0.045;
        b.x += b.vx;
        b.y += b.vy;
        const alpha = Math.min(1, b.life * 1.3);
        if (b.isFlare) {
          drawStarFlare(b.x, b.y, b.size * (0.7 + b.life * 0.6), b.color, alpha);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }

  const sparkBursts = [];
  if (running) loop();

  return {
    burst() {
      const cx = w / 2;
      const cy = h / 2;
      const colors = ['#ffe58a', '#f0c75e', '#fff4cf', '#e9cf7a'];
      for (let i = 0; i < 95; i++) {
        const ang = (Math.PI * 2 * i) / 95 + (Math.random() - 0.5) * 0.4;
        const spd = 1.4 + Math.random() * 5.2;
        sparkBursts.push({
          x: cx + (Math.random() - 0.5) * 40,
          y: cy + (Math.random() - 0.5) * 24,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.8,
          angle: ang,
          spin: (Math.random() - 0.5) * 0.08,
          size: 1.5 + Math.random() * 3.2,
          color: colors[i % colors.length],
          isFlare: i % 4 === 0,
          life: 0.85 + Math.random() * 0.65,
        });
      }
      [...stars, ...glitter].forEach((p) => {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const f = 1.2 + Math.random() * 2.2;
        p.bvx = (dx / d) * f;
        p.bvy = (dy / d) * f;
      });
    },
    setMode(next) {
      mode = next;
    },
    dim(flag) {
      canvas.classList.toggle('is-dimmed', flag);
    },
  };
}

/* ============================================================================
   FINAL SEQUENCE: Part A (Gate) -> Part B (Write-On) -> Part C (Video) -> Part D
   ============================================================================ */

function initSequence(fx, skipImmediate) {
  const introLayer = document.getElementById('intro-layer');
  const gatePanel = document.getElementById('part-a-gate');
  const scriptPanel = document.getElementById('part-b-script');
  const videoPanel = document.getElementById('part-c-video');
  const video = document.getElementById('stage-video');
  const velvetGlow = document.getElementById('velvet-glow');
  const shockRing = document.getElementById('shock-ring');
  const skipBtn = document.getElementById('skip-btn');
  const micBtn = document.getElementById('mic-btn');
  const mainPage = document.getElementById('main-page');

  let micStream = null;
  let videoWatchAttached = false;

  const unlockAndShowPartD = (playBurst = true) => {
    clearTimeout(activeSequenceTimer);
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (video) {
      video.pause();
    }

    // Fade velvet-red back in
    velvetGlow.classList.remove('is-dimmed');
    fx.dim(false);
    fx.setMode('partD');
    if (playBurst) fx.burst();

    if (videoPanel && !videoPanel.hidden && typeof gsap !== 'undefined') {
      gsap.to(videoPanel, {
        opacity: 0,
        scale: 1.04,
        duration: 1.2,
        ease: 'power2.out',
        onComplete: () => {
          introLayer.hidden = true;
          videoPanel.hidden = true;
          videoPanel.style.transform = '';
        },
      });
    } else {
      introLayer.hidden = true;
      if (videoPanel) videoPanel.hidden = true;
    }

    mainPage.hidden = false;
    document.documentElement.classList.remove('scroll-locked');
    document.body.classList.remove('scroll-locked');

    initPartDSparklePath();
    initScrollReveals();
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  };

  if (skipImmediate) {
    unlockAndShowPartD(false);
    return;
  }

  // Skip button jumps directly to Part D
  if (skipBtn) {
    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sequenceStarted = true;
      startMusic();
      unlockAndShowPartD(false);
    });
  }

  // Part C Video controller (uses video.currentTime / ended / error)
  const startPartCVideo = () => {
    if (!video) {
      unlockAndShowPartD(false);
      return;
    }

    // Keep velvet-maroon starfield & golden glitter glowing on the sides during video
    fx.setMode('soft');

    activeSequenceTimer = setTimeout(() => {
      videoPanel.hidden = false;
      videoPanel.style.opacity = '0';

      const onError = () => unlockAndShowPartD(false);
      if (!videoWatchAttached) {
        videoWatchAttached = true;
        video.addEventListener('error', onError);
        video.addEventListener('ended', () => {
          setTimeout(() => unlockAndShowPartD(true), 500);
        });
      }

      if (typeof gsap !== 'undefined') {
        gsap.to(videoPanel, { opacity: 1, duration: 1.0, ease: 'power2.out' });
      } else {
        videoPanel.style.opacity = '1';
      }

      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          unlockAndShowPartD(false);
        });
      }
    }, 250);
  };

  // Part B: "You are invited" write-on (0.45s after reveal, right through stardust swirl)
  const startPartBScript = () => {
    activeSequenceTimer = setTimeout(() => {
      scriptPanel.hidden = false;
      if (typeof gsap !== 'undefined') {
        const tl = gsap.timeline();
        tl.to('#writeon-stroke', {
          clipPath: 'inset(-10% -5% -10% -5%)',
          duration: 1.4,
          ease: 'power2.inOut',
          onComplete: () => {
            const el = document.getElementById('writeon-stroke');
            if (el) el.style.clipPath = 'none';
          },
        }, 0);
        tl.to('#writeon-dot', { opacity: 1, duration: 0.1 }, 0);
        tl.to('#writeon-dot', { left: 'calc(100% - 2.2rem)', duration: 1.4, ease: 'power2.inOut' }, 0);
        tl.to('#writeon-dot', { opacity: 0, duration: 0.2 }, 1.4);
        tl.to('#writeon-fill', {
          clipPath: 'inset(-10% -5% -10% -5%)',
          duration: 1.1,
          ease: 'power2.out',
          onComplete: () => {
            const el = document.getElementById('writeon-fill');
            if (el) el.style.clipPath = 'none';
          },
        }, 0.35);
        tl.to('#script-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0.8);

        // Hold until ~4.8s, then fade out over 0.7s -> Part C
        tl.to('#part-b-script', {
          opacity: 0,
          duration: 0.7,
          ease: 'power2.inOut',
          onComplete: () => {
            scriptPanel.hidden = true;
            startPartCVideo();
          },
        }, 4.3);
      } else {
        document.getElementById('writeon-fill').style.clipPath = 'none';
        document.getElementById('script-sub').style.opacity = '1';
        setTimeout(() => {
          scriptPanel.hidden = true;
          startPartCVideo();
        }, 4300);
      }
    }, 450);
  };

  // Part A Reveal
  const triggerReveal = () => {
    if (sequenceStarted) return;
    sequenceStarted = true;
    startMusic();

    fx.burst();
    fx.setMode('soft');
    velvetGlow.classList.add('is-flashing');
    setTimeout(() => velvetGlow.classList.remove('is-flashing'), 500);

    if (typeof gsap !== 'undefined') {
      gsap.to(gatePanel, {
        opacity: 0,
        y: -22,
        scale: 1.06,
        filter: 'blur(6px)',
        duration: 0.7,
        ease: 'power2.inOut',
        onComplete: () => {
          gatePanel.hidden = true;
          startPartBScript();
        },
      });
    } else {
      gatePanel.hidden = true;
      startPartBScript();
    }
  };

  // Tap anywhere on intro layer
  introLayer.addEventListener('click', (e) => {
    if (e.target.closest('#skip-btn') || e.target.closest('#mic-btn')) return;
    triggerReveal();
  });

  // Optional Mic Blow (only when guest clicks "Prefer to blow? Use microphone")
  if (micBtn) {
    micBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        micBtn.textContent = 'Tap anywhere instead';
        return;
      }
      micBtn.textContent = 'Listening... blow gently';
      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          micStream = stream;
          const actx = new (window.AudioContext || window.webkitAudioContext)();
          const analyser = actx.createAnalyser();
          analyser.fftSize = 256;
          actx.createMediaStreamSource(stream).connect(analyser);
          const bins = new Uint8Array(analyser.frequencyBinCount);

          let aboveStart = 0;
          const check = () => {
            if (sequenceStarted) return;
            analyser.getByteFrequencyData(bins);
            // Low-frequency energy (first 12 bins)
            let sum = 0;
            for (let i = 0; i < 12; i++) sum += bins[i];
            const lowAvg = sum / 12;

            if (lowAvg > 65) {
              if (!aboveStart) aboveStart = performance.now();
              if (performance.now() - aboveStart >= 150) {
                triggerReveal();
                return;
              }
            } else {
              aboveStart = 0;
            }
            requestAnimationFrame(check);
          };
          check();
        })
        .catch(() => {
          micBtn.textContent = 'Tap anywhere instead';
        });
    });
  }

  // Replay intro
  const replayBtn = document.getElementById('replay-btn');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      sequenceStarted = false;
      mainPage.hidden = true;
      introLayer.hidden = false;
      gatePanel.hidden = false;
      gatePanel.style.opacity = '1';
      scriptPanel.hidden = true;
      scriptPanel.style.opacity = '1';
      document.getElementById('writeon-stroke').style.clipPath = 'inset(0 100% 0 0)';
      document.getElementById('writeon-fill').style.clipPath = 'inset(0 100% 0 0)';
      document.getElementById('script-sub').style.opacity = '0';
      if (videoPanel) {
        videoPanel.hidden = true;
        videoPanel.style.opacity = '0';
      }
      velvetGlow.classList.remove('is-dimmed');
      fx.dim(false);
      fx.setMode('gate');
      document.documentElement.classList.add('scroll-locked');
      document.body.classList.add('scroll-locked');
    });
  }
}

/* ============================================================================
   Part D Curved Dashed Sparkle Path & ScrollTrigger Reveals
   ============================================================================ */

function initPartDSparklePath() {
  if (typeof gsap === 'undefined' || typeof MotionPathPlugin === 'undefined') return;
  gsap.registerPlugin(MotionPathPlugin);
  const dot = document.getElementById('sparkle-arc-dot');
  const path = document.getElementById('sparkle-arc-path');
  if (!dot || !path) return;

  gsap.to(dot, {
    duration: 9,
    repeat: -1,
    ease: 'none',
    motionPath: {
      path: '#sparkle-arc-path',
      align: '#sparkle-arc-path',
      alignOrigin: [0.5, 0.5],
    },
  });
}

function initScrollReveals() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll('.reveal-block').forEach((block) => {
    gsap.from(block.children, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: block,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  });
}

/* ============================================================================
   Scratch Card + SAVE THE DATE (.ics download) + Countdown
   ============================================================================ */

function initScratchCard() {
  const canvas = document.getElementById('scratch-canvas');
  const tapBtn = document.getElementById('tap-reveal-btn');
  const saveBtn = document.getElementById('save-date-btn');
  const scratchBox = document.getElementById('scratch-box');
  const countdownPanel = document.getElementById('countdown-panel');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const w = canvas.width;
  const h = canvas.height;
  const KEY = 'harish_nisha_velvet_revealed';
  let cleared = false;

  try {
    if (sessionStorage.getItem(KEY) === '1') cleared = true;
  } catch {}

  const reveal = (burst = true) => {
    cleared = true;
    canvas.classList.add('is-cleared');
    if (tapBtn) tapBtn.hidden = true;
    if (countdownPanel) countdownPanel.hidden = false;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {}
    if (burst) triggerScratchBurst();
  };

  if (cleared) {
    reveal(false);
  } else {
    // Gold foil with faint animated shimmer loop until cleared
    let shimmerX = -80;
    const drawFoil = () => {
      if (cleared) return;
      ctx.globalCompositeOperation = 'source-over';
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#a67c00');
      grad.addColorStop(0.35, '#e9cf7a');
      grad.addColorStop(0.55, '#fff4cf');
      grad.addColorStop(0.85, '#c99e32');
      grad.addColorStop(1, '#8b6508');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Shimmer band
      const sGrad = ctx.createLinearGradient(shimmerX, 0, shimmerX + 70, 0);
      sGrad.addColorStop(0, 'rgba(255,255,255,0)');
      sGrad.addColorStop(0.5, 'rgba(255,255,255,0.42)');
      sGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#3b240b';
      ctx.font = '600 11px "Montserrat", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SCRATCH TO REVEAL THE DATE', w / 2, h / 2);

      shimmerX = shimmerX > w + 80 ? -80 : shimmerX + 3;
    };
    drawFoil();

    let scratching = false;
    let lastCheck = 0;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * w,
        y: ((e.clientY - r.top) / r.height) * h,
      };
    };

    const brush = (pos) => {
      if (cleared) return;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
      ctx.fill();

      const now = performance.now();
      if (now - lastCheck > 120) {
        lastCheck = now;
        const pixels = ctx.getImageData(0, 0, w, h).data;
        let tp = 0;
        const step = 16;
        for (let i = 3; i < pixels.length; i += step) {
          if (pixels[i] < 128) tp++;
        }
        if (tp / (pixels.length / step) >= 0.5) reveal(true);
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      brush(getPos(e));
    });
    canvas.addEventListener('pointermove', (e) => {
      if (scratching) brush(getPos(e));
    });
    const stop = () => {
      scratching = false;
    };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);

    if (tapBtn) tapBtn.addEventListener('click', () => reveal(true));
  }

  // SAVE THE DATE button: pulses scratch box if locked; downloads .ics if revealed
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      if (!cleared) {
        scratchBox?.classList.remove('is-attention');
        void scratchBox?.offsetWidth;
        scratchBox?.classList.add('is-attention');
        return;
      }
      downloadCalendarICS();
    });
  }
}

function downloadCalendarICS() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Harish & Nisha Wedding//EN',
    'BEGIN:VEVENT',
    'UID:harish-nisha-wedding-2026@wedding',
    'DTSTAMP:20260101T000000Z',
    'DTSTART:20261225T030000Z',
    'DTEND:20261225T073000Z',
    'SUMMARY:Harish & Nisha Wedding Ceremony (08:30 AM IST)',
    'LOCATION:Sree Krishna Kalyana Mandapam, Guruvayur, Thrissur, Kerala 680101',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:harish-nisha-reception-2026@wedding',
    'DTSTAMP:20260101T000000Z',
    'DTSTART:20261227T133000Z',
    'DTEND:20261227T170000Z',
    'SUMMARY:Harish & Nisha Wedding Reception (7:00 PM IST)',
    'LOCATION:Sree Krishna Kalyana Mandapam, Guruvayur, Thrissur, Kerala 680101',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Harish-Nisha-Wedding.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function triggerScratchBurst() {
  const c = document.getElementById('scratch-burst');
  if (!c) return;
  const ctx = c.getContext('2d');
  const sparks = Array.from({ length: 30 }, () => ({
    x: c.width / 2,
    y: c.height / 2,
    vx: (Math.random() - 0.5) * 7,
    vy: (Math.random() - 0.5) * 5,
    r: Math.random() * 2.4 + 1,
    life: 1,
  }));

  function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    let alive = false;
    sparks.forEach((s) => {
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.032;
      if (s.life > 0) {
        alive = true;
        ctx.fillStyle = `rgba(255, 229, 138, ${s.life.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    if (alive) requestAnimationFrame(tick);
  }
  tick();
}

/* ============================================================================
   Countdown (25 Dec 2026, 08:30 IST) & RSVP
   ============================================================================ */

function initCountdown() {
  const target = new Date(CONTENT.countdownTargetIST).getTime();
  const grid = document.getElementById('countdown-grid');
  const done = document.getElementById('countdown-done');
  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-mins');
  const sEl = document.getElementById('cd-secs');

  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      if (grid) grid.hidden = true;
      if (done) done.hidden = false;
      return false;
    }
    if (dEl) dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    if (hEl) hEl.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    if (mEl) mEl.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    if (sEl) sEl.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    return true;
  };

  if (tick()) {
    const id = setInterval(() => {
      if (!tick()) clearInterval(id);
    }, 1000);
  }
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && typeof val === 'string') el.textContent = val;
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
