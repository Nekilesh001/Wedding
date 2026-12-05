/**
 * ============================================================================
 * Guruvayur Temple Wedding Invitation — Content & Logic
 * All copy, dates, venues, and endpoints live in CONTENT & RSVP_ENDPOINT below.
 * ============================================================================
 */

const RSVP_ENDPOINT = '';

const CONTENT = {
  sealMonogram: 'N H',
  envelopeHeading: "You're Invited",
  envelopeTapHint: 'TAP THE SEAL TO OPEN',

  invocationMalayalam: 'ഓം നമോ നാരായണായ',
  invocationSanskrit:
    'कृष्णाय वासुदेवाय हरये परमात्मने ।\nप्रणतः क्लेशनाशाय गोविन्दाय नमो नमः ॥',

  inviteLead:
    'Together with our families, we warmly invite you to join us in celebrating the sacred union of',

  bride: {
    name: 'Nisha',
    parents: 'DAUGHTER OF MR. RAJAN MENON & MRS. LATHA MENON',
  },
  groom: {
    name: 'Harish',
    parents: 'SON OF MR. SURESH NAIR & MRS. GEETHA NAIR',
  },

  eventsHeading: 'Wedding Events',
  events: [
    {
      title: 'Reception',
      dateLabel: '13 MARCH 2027',
      iconClass: 'fa-solid fa-music',
      schedule: [
        { time: '5:00 PM', label: 'Mehendi' },
        { time: '7:00 PM', label: 'Sangeet' },
        { time: '8:30 PM', label: 'Dinner' },
      ],
      venueName: 'The Lotus Hall',
      venueAddress: 'Guruvayur, Thrissur, Kerala 680101',
      mapUrl: 'https://maps.google.com',
    },
    {
      title: 'Marriage',
      dateLabel: '14 MARCH 2027',
      iconClass: 'fa-solid fa-om',
      schedule: [
        { time: '6:30 AM', label: 'Temple Darshan' },
        { time: '8:30 AM', label: 'Muhurtham (Thaalikettu)' },
        { time: '10:00 AM', label: 'Wedding Sadya' },
        { time: '12:30 PM', label: 'Vidaayal' },
      ],
      venueName: 'Sree Krishna Kalyana Mandapam',
      venueAddress: 'Guruvayur, Thrissur, Kerala 680101',
      mapUrl: 'https://maps.google.com',
    },
  ],

  noteHeading: 'A Note From The Bride & Groom',
  coupleNote:
    '"Your presence will make our celebration truly special. Join us as we begin this beautiful new chapter together with love, laughter and the blessings of Guruvayurappan."',
  coupleSign: '- Nisha & Harish',

  rsvp: {
    title: 'RSVP',
    deadline: 'KINDLY RESPOND BY 10 FEBRUARY 2027',
    arrivalDates: ['12th Mar', '13th Mar', '14th Mar'],
    events: [
      {
        value: 'Pre-Wedding Celebrations (13 Mar)',
        label: 'Pre-Wedding Celebrations (13 Mar, 5:00 PM onwards)',
      },
      {
        value: 'Wedding Ceremony (14 Mar)',
        label: 'Wedding Ceremony (14 Mar, 8:30 AM onwards)',
      },
    ],
    successMessage:
      'Your RSVP has been received! We look forward to celebrating with you in Guruvayur.',
  },

  countdown: {
    heading: 'THE CELEBRATION BEGINS IN',
    targetIsoIST: '2027-03-14T08:30:00+05:30',
    completedText: 'Today is the day',
  },

  dressCode: 'Traditional Kerala attire: kasavu mundu, set-mundu or kasavu saree',
  closingLine: 'WE CANNOT WAIT TO CELEBRATE WITH YOU.',
  whatsappText:
    'You are warmly invited to the wedding of Nisha & Harish on 14 March 2027 at Guruvayur, Kerala! ',
};

