/**
 * Gentle Music Box & Soft Sound Effects Engine
 * - Plays a dreamy handmade lavender lullaby via Web Audio API out of the box!
 * - ALSO checks if you dropped your own file at `assets/bg-music.mp3`
 *   in VS Code — if present, plays that seamlessly instead.
 * - Includes soft cute SFX: countdown tick, envelope chime, pillow bonk, Krishna flute shimmer.
 */

(function (global) {
  let audioCtx = null;
  let musicPlaying = false;
  let melodyTimer = null;
  let stepIndex = 0;
  let customBgAudio = null;
  let usingCustomBg = false;

  // Soft music-box melody in F major / D minor (soothing, romantic, nostalgic)
  const NOTES = [
    523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 698.46,
    523.25, 659.25, 783.99, 1046.50, 987.77, 783.99, 659.25, 587.33,
    440.00, 523.25, 659.25, 783.99, 698.46, 659.25, 523.25, 493.88,
    523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 523.25, 0
  ];

  function ensureCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playMusicBoxNote(freq, dur = 1.4, vol = 0.045) {
    if (!freq) return;
    const ctx = ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(vol * 0.2, now);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.55);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harm.start(now);
    osc.stop(now + dur + 0.05);
    harm.stop(now + dur + 0.05);
  }

  function tryCustomBackgroundMusic() {
    return new Promise((resolve) => {
      const audio = new Audio('assets/bg-music.mp3');
      audio.loop = true;
      audio.volume = 0.36;
      audio.addEventListener('canplaythrough', () => {
        customBgAudio = audio;
        usingCustomBg = true;
        resolve(true);
      }, { once: true });
      audio.addEventListener('error', () => {
        resolve(false);
      }, { once: true });
      audio.load();
    });
  }

  let customCheckDone = false;

  async function startMusic() {
    if (musicPlaying) return;
    musicPlaying = true;
    updateToggleUI();

    if (!customCheckDone) {
      customCheckDone = true;
      await tryCustomBackgroundMusic();
    }
    if (!musicPlaying) return;

    if (usingCustomBg && customBgAudio) {
      customBgAudio.play().catch(() => {
        // Fallback to Web Audio melody if blocked
        startSynthLoop();
      });
    } else {
      startSynthLoop();
    }
  }

  function startSynthLoop() {
    stopSynthLoop();
    ensureCtx();
    const tick = () => {
      if (!musicPlaying) return;
      playMusicBoxNote(NOTES[stepIndex % NOTES.length], 1.65, 0.045);
      // gentle warm bass pedal every 4 notes
      if (stepIndex % 4 === 0) {
        const bassNotes = [261.63, 293.66, 220.00, 261.63];
        const b = bassNotes[Math.floor((stepIndex % 32) / 8)];
        playMusicBoxNote(b, 2.8, 0.025);
      }
      stepIndex++;
    };
    tick();
    melodyTimer = setInterval(tick, 700);
  }

  function stopSynthLoop() {
    if (melodyTimer) {
      clearInterval(melodyTimer);
      melodyTimer = null;
    }
  }

  function pauseMusic() {
    musicPlaying = false;
    stopSynthLoop();
    if (customBgAudio) {
      customBgAudio.pause();
    }
    updateToggleUI();
  }

  function toggleMusic() {
    if (musicPlaying) pauseMusic();
    else startMusic();
  }

  function pauseForVoiceNote() {
    if (customBgAudio && !customBgAudio.paused) customBgAudio.volume = 0.08;
  }

  function resumeFromVoiceNote() {
    if (customBgAudio && !customBgAudio.paused) customBgAudio.volume = 0.36;
  }

  function updateToggleUI() {
    const btn = document.getElementById('musicToggle');
    if (!btn) return;
    btn.classList.toggle('is-playing', musicPlaying);
    const label = btn.querySelector('.music-label');
    if (label) label.textContent = musicPlaying ? 'Music On' : 'Play Music';
    btn.setAttribute('aria-pressed', String(musicPlaying));
  }

  // Cute SFX: soft pillow bonk
  function playBonk() {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.14);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Cute SFX: countdown soft bell
  function playTick(num) {
    const map = { 3: 523.25, 2: 659.25, 1: 783.99 };
    playMusicBoxNote(map[num] || 587.33, 0.55, 0.09);
  }

  // Cute SFX: letter open shimmer
  function playOpenChime() {
    [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((n, idx) => {
      setTimeout(() => playMusicBoxNote(n, 1.3, 0.065), idx * 95);
    });
  }

  // Gentle bansuri-style harmonic shimmer on Page 10 (Lord Krishna Ji blessing)
  function playFluteShimmer() {
    [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66].forEach((n, idx) => {
      setTimeout(() => playMusicBoxNote(n, 2.2, 0.045), idx * 190);
    });
  }

  global.LavenderAudio = {
    startMusic,
    pauseMusic,
    toggleMusic,
    pauseForVoiceNote,
    resumeFromVoiceNote,
    playBonk,
    playTick,
    playOpenChime,
    playFluteShimmer,
    isPlaying: () => musicPlaying
  };
})(window);
