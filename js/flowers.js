/**
 * Hand-drawn Lilies & Tulips shower canvas particle system
 * Triggers a lush cascade when the mail letter opens, on Page 6 taps,
 * and on the "Shower More Flowers" button on Page 10.
 */

(function (global) {
  let canvas, ctx;
  let petals = [];
  let running = false;
  let ambientTimer = null;

  const TULIP_COLORS = ['#c492f0', '#d7b2fa', '#f8a5c6', '#f2b8d4', '#e8d4fc'];
  const LILY_COLORS = [
    { outer: '#ffd5e6', inner: '#fff3f8', stroke: '#be6a94' },
    { outer: '#f1e1ff', inner: '#fcf7ff', stroke: '#8c66b3' },
    { outer: '#ffe8ef', inner: '#ffffff', stroke: '#c77c9f' }
  ];

  function initCanvas() {
    canvas = document.getElementById('flowerCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
  }

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticle(options = {}) {
    const w = window.innerWidth;
    const typeRoll = Math.random();
    const type = options.type || (typeRoll < 0.42 ? 'lily' : typeRoll < 0.8 ? 'tulip' : 'petal');
    const size = options.size || (type === 'petal' ? 7 + Math.random() * 7 : 13 + Math.random() * 11);

    petals.push({
      type,
      x: options.x !== undefined ? options.x : Math.random() * w,
      y: options.y !== undefined ? options.y : -30 - Math.random() * 120,
      vx: (Math.random() - 0.5) * (options.spreadX || 2.1),
      vy: options.vy || 1.2 + Math.random() * 2.1,
      size,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.045,
      swayAmp: 0.4 + Math.random() * 1.1,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.92,
      tulipColor: TULIP_COLORS[Math.floor(Math.random() * TULIP_COLORS.length)],
      lilyPalette: LILY_COLORS[Math.floor(Math.random() * LILY_COLORS.length)],
      life: 0,
      maxLife: options.maxLife || 360 + Math.random() * 220
    });

    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  }

  function drawLily(p) {
    const s = p.size;
    ctx.save();
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(s * 0.42, -s * 0.45, 0, -s);
      ctx.quadraticCurveTo(-s * 0.42, -s * 0.45, 0, 0);
      ctx.fillStyle = i % 2 === 0 ? p.lilyPalette.outer : p.lilyPalette.inner;
      ctx.fill();
      ctx.strokeStyle = p.lilyPalette.stroke;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }
    // stamens
    ctx.fillStyle = '#e69f2d';
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTulip(p) {
    const s = p.size;
    ctx.save();
    // small stem hint
    ctx.beginPath();
    ctx.moveTo(0, s * 0.25);
    ctx.lineTo(0, s * 0.95);
    ctx.strokeStyle = '#79a87d';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // left petal
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.85, s * 0.1, -s * 0.72, -s * 0.85, -s * 0.25, -s * 0.95);
    ctx.quadraticCurveTo(0, -s * 0.35, 0, s * 0.3);
    ctx.fillStyle = p.tulipColor;
    ctx.fill();
    // right petal
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(s * 0.85, s * 0.1, s * 0.72, -s * 0.85, s * 0.25, -s * 0.95);
    ctx.quadraticCurveTo(0, -s * 0.35, 0, s * 0.3);
    ctx.fillStyle = p.tulipColor;
    ctx.fill();
    // center petal
    ctx.beginPath();
    ctx.moveTo(-s * 0.26, -s * 0.5);
    ctx.quadraticCurveTo(0, -s * 1.12, s * 0.26, -s * 0.5);
    ctx.quadraticCurveTo(0, s * 0.42, -s * 0.26, -s * 0.5);
    ctx.fillStyle = '#f8f0ff';
    ctx.globalAlpha *= 0.85;
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(p) {
    const s = p.size;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.95, s * 0.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = p.tulipColor;
    ctx.fill();
  }

  function loop() {
    if (!ctx || !canvas) {
      running = false;
      return;
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.life++;
      p.swayPhase += 0.032;
      p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
      p.y += p.vy;
      p.angle += p.spin;

      const fadeOut = p.life > p.maxLife - 80 ? (p.maxLife - p.life) / 80 : 1;
      const alpha = Math.max(0, p.alpha * fadeOut);

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      if (p.type === 'lily') drawLily(p);
      else if (p.type === 'tulip') drawTulip(p);
      else drawPetal(p);
      ctx.restore();

      if (p.y > h + 50 || p.life >= p.maxLife) {
        petals.splice(i, 1);
      }
    }

    if (petals.length > 0) {
      requestAnimationFrame(loop);
    } else {
      running = false;
    }
  }

  function burstShower(count = 55) {
    if (!canvas) initCanvas();
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        spawnParticle({
          y: -20 - Math.random() * 60,
          vy: 1.8 + Math.random() * 2.5,
          spreadX: 2.8
        });
      }, i * 32);
    }
  }

  function dropAt(x, y, count = 6) {
    if (!canvas) initCanvas();
    for (let i = 0; i < count; i++) {
      spawnParticle({
        x: x + (Math.random() - 0.5) * 36,
        y: y + (Math.random() - 0.5) * 20,
        vy: 0.9 + Math.random() * 1.4,
        spreadX: 2.4,
        maxLife: 240
      });
    }
  }

  function startAmbientPetals() {
    if (ambientTimer) return;
    ambientTimer = setInterval(() => {
      if (petals.length < 18) {
        spawnParticle({
          y: -28,
          vy: 0.7 + Math.random() * 0.9,
          spreadX: 1.0,
          maxLife: 480
        });
      }
    }, 1500);
  }

  global.FlowerShower = {
    initCanvas,
    burstShower,
    dropAt,
    startAmbientPetals
  };
})(window);