/* ============================================================================
   DOM Population & Initialization
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  populateContent();
  attachPlaceholderFallbacks();
  setupScratchCards();
  setupRevealObserver();
  setupAudioControls();
  createPetals();
  setupEnvelopeGate(prefersReducedMotion);
  setupCountdown();
  setupRsvpForm();

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    setupParallaxAndFeathers();
  } else {
    setupFallbackScrollFan();
  }
});

function populateContent() {
  setText('seal-monogram', CONTENT.sealMonogram);
  setText('envelope-heading', CONTENT.envelopeHeading);
  setText('envelope-tap-hint', CONTENT.envelopeTapHint);

  setText('hero-invocation', CONTENT.invocationMalayalam);
  setText('invite-lead', CONTENT.inviteLead);
  setText('bride-name', CONTENT.bride.name);
  setText('bride-parents', CONTENT.bride.parents);
  setText('groom-name', CONTENT.groom.name);
  setText('groom-parents', CONTENT.groom.parents);

  setText('sanskrit-shloka', CONTENT.invocationSanskrit);
  setText('events-heading', CONTENT.eventsHeading);

  // Render Unified Krishna-Radha Parchment Events Card with Scratch-to-Reveal Dates
  const eventsGrid = document.getElementById('events-grid');
  if (eventsGrid) {
    eventsGrid.innerHTML = `
      <article class="events-parchment-card reveal-item">
        <div class="events-parchment-body">
          ${CONTENT.events
            .map(
              (ev, idx) => `
            <div class="event-detail-block">
              <div class="event-detail-header">
                <div class="event-icon-circle" aria-hidden="true">
                  <i class="${ev.iconClass}"></i>
                </div>
                <h3 class="event-card-title">${escapeHtml(ev.title)}</h3>
              </div>

              <div class="scratch-date-wrap" aria-label="Scratch to reveal ${escapeHtml(ev.title)} date">
                <span class="scratch-date-text">${escapeHtml(ev.dateLabel)}</span>
                <canvas class="scratch-canvas" data-scratch-id="${idx}" width="220" height="44"></canvas>
              </div>

              <ul class="event-schedule-list">
                ${ev.schedule
                  .map(
                    (item) => `
                  <li class="event-schedule-row">
                    <span class="event-time">${escapeHtml(item.time)}</span>
                    <span class="event-label">${escapeHtml(item.label)}</span>
                  </li>`
                  )
                  .join('')}
              </ul>

              <div class="event-venue-row">
                <div>
                  <h4 class="event-venue-name">${escapeHtml(ev.venueName)}</h4>
                  <p class="event-venue-addr">${escapeHtml(ev.venueAddress).replace(/\n/g, '<br />')}</p>
                </div>
                <a
                  href="${escapeHtml(ev.mapUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-location"
                >
                  <span>VIEW LOCATION</span>
                  <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                </a>
              </div>
            </div>
            ${idx < CONTENT.events.length - 1 ? '<div class="events-parchment-divider" aria-hidden="true"></div>' : ''}`
            )
            .join('')}
        </div>
      </article>`;
  }

  setText('note-heading', CONTENT.noteHeading);
  setText('couple-note-text', CONTENT.coupleNote);
  setText('couple-note-sign', CONTENT.coupleSign);

  setText('rsvp-title', CONTENT.rsvp.title);
  setText('rsvp-deadline', CONTENT.rsvp.deadline);
  setText('rsvp-success-msg', CONTENT.rsvp.successMessage);

  // Populate Arrival Dates
  const arrivalSelect = document.getElementById('rsvp-arrival');
  if (arrivalSelect) {
    CONTENT.rsvp.arrivalDates.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = d;
      arrivalSelect.appendChild(opt);
    });
  }

  // Populate RSVP Event Checkboxes
  const eventsList = document.getElementById('rsvp-events-list');
  if (eventsList) {
    eventsList.innerHTML = CONTENT.rsvp.events
      .map(
        (ev, idx) => `
      <label class="checkbox-item" for="rsvp-ev-${idx}">
        <input type="checkbox" id="rsvp-ev-${idx}" name="events" value="${escapeHtml(ev.value)}" />
        <span>${escapeHtml(ev.label)}</span>
      </label>`
      )
      .join('');
  }

  // Populate Venue Cards
  const venueList = document.getElementById('venue-cards-list');
  if (venueList) {
    venueList.innerHTML = CONTENT.events
      .map(
        (ev) => `
      <div class="venue-card reveal-item">
        <div class="venue-pin-icon" aria-hidden="true">
          <i class="fa-solid fa-map-location-dot"></i>
        </div>
        <h3 class="venue-card-name">${escapeHtml(ev.venueName)}</h3>
        <p class="venue-card-addr">${escapeHtml(ev.venueAddress).replace(/\n/g, '<br />')}</p>
        <a
          href="${escapeHtml(ev.mapUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-open-map"
        >
          <span>OPEN MAP</span>
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
      </div>`
      )
      .join('');
  }

  setText('countdown-heading', CONTENT.countdown.heading);
  setText('countdown-complete', CONTENT.countdown.completedText);
  setText('dress-code-text', CONTENT.dressCode);
  setText('footer-closing-line', CONTENT.closingLine);
  setText('footer-bride', CONTENT.bride.name.split(' ')[0]);
  setText('footer-groom', CONTENT.groom.name.split(' ')[0]);

  const waBtn = document.getElementById('whatsapp-share-btn');
  if (waBtn) {
    const shareUrl = window.location.href;
    waBtn.href = `https://wa.me/?text=${encodeURIComponent(CONTENT.whatsappText + shareUrl)}`;
  }
}

/* ============================================================================
   Missing Image Labeled Placeholder Fallback
   ============================================================================ */

