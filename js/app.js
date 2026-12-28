/**
 * Main interactive controller for Ashu's 10-page handmade birthday website
 */

(function () {
  const TOTAL_PAGES = 10;
  let currentPage = 1;
  let letterOpened = false;
  let countdownRunning = false;
  let leaveAttempts = 0;

  const LEAVE_LINES = [
    'Hey!! No leaving allowed! Tap Open 😠💗',
    'Ouch! Bear says stop pressing Leave!! 🧸',
    'Seriously Ashu?! Not today, tap Open 😌💜'
  ];

  function qs(sel) { return document.querySelector(sel); }
  function qsa(sel) { return Array.from(document.querySelectorAll(sel)); }

  function initTeddies() {
    qsa('.teddy-slot').forEach((slot) => {
      const mood = slot.dataset.mood || 'cover';
      const rendered = window.TeddyArt.renderTeddyPair(mood, { large: mood === 'gift' });
      slot.innerHTML = rendered.svg;
    });
  }

  function buildNavDots() {
    const dotsWrap = qs('#navDots');
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (let i = 1; i <= TOTAL_PAGES; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'nav-dot' + (i === 1 ? ' is-active' : '');
      dot.setAttribute('aria-label', `Go to page ${i}`);
      dot.addEventListener('click', () => {
        if (!letterOpened && i > 1) return;
        goToPage(i);
      });
      dotsWrap.appendChild(dot);
    }
  }

  function updateNavUI() {
    const indicator = qs('#pageIndicator');
    if (indicator) indicator.textContent = `Page ${currentPage} of ${TOTAL_PAGES}`;

    const nav = qs('#pageNav');
    if (nav) nav.classList.toggle('is-hidden', currentPage === 1 && !letterOpened);

    const btnPrev = qs('#btnPrev');
    const btnNext = qs('#btnNext');
    if (btnPrev) btnPrev.disabled = currentPage <= 1;
    if (btnNext) btnNext.disabled = currentPage >= TOTAL_PAGES;

    qsa('.nav-dot').forEach((d, idx) => {
      d.classList.toggle('is-active', idx + 1 === currentPage);
    });
  }

  function goToPage(pageNum) {
    if (pageNum < 1 || pageNum > TOTAL_PAGES) return;

    currentPage = pageNum;
    qsa('.page').forEach((p) => {
      const n = Number(p.dataset.page);
      p.classList.toggle('is-active', n === currentPage);
      if (n === currentPage) p.scrollTop = 0;
    });

    updateNavUI();

    if (currentPage === 6) {
      window.FlowerShower.burstShower(20);
    }
    if (currentPage === 10) {
      window.LavenderAudio.playFluteShimmer();
      window.FlowerShower.burstShower(36);
    }
  }

  /* ==================== COVER: LEAVE (BONK) & OPEN (3s COUNTDOWN) ==================== */
  function setupCoverActions() {
    const btnLeave = qs('#btnLeaveLetter');
    const btnOpen = qs('#btnOpenLetter');
    const coverSlot = qs('#teddyCoverSlot');
    const speech = qs('#leaveSpeech');
    const envelope = qs('#mailEnvelope');
    const overlay = qs('#countdownOverlay');
    const numEl = qs('#countdownNum');
    const actions = qs('#coverActions');

    if (btnLeave) {
      btnLeave.addEventListener('click', () => {
        if (countdownRunning) return;
        window.LavenderAudio.playBonk();
        const bonk = window.TeddyArt.renderTeddyPair('bonk');
        if (coverSlot) {
          coverSlot.innerHTML = bonk.svg;
          coverSlot.dataset.mood = 'bonk';
        }
        if (speech) {
          speech.textContent = LEAVE_LINES[leaveAttempts % LEAVE_LINES.length];
          speech.hidden = false;
        }
        leaveAttempts++;

        // Shake Leave button playfully
        btnLeave.style.transform = `translateX(${leaveAttempts % 2 === 0 ? 10 : -10}px) rotate(${leaveAttempts % 2 === 0 ? 4 : -4}deg)`;
        setTimeout(() => { btnLeave.style.transform = ''; }, 300);

        // Return bears to waving cover expression after a couple seconds
        clearTimeout(btnLeave._restoreTimer);
        btnLeave._restoreTimer = setTimeout(() => {
          if (!countdownRunning && coverSlot && currentPage === 1) {
            coverSlot.innerHTML = window.TeddyArt.renderTeddyPair('cover').svg;
          }
        }, 2800);
      });
    }

    if (btnOpen) {
      btnOpen.addEventListener('click', () => {
        if (countdownRunning) return;
        countdownRunning = true;
        if (speech) speech.hidden = true;
        if (actions) actions.style.opacity = '0.4';
        if (btnOpen) btnOpen.disabled = true;
        if (btnLeave) btnLeave.disabled = true;
        if (coverSlot) coverSlot.innerHTML = window.TeddyArt.renderTeddyPair('celebrate').svg;

        // Start gentle background music on first user gesture
        window.LavenderAudio.startMusic();

        let count = 3;
        if (overlay) overlay.hidden = false;
        if (numEl) numEl.textContent = String(count);
        window.LavenderAudio.playTick(count);

        const timer = setInterval(() => {
          count--;
          if (count > 0) {
            if (numEl) numEl.textContent = String(count);
            window.LavenderAudio.playTick(count);
          } else {
            clearInterval(timer);
            if (overlay) overlay.hidden = true;
            if (envelope) envelope.classList.add('is-opening');
            window.LavenderAudio.playOpenChime();
            // Lush Lily & Tulip flower shower begins!
            window.FlowerShower.burstShower(72);
            window.FlowerShower.startAmbientPetals();

            setTimeout(() => {
              letterOpened = true;
              countdownRunning = false;
              goToPage(2);
            }, 1350);
          }
        }, 1000);
      });
    }
  }

  /* ==================== PAGE 3: DEKHENGE INTERACTION ==================== */
  function setupDekhenge() {
    const btn = qs('#btnAskPic');
    const reply = qs('#dekhengeReply');
    const lines = [
      '“Dekhenge 😌”',
      '“Hmm… dekhenge! 😂”',
      '“Abhi nahi… dekhenge 💜”'
    ];
    let idx = 0;
    if (btn && reply) {
      btn.addEventListener('click', () => {
        reply.hidden = false;
        reply.textContent = lines[idx % lines.length];
        reply.style.animation = 'none';
        void reply.offsetWidth;
        reply.style.animation = 'popIn 0.25s cubic-bezier(0.2, 1.4, 0.4, 1)';
        idx++;
      });
    }
  }

  /* ==================== PAGE 6: TAP FOR LILIES & TULIPS ==================== */
  function setupFlowerTap() {
    const zone = qs('#flowerTapZone');
    const burstBtn = qs('#btnBloomBurst');
    if (zone) {
      zone.addEventListener('click', (e) => {
        window.FlowerShower.dropAt(e.clientX, e.clientY, 8);
      });
    }
    if (burstBtn) {
      burstBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.FlowerShower.burstShower(36);
      });
    }
  }

  /* ==================== PAGE 8: BOUQUET & WRAPPED GIFT INTERACTIONS ==================== */
  function setupGifts() {
    const bouquetBtn = qs('#btnBouquetBurst');
    const bouquetCard = qs('#bouquetCard');
    const bouquetNote = qs('#bouquetNote');
    const giftSvg = qs('#giftBoxSvg');
    const giftBtn = qs('#btnUnwrapGift');
    const giftNote = qs('#giftNote');
    const giftArt = giftSvg ? giftSvg.parentElement : null;

    const triggerBouquet = () => {
      window.FlowerShower.burstShower(34);
      window.LavenderAudio.playOpenChime();
      if (bouquetNote) {
        bouquetNote.textContent = 'Fresh lilies & tulips showered just for you, Ashu! 🌸💜';
      }
    };
    if (bouquetBtn) bouquetBtn.addEventListener('click', triggerBouquet);
    if (bouquetCard) {
      bouquetCard.querySelector('.gift-art-wrap')?.addEventListener('click', triggerBouquet);
    }

    let unwrapped = false;
    const toggleGift = () => {
      unwrapped = !unwrapped;
      if (giftSvg) giftSvg.classList.toggle('is-unwrapped', unwrapped);
      if (unwrapped) {
        window.LavenderAudio.playOpenChime();
        window.FlowerShower.burstShower(28);
        if (giftNote) {
          giftNote.textContent = 'Inside: Ferrero Rocher sweetness, endless patience for your questions & lots of smiles! 💗';
        }
        if (giftBtn) giftBtn.textContent = 'Wrap It Back 🎀';
      } else {
        if (giftNote) {
          giftNote.textContent = 'Tied with a ribbon & two Ferrero Rocher tucked beside it.';
        }
        if (giftBtn) giftBtn.textContent = 'Tap to Unwrap 🎀';
      }
    };
    if (giftBtn) giftBtn.addEventListener('click', toggleGift);
    if (giftArt) giftArt.addEventListener('click', toggleGift);
  }

  /* ==================== PAGE 9 -> PAGE 10: MAKE A WISH ==================== */
  function setupWishFlow() {
    const btn = qs('#btnSendWish');
    const input = qs('#wishInput');
    const lantern = qs('#lanternRelease');
    const lanternText = qs('#lanternText');
    const keptNote = qs('#wishKeptNote');

    if (btn) {
      btn.addEventListener('click', () => {
        const val = input ? input.value.trim() : '';
        if (lanternText) {
          lanternText.textContent = val ? 'Ashu’s Wish ✨' : 'A Silent Wish ✨';
        }
        if (keptNote) {
          keptNote.textContent = val
            ? 'Your wish just drifted up to the stars — safe, private, and blessed. 🪈✨'
            : 'Even unspoken wishes are heard — blessed with peace and grace. 🪈✨';
        }

        if (lantern) {
          lantern.hidden = false;
          lantern.classList.remove('is-rising');
          void lantern.offsetWidth;
          lantern.classList.add('is-rising');
        }
        window.LavenderAudio.playOpenChime();

        setTimeout(() => {
          goToPage(10);
          setTimeout(() => {
            if (lantern) lantern.hidden = true;
          }, 900);
        }, 1850);
      });
    }
  }

  /* ==================== FINAL PAGE & NAVIGATION ==================== */
  function setupControls() {
    const btnPrev = qs('#btnPrev');
    const btnNext = qs('#btnNext');
    const musicToggle = qs('#musicToggle');
    const btnMoreFlowers = qs('#btnMoreFlowers');
    const btnReplay = qs('#btnReplay');

    if (btnPrev) btnPrev.addEventListener('click', () => goToPage(currentPage - 1));
    if (btnNext) btnNext.addEventListener('click', () => {
      if (!letterOpened && currentPage === 1) return;
      goToPage(currentPage + 1);
    });
    if (musicToggle) musicToggle.addEventListener('click', () => window.LavenderAudio.toggleMusic());
    if (btnMoreFlowers) btnMoreFlowers.addEventListener('click', () => window.FlowerShower.burstShower(48));

    if (btnReplay) {
      btnReplay.addEventListener('click', () => {
        letterOpened = false;
        countdownRunning = false;
        const env = qs('#mailEnvelope');
        if (env) env.classList.remove('is-opening');
        const actions = qs('#coverActions');
        if (actions) actions.style.opacity = '1';
        const btnOpen = qs('#btnOpenLetter');
        const btnLeave = qs('#btnLeaveLetter');
        if (btnOpen) btnOpen.disabled = false;
        if (btnLeave) btnLeave.disabled = false;
        const speech = qs('#leaveSpeech');
        if (speech) speech.hidden = true;
        const coverSlot = qs('#teddyCoverSlot');
        if (coverSlot) coverSlot.innerHTML = window.TeddyArt.renderTeddyPair('cover').svg;
        goToPage(1);
      });
    }

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')) return;
      if (e.key === 'ArrowRight' && letterOpened) goToPage(currentPage + 1);
      if (e.key === 'ArrowLeft' && currentPage > 1) goToPage(currentPage - 1);
    });

    // Touch swipe navigation
    let touchX = 0;
    let touchY = 0;
    const stage = qs('#bookStage');
    if (stage) {
      stage.addEventListener('touchstart', (e) => {
        if (!e.touches[0]) return;
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        if (!letterOpened || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchX;
        const dy = e.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) goToPage(currentPage + 1);
          else goToPage(currentPage - 1);
        }
      }, { passive: true });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.FlowerShower.initCanvas();
    initTeddies();
    buildNavDots();
    updateNavUI();
    setupCoverActions();
    setupDekhenge();
    setupFlowerTap();
    setupGifts();
    setupWishFlow();
    setupControls();
  });
})();