function attachPlaceholderFallbacks() {
  const imgs = document.querySelectorAll('img[data-placeholder-label]');
  imgs.forEach((img) => {
    const replaceWithBox = () => {
      if (img.dataset.replaced === '1') return;
      img.dataset.replaced = '1';
      const box = document.createElement('div');
      box.className = 'img-placeholder-box';
      box.textContent = img.dataset.placeholderLabel || 'IMAGE: placeholder';
      img.replaceWith(box);
    };

    img.addEventListener('error', replaceWithBox);
    if (img.complete && img.naturalWidth === 0) {
      replaceWithBox();
    }
  });
}

/* ============================================================================
   Envelope Gate & Scroll Lock
   ============================================================================ */

function setupEnvelopeGate(prefersReducedMotion) {
  const wrapper = document.getElementById('envelope-wrapper');
  const sealBtn = document.getElementById('seal-button');
  if (!wrapper || !sealBtn) return;

  // Lock scroll initially
  document.documentElement.classList.add('scroll-locked');
  document.body.classList.add('scroll-locked');

  let opened = false;
  sealBtn.addEventListener('click', () => {
    if (opened) return;
    opened = true;

    startBackgroundMusic();

    wrapper.classList.add('is-opening');

    setTimeout(() => {
      wrapper.classList.add('is-zooming');
    }, 600);

    setTimeout(() => {
      startPetalFall();
    }, 800);

    setTimeout(() => {
      wrapper.classList.add('is-gone');
      unlockScroll();
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }, 2200);
  });
}

function unlockScroll() {
  document.documentElement.classList.remove('scroll-locked');
  document.body.classList.remove('scroll-locked');
}

/* ============================================================================
   Background Music & Mute Control (Graceful when bhajan.mp3 is missing)
   ============================================================================ */

let isMutedState = false;
let audioAvailable = true;

function setupAudioControls() {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  if (!audio || !btn) return;

  audio.addEventListener('error', () => {
    audioAvailable = false;
  });

  const source = audio.querySelector('source');
  if (source) {
    source.addEventListener('error', () => {
      audioAvailable = false;
    });
  }

  btn.addEventListener('click', () => {
    isMutedState = !isMutedState;
    btn.setAttribute('aria-pressed', String(isMutedState));
    updateMusicIcons(isMutedState);

    if (!audioAvailable) return;

    if (isMutedState) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        // Silently ignore missing file or browser policy error
      });
    }
  });
}

function startBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio || !audioAvailable || isMutedState) return;
  audio.play().catch(() => {
    // Missing audio file or autoplay restriction — fail silently
  });
}

function updateMusicIcons(muted) {
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  if (!iconPlay || !iconPause) return;

  if (muted) {
    iconPlay.classList.remove('icon-hidden');
    iconPause.classList.add('icon-hidden');
  } else {
    iconPlay.classList.add('icon-hidden');
    iconPause.classList.remove('icon-hidden');
  }
}

/* ============================================================================
   Falling Petals (Pink Rose + White Jasmine)
   ============================================================================ */

function createPetals() {
  const petalContainer = document.getElementById('petal-container');
  if (!petalContainer) return;

  // Mix of cherry-blossom pink gradients and white Kerala jasmine petals
  const palette = [
    { bg: 'linear-gradient(135deg, #ffd1dc 0%, #ff9ebb 100%)', jasmine: false },
    { bg: 'linear-gradient(135deg, #ffb7c5 0%, #f78ca2 100%)', jasmine: false },
    { bg: 'linear-gradient(135deg, #ffe0e9 0%, #fbcce7 100%)', jasmine: false },
    { bg: 'linear-gradient(135deg, #ffffff 0%, #f5efe0 100%)', jasmine: true },
    { bg: 'linear-gradient(135deg, #fdfcf7 0%, #efe6d0 100%)', jasmine: true },
  ];

  for (let i = 0; i < 45; i++) {
    const petal = document.createElement('div');
    const choice = palette[Math.floor(Math.random() * palette.length)];
    petal.className = choice.jasmine ? 'petal petal--jasmine' : 'petal';

    const width = choice.jasmine ? Math.random() * 7 + 9 : Math.random() * 10 + 11;
    const height = width * (0.72 + Math.random() * 0.25);
    const left = Math.random() * 100;
    const animDur = Math.random() * 5 + 7;
    const swayDur = Math.random() * 2 + 3;
    // Negative delay distributes petals across the viewport immediately on reveal
    const delay = -(Math.random() * animDur);

    petal.style.width = `${width.toFixed(1)}px`;
    petal.style.height = `${height.toFixed(1)}px`;
    petal.style.left = `${left.toFixed(2)}%`;
    petal.style.background = choice.bg;
    petal.style.top = '-8%';
    petal.dataset.animDur = animDur.toFixed(2);
    petal.dataset.swayDur = swayDur.toFixed(2);
    petal.dataset.animDelay = delay.toFixed(2);
    petalContainer.appendChild(petal);
  }
}

function startPetalFall() {
  const petalContainer = document.getElementById('petal-container');
  if (!petalContainer) return;

  const petals = petalContainer.querySelectorAll('.petal');
  petals.forEach((p) => {
    p.style.animation = `fall ${p.dataset.animDur}s linear ${p.dataset.animDelay}s infinite, sway ${p.dataset.swayDur}s ease-in-out ${p.dataset.animDelay}s infinite alternate`;
  });
  petalContainer.style.opacity = '1';
}

/* ============================================================================
   GSAP ScrollTrigger Parallax & 40-Feather Peacock Fan (~160 deg)
   ============================================================================ */

function setupParallaxAndFeathers() {
  gsap.fromTo(
    '#hero-temple-wrap',
    { yPercent: 0, scale: 1 },
    {
      yPercent: -16,
      scale: 1.03,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    }
  );

  gsap.to('#carriage-parallax-trigger', {
    yPercent: 15,
    ease: 'none',
    scrollTrigger: {
      trigger: '#carriage-parallax-trigger',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.to('#parallax-elephant-wrapper', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '#elephant-parallax-trigger',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Krishna-Radha centered on section seam (-50% base) with subtle zoom & drift
  gsap.fromTo(
    '#parallax-shiv-parvati',
    { yPercent: -50, scale: 1 },
    {
      yPercent: -42,
      scale: 1.12,
      ease: 'none',
      scrollTrigger: {
        trigger: '#shiv-parvati-parallax-trigger',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    }
  );

  // Lotus centered on section seam (-50% base) with zoom & rotate
  gsap.fromTo(
    '#parallax-lotus',
    { yPercent: -50, scale: 1, rotation: 0 },
    {
      yPercent: -30,
      scale: 1.2,
      rotation: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: '#lotus-parallax-trigger',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    }
  );

  const featherContainer = document.getElementById('feathers');
  if (!featherContainer) return;

  const totalFeathers = 40;
  const spreadDeg = 180;
  const featherSrc = 'assets/images/feather.png';

  for (let i = 0; i < totalFeathers; i++) {
    const feather = document.createElement('img');
    feather.src = featherSrc;
    feather.alt = '';
    feather.className = 'peacock-feather';
    feather.addEventListener('error', () => {
      feather.style.display = 'none';
    });
    featherContainer.appendChild(feather);

    const normalized = (i - (totalFeathers - 1) / 2) / ((totalFeathers - 1) / 2);
    const scaleVal = 1 - Math.abs(normalized) * 0.22;
    gsap.set(feather, {
      xPercent: -50,
      scale: scaleVal,
      rotation: 0,
      opacity: 0,
      y: 30,
      transformOrigin: 'bottom center',
    });
  }

  const feathers = gsap.utils.toArray('.peacock-feather');
  const peacockTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#peacock-section',
      start: 'top 82%',
      end: 'top 15%',
      scrub: 1,
    },
  });

  // Phase 1: feathers appear upright behind the peacock (0 deg)
  peacockTl.to(feathers, { opacity: 1, y: 0, duration: 0.2, ease: 'power1.out' }, 0);
  // Phase 2: all 40 feathers gradually fan out as the user scrolls down
  feathers.forEach((feather, i) => {
    const angle = ((i / (totalFeathers - 1)) - 0.5) * spreadDeg;
    peacockTl.to(feather, { rotation: angle, duration: 0.85, ease: 'power1.inOut' }, 0.15);
  });
}

function setupFallbackScrollFan() {
  const section = document.getElementById('peacock-section');
  const featherContainer = document.getElementById('feathers');
  if (!section || !featherContainer) return;

  const totalFeathers = 40;
  const spreadDeg = 180;
  const feathers = [];

  for (let i = 0; i < totalFeathers; i++) {
    const feather = document.createElement('img');
    feather.src = 'assets/images/feather.png';
    feather.alt = '';
    feather.className = 'peacock-feather';
    feather.addEventListener('error', () => {
      feather.style.display = 'none';
    });
    const normalized = (i - (totalFeathers - 1) / 2) / ((totalFeathers - 1) / 2);
    const scaleVal = 1 - Math.abs(normalized) * 0.22;
    const targetAngle = ((i / (totalFeathers - 1)) - 0.5) * spreadDeg;
    featherContainer.appendChild(feather);
    feathers.push({ el: feather, scaleVal, targetAngle });
  }

  const update = () => {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 844;
    const startY = vh * 0.85;
    const endY = vh * 0.15;
    const raw = (startY - rect.top) / (startY - endY);
    const progress = Math.max(0, Math.min(1, raw));

    const fadeProgress = Math.min(1, progress / 0.22);
    const fanProgress = progress <= 0.15 ? 0 : Math.min(1, (progress - 0.15) / 0.85);

    feathers.forEach(({ el, scaleVal, targetAngle }) => {
      const angle = targetAngle * fanProgress;
      const yOffset = 30 * (1 - fadeProgress);
      el.style.opacity = fadeProgress.toFixed(3);
      el.style.transform = `translateX(-50%) translateY(${yOffset.toFixed(1)}px) scale(${scaleVal.toFixed(3)}) rotate(${angle.toFixed(2)}deg)`;
    });
  };

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
      }
    },
    { passive: true }
  );
  update();
}

/* ============================================================================
   Reveal-on-Scroll Observer
   ============================================================================ */

function setupScratchCards() {
  const canvases = document.querySelectorAll('.scratch-canvas');
  canvases.forEach((canvas) => {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Paint metallic gold foil overlay
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#a67c00');
    grad.addColorStop(0.35, '#d4af37');
    grad.addColorStop(0.55, '#fcf6ba');
    grad.addColorStop(0.8, '#bf953f');
    grad.addColorStop(1, '#8b6508');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle shimmer specks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.5 + 0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Prompt label
    ctx.fillStyle = '#5c3317';
    ctx.font = '700 11px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH TO REVEAL DATE', w / 2, h / 2);

    let scratching = false;
    let revealed = false;

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * w,
        y: ((clientY - rect.top) / rect.height) * h,
      };
    };

    const scratchAt = (pos) => {
      if (revealed) return;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 18, 0, Math.PI * 2);
      ctx.fill();
    };

    const checkRevealed = () => {
      if (revealed) return;
      const pixels = ctx.getImageData(0, 0, w, h).data;
      let transparent = 0;
      const total = pixels.length / 4;
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] < 128) transparent++;
      }
      if (transparent / (total / 4) >= 0.42) {
        revealed = true;
        canvas.classList.add('is-revealed');
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(getPos(e));
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!scratching) return;
      scratchAt(getPos(e));
    });

    const endScratch = () => {
      if (!scratching) return;
      scratching = false;
      checkRevealed();
    };

    canvas.addEventListener('pointerup', endScratch);
    canvas.addEventListener('pointercancel', endScratch);
  });
}

function setupRevealObserver() {
  const items = document.querySelectorAll('.reveal-item');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ============================================================================
   Countdown Timer (IST / Asia/Kolkata)
   ============================================================================ */

function setupCountdown() {
  const targetMs = new Date(CONTENT.countdown.targetIsoIST).getTime();
  const grid = document.getElementById('countdown-grid');
  const completeEl = document.getElementById('countdown-complete');

  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');

  const tick = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (grid) grid.hidden = true;
      if (completeEl) completeEl.hidden = false;
      return false;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
    return true;
  };

  if (tick()) {
    const timer = setInterval(() => {
      if (!tick()) clearInterval(timer);
    }, 1000);
  }
}

/* ============================================================================
   RSVP Form Validation & Submission
   ============================================================================ */

function setupRsvpForm() {
  const form = document.getElementById('rsvp-form');
  const errorEl = document.getElementById('rsvp-error');
  const submitBtn = document.getElementById('rsvp-submit-btn');
  const successBox = document.getElementById('rsvp-success');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }

    const name = form.querySelector('#rsvp-name').value.trim();
    const guests = form.querySelector('#rsvp-guests').value;
    const arrivalDate = form.querySelector('#rsvp-arrival').value;
    const checkedEvents = Array.from(form.querySelectorAll('input[name="events"]:checked')).map(
      (cb) => cb.value
    );
    const dietary = form.querySelector('#rsvp-dietary').value.trim();
    const message = form.querySelector('#rsvp-message').value.trim();

    if (!name) {
      return showFormError('Please enter your full name.');
    }
    if (!guests) {
      return showFormError('Please select the number of attendees.');
    }
    if (!arrivalDate) {
      return showFormError('Please select your arrival date.');
    }
    if (checkedEvents.length === 0) {
      return showFormError('Please select at least one event you will attend.');
    }

    const payload = {
      name,
      guests,
      arrivalDate,
      events: checkedEvents.join(', '),
      dietary,
      message,
      submittedAt: new Date().toISOString(),
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'SENDING...';
    }

    try {
      if (RSVP_ENDPOINT) {
        const res = await fetch(RSVP_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Submission failed');
      } else {
        // Simulate network latency when RSVP_ENDPOINT is not configured yet
        await new Promise((r) => setTimeout(r, 450));
      }

      form.hidden = true;
      if (successBox) successBox.hidden = false;
    } catch {
      showFormError('Could not send your RSVP right now. Please try again.');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'SEND RSVP';
      }
    }
  });

  function showFormError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }
}

/* ============================================================================
   Utilities
   ============================================================================ */

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && typeof value === 'string') {
    el.textContent = value;
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
