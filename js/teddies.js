/**
 * Expressive Hand-Drawn SVG Teddy Bears ("Ghost Bear" & "Ashu Bear")
 * Present on every single slide with distinct cute moods & animations.
 *
 * Moods:
 *  - cover     : peeking happily beside the letter
 *  - bonk      : Ghost Bear playfully bonks Ashu Bear for tapping "Leave"!
 *  - celebrate : party hats & blushing birthday joy (Page 2)
 *  - nakhre    : teasing "dekhenge" shrug + eager notebook holder (Page 3)
 *  - mehndi    : sparkly heart-eyes admiring her mehndi (Page 4)
 *  - melody    : cozy headphones swaying to "Humnava Mere" (Page 5)
 *  - flowers   : holding a lily & tulip among petals (Page 6)
 *  - letter    : holding feather quill & peeking warmly (Page 7)
 *  - gift      : EXTRA-LARGE male teddy giving bouquet & Ferrero Rocher to blushing female teddy (Page 8)
 *  - wish      : eyes closed making a birthday wish (Page 9)
 *  - blessing  : serene namaste folded paws under Lord Krishna Ji (Page 10)
 */

(function (global) {
  function drawLilyMini(x, y, scale = 1, rotate = 0) {
    return `
      <g transform="translate(${x}, ${y}) rotate(${rotate}) scale(${scale})">
        <path d="M0 0 C-8 -16, -24 -18, -22 -4 C-20 4, -8 4, 0 0Z" fill="#ffd6e7" stroke="#b5658e" stroke-width="1.2"/>
        <path d="M0 0 C8 -16, 24 -18, 22 -4 C20 4, 8 4, 0 0Z" fill="#ffe8f1" stroke="#b5658e" stroke-width="1.2"/>
        <path d="M0 0 C-14 2, -20 18, -8 22 C0 24, 4 10, 0 0Z" fill="#fff0f6" stroke="#b5658e" stroke-width="1.2"/>
        <path d="M0 0 C14 2, 20 18, 8 22 C0 24, -4 10, 0 0Z" fill="#ffd6e7" stroke="#b5658e" stroke-width="1.2"/>
        <path d="M0 0 C-6 -20, 6 -20, 0 -24 C-6 -20, 6 -20, 0 0Z" fill="#fff7fa" stroke="#b5658e" stroke-width="1.2"/>
        <circle cx="0" cy="-2" r="2.2" fill="#e59e36"/>
        <line x1="0" y1="0" x2="-4" y2="-8" stroke="#c9802b" stroke-width="1"/>
        <line x1="0" y1="0" x2="4" y2="-8" stroke="#c9802b" stroke-width="1"/>
        <circle cx="-4" cy="-8" r="1.4" fill="#c95b3c"/>
        <circle cx="4" cy="-8" r="1.4" fill="#c95b3c"/>
      </g>
    `;
  }

  function drawTulipMini(x, y, color = '#c79cf2', scale = 1, rotate = 0) {
    return `
      <g transform="translate(${x}, ${y}) rotate(${rotate}) scale(${scale})">
        <path d="M0 2 C-12 0, -14 -18, -7 -24 C-3 -18, 0 -16, 0 -12 C0 -16, 3 -18, 7 -24 C14 -18, 12 0, 0 2Z" fill="${color}" stroke="#7f5ba6" stroke-width="1.2"/>
        <path d="M-7 -24 C-3 -15, 0 -18, 0 -26 C2 -18, 5 -15, 7 -24 C4 -10, -4 -10, -7 -24Z" fill="#efe3fc" opacity="0.7" stroke="#7f5ba6" stroke-width="1"/>
      </g>
    `;
  }

  function drawFerreroBox(x, y, scale = 1) {
    let chocolates = '';
    const cols = 3;
    const rows = 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = 14 + c * 18;
        const cy = 14 + r * 16;
        chocolates += `
          <g transform="translate(${cx}, ${cy})">
            <ellipse cx="0" cy="4" rx="7.5" ry="4" fill="#5b341c"/>
            <circle cx="0" cy="0" r="6.8" fill="url(#goldFoil)"/>
            <circle cx="-2" cy="-2" r="2.2" fill="#fff5b8" opacity="0.75"/>
            <path d="M-4 -4 Q0 -1 4 -4" stroke="#b37b16" stroke-width="0.8" fill="none"/>
            <path d="M-5 1 Q0 3 5 1" stroke="#b37b16" stroke-width="0.8" fill="none"/>
            <rect x="-4.5" y="-8.5" width="9" height="3.2" rx="1.2" fill="#fffdf6" stroke="#b89858" stroke-width="0.6"/>
          </g>
        `;
      }
    }
    return `
      <g class="ferrero-box" transform="translate(${x}, ${y}) scale(${scale})">
        <rect x="0" y="0" width="64" height="40" rx="6" fill="#4a2815" stroke="#c89b3c" stroke-width="2.2"/>
        <rect x="3" y="3" width="58" height="34" rx="4" fill="#703d1f" stroke="#f0c969" stroke-width="1.2"/>
        ${chocolates}
        <rect x="16" y="-7" width="32" height="10" rx="4" fill="#f7e2a0" stroke="#a6741e" stroke-width="1"/>
        <text x="32" y="0.5" text-anchor="middle" font-family="Georgia, serif" font-size="5.6" font-weight="bold" fill="#5b341c">FERRERO</text>
        <path class="gold-sparkle s1" d="M-5 -2 L-3 -7 L-1 -2 L4 0 L-1 2 L-3 7 L-5 2 L-10 0Z" fill="#ffe77a"/>
        <path class="gold-sparkle s2" d="M68 10 L69.5 6 L71 10 L75 11.5 L71 13 L69.5 17 L68 13 L64 11.5Z" fill="#fff3ad"/>
      </g>
    `;
  }

  function drawBouquet(x, y, scale = 1) {
    return `
      <g class="gift-bouquet" transform="translate(${x}, ${y}) scale(${scale})">
        <!-- Wrapping craft paper -->
        <path d="M-26 -8 L0 36 L26 -8 L12 -18 L-12 -18 Z" fill="#efe2fb" stroke="#9674b8" stroke-width="1.6"/>
        <path d="M-20 -10 L0 34 L18 -10" fill="#e1ccf7" stroke="#9674b8" stroke-width="1.2"/>
        <!-- Stems & leaves -->
        <path d="M-12 -14 C-28 -26, -24 -42, -10 -34" fill="#8bb98f" stroke="#537c57" stroke-width="1.2"/>
        <path d="M12 -14 C28 -26, 24 -42, 10 -34" fill="#8bb98f" stroke="#537c57" stroke-width="1.2"/>
        <path d="M0 -14 C-6 -32, 6 -48, 0 -46" stroke="#628f66" stroke-width="2" fill="none"/>
        <!-- Flowers -->
        ${drawTulipMini(-16, -22, '#c595f0', 0.9, -22)}
        ${drawTulipMini(16, -22, '#ff9ec2', 0.9, 22)}
        ${drawTulipMini(0, -34, '#e2b5ff', 0.95, 0)}
        ${drawLilyMini(-8, -18, 0.65, -14)}
        ${drawLilyMini(10, -16, 0.68, 16)}
        <!-- Lavender ribbon bow -->
        <path d="M0 10 C-14 4, -14 18, 0 12 C14 18, 14 4, 0 10Z" fill="#9c6fde" stroke="#6d43ad" stroke-width="1.2"/>
        <path d="M-2 12 L-8 26 M2 12 L8 26" stroke="#9c6fde" stroke-width="2.5" stroke-linecap="round"/>
      </g>
    `;
  }

  function renderBearFace(variant, expr) {
    // variant: 'male' (Ghost) or 'female' (Ashu)
    const muzzleColor = variant === 'male' ? '#f5e0c6' : '#fff4e8';
    const noseColor = '#56392d';
    let eyes = '';
    let mouth = '';
    let blushOpacity = 0.45;
    let brows = '';

    switch (expr) {
      case 'happy':
      case 'celebrate':
        eyes = `
          <circle cx="-13" cy="-4" r="3.6" fill="#3a241b"/>
          <circle cx="13" cy="-4" r="3.6" fill="#3a241b"/>
          <circle cx="-14.2" cy="-5.4" r="1.3" fill="#fff"/>
          <circle cx="11.8" cy="-5.4" r="1.3" fill="#fff"/>
        `;
        mouth = `<path d="M-7 8 Q0 14 7 8" stroke="#4a2f24" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
        blushOpacity = 0.62;
        break;
      case 'angry':
        eyes = `
          <circle cx="-13" cy="-3" r="3.5" fill="#3a241b"/>
          <circle cx="13" cy="-3" r="3.5" fill="#3a241b"/>
        `;
        brows = `
          <path d="M-19 -11 L-8 -7" stroke="#4a2f24" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M19 -11 L8 -7" stroke="#4a2f24" stroke-width="2.6" stroke-linecap="round"/>
        `;
        mouth = `<path d="M-6 11 Q0 6 6 11" stroke="#4a2f24" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
        blushOpacity = 0.72;
        break;
      case 'dizzy':
        eyes = `
          <path d="M-17 -7 L-9 -1 M-9 -7 L-17 -1" stroke="#3a241b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M9 -7 L17 -1 M17 -7 L9 -1" stroke="#3a241b" stroke-width="2.2" stroke-linecap="round"/>
        `;
        mouth = `<ellipse cx="0" cy="10" rx="4.2" ry="5" fill="#703d3d" stroke="#4a2f24" stroke-width="1.6"/>`;
        blushOpacity = 0.85;
        break;
      case 'cheeky':
        eyes = `
          <path d="M-17 -4 Q-13 -9 -9 -4" stroke="#3a241b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <circle cx="13" cy="-4" r="3.6" fill="#3a241b"/>
          <circle cx="12" cy="-5.4" r="1.2" fill="#fff"/>
        `;
        brows = `<path d="M8 -11 Q13 -14 18 -10" stroke="#4a2f24" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        mouth = `<path d="M-6 9 Q2 13 8 6" stroke="#4a2f24" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
        blushOpacity = 0.7;
        break;
      case 'hearteyes':
        eyes = `
          <path d="M-13 -1 C-19 -6, -19 -11, -13 -7 C-7 -11, -7 -6, -13 -1Z" fill="#e85b8a"/>
          <path d="M13 -1 C7 -6, 7 -11, 13 -7 C19 -11, 19 -6, 13 -1Z" fill="#e85b8a"/>
        `;
        mouth = `<path d="M-7 8 Q0 15 7 8" stroke="#4a2f24" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
        blushOpacity = 0.8;
        break;
      case 'peaceful':
      case 'closed':
        eyes = `
          <path d="M-18 -4 Q-13 1 -8 -4" stroke="#3a241b" stroke-width="2.3" fill="none" stroke-linecap="round"/>
          <path d="M8 -4 Q13 1 18 -4" stroke="#3a241b" stroke-width="2.3" fill="none" stroke-linecap="round"/>
        `;
        mouth = `<path d="M-5 8 Q0 12 5 8" stroke="#4a2f24" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        blushOpacity = 0.58;
        break;
      case 'shyblush':
        eyes = `
          <path d="M-17 -3 Q-13 -8 -9 -3" stroke="#3a241b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <path d="M9 -3 Q13 -8 17 -3" stroke="#3a241b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        `;
        mouth = `<path d="M-4 9 Q0 13 4 9" stroke="#4a2f24" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        blushOpacity = 0.92;
        break;
      default:
        eyes = `
          <circle cx="-13" cy="-4" r="3.6" fill="#3a241b"/>
          <circle cx="13" cy="-4" r="3.6" fill="#3a241b"/>
          <circle cx="-14" cy="-5.3" r="1.2" fill="#fff"/>
          <circle cx="12" cy="-5.3" r="1.2" fill="#fff"/>
        `;
        mouth = `<path d="M-6 8 Q0 12 6 8" stroke="#4a2f24" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    }

    return `
      <ellipse cx="0" cy="7" rx="14" ry="10.5" fill="${muzzleColor}"/>
      <ellipse cx="-21" cy="3" rx="6.5" ry="4.2" fill="#f79bb5" opacity="${blushOpacity}"/>
      <ellipse cx="21" cy="3" rx="6.5" ry="4.2" fill="#f79bb5" opacity="${blushOpacity}"/>
      ${brows}
      ${eyes}
      <ellipse cx="0" cy="3.5" rx="4.2" ry="3" fill="${noseColor}"/>
      <line x1="0" y1="6.5" x2="0" y2="9.5" stroke="#4a2f24" stroke-width="1.6"/>
      ${mouth}
    `;
  }

  function renderSingleBear({
    variant = 'male',
    expr = 'happy',
    extra = '',
    leftArmAngle = -20,
    rightArmAngle = 20,
    cls = '',
    x = 0,
    y = 0,
    scale = 1,
    accessory = ''
  }) {
    const fur = variant === 'male' ? '#d4a373' : '#f2dfc8';
    const furDark = variant === 'male' ? '#996a42' : '#c9a985';
    const earInner = variant === 'male' ? '#f2c9b3' : '#f8ccd9';
    const belly = variant === 'male' ? '#f3dfc9' : '#fff7ee';
    const scarf = variant === 'male'
      ? `<path d="M-21 26 Q0 35 21 26 L18 33 Q0 41 -18 33 Z" fill="#9b72cf" stroke="#6d48a3" stroke-width="1.4"/>
         <path d="M12 31 L19 46 L11 49 L6 34 Z" fill="#b491e0" stroke="#6d48a3" stroke-width="1.2"/>`
      : `<g transform="translate(22, -25) rotate(18)">
           <ellipse cx="-6" cy="0" rx="7" ry="4.5" fill="#d9b2fa" stroke="#8f63b8" stroke-width="1.3"/>
           <ellipse cx="6" cy="0" rx="7" ry="4.5" fill="#d9b2fa" stroke="#8f63b8" stroke-width="1.3"/>
           <circle cx="0" cy="0" r="3.4" fill="#ffe1ec" stroke="#8f63b8" stroke-width="1.2"/>
         </g>`;

    return `
      <g class="teddy-char ${cls}" transform="translate(${x}, ${y}) scale(${scale})">
        <!-- Soft shadow -->
        <ellipse cx="0" cy="86" rx="34" ry="8" fill="#5e437f" opacity="0.12"/>
        <!-- Feet -->
        <ellipse cx="-16" cy="76" rx="13" ry="9" fill="${fur}" stroke="${furDark}" stroke-width="2"/>
        <ellipse cx="16" cy="76" rx="13" ry="9" fill="${fur}" stroke="${furDark}" stroke-width="2"/>
        <ellipse cx="-16" cy="77" rx="6.5" ry="4.5" fill="${earInner}"/>
        <ellipse cx="16" cy="77" rx="6.5" ry="4.5" fill="${earInner}"/>
        <!-- Body -->
        <ellipse cx="0" cy="52" rx="30" ry="29" fill="${fur}" stroke="${furDark}" stroke-width="2.2"/>
        <ellipse cx="0" cy="55" rx="18" ry="18" fill="${belly}"/>
        <!-- Arms -->
        <g class="teddy-arm-left" transform="translate(-25, 42) rotate(${leftArmAngle})">
          <ellipse cx="-9" cy="6" rx="13" ry="8.5" fill="${fur}" stroke="${furDark}" stroke-width="2"/>
        </g>
        <g class="teddy-arm-right" transform="translate(25, 42) rotate(${rightArmAngle})">
          <ellipse cx="9" cy="6" rx="13" ry="8.5" fill="${fur}" stroke="${furDark}" stroke-width="2"/>
        </g>
        <!-- Ears -->
        <circle cx="-24" cy="-24" r="12" fill="${fur}" stroke="${furDark}" stroke-width="2.2"/>
        <circle cx="-24" cy="-24" r="6.5" fill="${earInner}"/>
        <circle cx="24" cy="-24" r="12" fill="${fur}" stroke="${furDark}" stroke-width="2.2"/>
        <circle cx="24" cy="-24" r="6.5" fill="${earInner}"/>
        <!-- Head -->
        <ellipse cx="0" cy="0" rx="34" ry="29" fill="${fur}" stroke="${furDark}" stroke-width="2.2"/>
        <!-- Face -->
        ${renderBearFace(variant, expr)}
        <!-- Scarf / Hairbow -->
        ${scarf}
        <!-- Optional accessory (hat, headphones, pillow, etc.) -->
        ${accessory}
        ${extra}
      </g>
    `;
  }

  function partyHat(color = '#b28be8') {
    return `
      <g transform="translate(-6, -26) rotate(-14)">
        <polygon points="0,-24 -12,0 12,0" fill="${color}" stroke="#6c459e" stroke-width="1.5"/>
        <circle cx="0" cy="-25" r="3.8" fill="#ffd966" stroke="#c89428" stroke-width="1"/>
        <path d="M-8 -7 L8 -10 M-5 -14 L5 -17" stroke="#fff" stroke-width="1.6" opacity="0.8"/>
      </g>
    `;
  }

  function headphones() {
    return `
      <g>
        <path d="M-35 -2 C-37 -38, 37 -38, 35 -2" fill="none" stroke="#855cb8" stroke-width="5" stroke-linecap="round"/>
        <rect x="-41" y="-12" width="11" height="20" rx="5.5" fill="#b48de6" stroke="#684396" stroke-width="1.6"/>
        <rect x="30" y="-12" width="11" height="20" rx="5.5" fill="#b48de6" stroke="#684396" stroke-width="1.6"/>
      </g>
    `;
  }

  function renderTeddyPair(mood = 'cover', options = {}) {
    const isLarge = mood === 'gift' || options.large;
    const viewW = isLarge ? 420 : 280;
    const viewH = isLarge ? 210 : 140;
    let content = '';
    let speech = '';

    const defs = `
      <defs>
        <radialGradient id="goldFoil" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fff099"/>
          <stop offset="45%" stop-color="#eab83e"/>
          <stop offset="100%" stop-color="#9e6c14"/>
        </radialGradient>
      </defs>
    `;

    switch (mood) {
      case 'cover':
        content = `
          ${renderSingleBear({ variant: 'male', expr: 'happy', x: 92, y: 50, scale: 0.9, leftArmAngle: 25, rightArmAngle: -35, cls: 'bob-a' })}
          ${renderSingleBear({ variant: 'female', expr: 'happy', x: 188, y: 52, scale: 0.88, leftArmAngle: 35, rightArmAngle: -25, cls: 'bob-b' })}
          ${drawLilyMini(52, 92, 0.55, -20)}
          ${drawTulipMini(226, 98, '#cfa5f7', 0.65, 16)}
        `;
        break;

      case 'bonk':
        content = `
          <g class="bonk-scene">
            ${renderSingleBear({
              variant: 'male',
              expr: 'angry',
              x: 112,
              y: 50,
              scale: 0.92,
              leftArmAngle: 15,
              rightArmAngle: -75,
              cls: 'bonker',
              extra: `<g class="pillow-bonk" transform="translate(52, -4) rotate(-25)">
                        <rect x="-10" y="-14" width="28" height="22" rx="9" fill="#e9d8fc" stroke="#855bb8" stroke-width="2"/>
                        <path d="M-4 -8 L10 0" stroke="#fff" stroke-width="2" opacity="0.6"/>
                      </g>`
            })}
            ${renderSingleBear({
              variant: 'female',
              expr: 'dizzy',
              x: 184,
              y: 54,
              scale: 0.88,
              leftArmAngle: 45,
              rightArmAngle: -45,
              cls: 'bonked',
              extra: `<g class="bonk-stars" transform="translate(0, -38)">
                        <text x="-14" y="0" font-size="12">✦</text>
                        <text x="6" y="-5" font-size="14">★</text>
                        <text x="-2" y="8" font-size="11" fill="#e84d8a">BONK!</text>
                      </g>`
            })}
          </g>
        `;
        speech = 'Hey!! No leaving allowed! Tap Open 😠💗';
        break;

      case 'celebrate':
        content = `
          ${renderSingleBear({ variant: 'male', expr: 'celebrate', x: 88, y: 56, scale: 0.85, leftArmAngle: 55, rightArmAngle: -50, cls: 'hop-a', accessory: partyHat('#9c6fde') })}
          ${renderSingleBear({ variant: 'female', expr: 'hearteyes', x: 192, y: 56, scale: 0.85, leftArmAngle: 50, rightArmAngle: -55, cls: 'hop-b', accessory: partyHat('#f58cb4') })}
          ${drawTulipMini(140, 86, '#ff9ec2', 0.8, 0)}
          <text x="133" y="24" font-size="15" class="sparkle-float">✨</text>
          <text x="48" y="32" font-size="12" class="sparkle-float">💜</text>
          <text x="225" y="30" font-size="12" class="sparkle-float">🌸</text>
        `;
        break;

      case 'nakhre':
        content = `
          ${renderSingleBear({
            variant: 'male',
            expr: 'happy',
            x: 88,
            y: 54,
            scale: 0.85,
            leftArmAngle: 15,
            rightArmAngle: -25,
            cls: 'bob-a',
            extra: `<g transform="translate(26, 48) rotate(-10)">
                      <rect x="-10" y="-12" width="22" height="26" rx="3" fill="#fffaf0" stroke="#7d59a8" stroke-width="1.6"/>
                      <line x1="-6" y1="-5" x2="8" y2="-5" stroke="#c3a4e8" stroke-width="1.6"/>
                      <line x1="-6" y1="1" x2="8" y2="1" stroke="#c3a4e8" stroke-width="1.6"/>
                      <line x1="-6" y1="7" x2="4" y2="7" stroke="#c3a4e8" stroke-width="1.6"/>
                    </g>`
          })}
          ${renderSingleBear({ variant: 'female', expr: 'cheeky', x: 192, y: 54, scale: 0.86, leftArmAngle: 32, rightArmAngle: -38, cls: 'tilt-b' })}
          <g transform="translate(178, 8)">
            <rect x="0" y="0" width="76" height="22" rx="11" fill="#fff" stroke="#9b72cf" stroke-width="1.4"/>
            <text x="38" y="14.5" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="11.5" fill="#5e3a8c">dekhenge 😌</text>
          </g>
        `;
        break;

      case 'mehndi':
        content = `
          ${renderSingleBear({ variant: 'male', expr: 'hearteyes', x: 92, y: 54, scale: 0.85, leftArmAngle: 35, rightArmAngle: -35, cls: 'bob-a' })}
          ${renderSingleBear({ variant: 'female', expr: 'shyblush', x: 188, y: 54, scale: 0.85, leftArmAngle: 20, rightArmAngle: -20, cls: 'bob-b' })}
          <text x="134" y="26" font-size="16" class="sparkle-float">😍</text>
          ${drawLilyMini(230, 82, 0.55, 18)}
        `;
        break;

      case 'melody':
        content = `
          ${renderSingleBear({ variant: 'male', expr: 'peaceful', x: 92, y: 55, scale: 0.84, leftArmAngle: 20, rightArmAngle: -20, cls: 'sway-a', accessory: headphones() })}
          ${renderSingleBear({ variant: 'female', expr: 'peaceful', x: 188, y: 55, scale: 0.84, leftArmAngle: 20, rightArmAngle: -20, cls: 'sway-b', accessory: headphones() })}
          <text x="130" y="28" font-size="17" fill="#7c4fc2" class="note-float n1">♪</text>
          <text x="148" y="18" font-size="14" fill="#c76898" class="note-float n2">♫</text>
          <text x="52" y="34" font-size="13" fill="#8b62c7" class="note-float n3">♩</text>
        `;
        break;

      case 'flowers':
        content = `
          ${renderSingleBear({ variant: 'male', expr: 'happy', x: 86, y: 56, scale: 0.84, leftArmAngle: 15, rightArmAngle: -35, cls: 'bob-a' })}
          ${drawLilyMini(126, 70, 0.72, -16)}
          ${renderSingleBear({ variant: 'female', expr: 'shyblush', x: 194, y: 56, scale: 0.84, leftArmAngle: 35, rightArmAngle: -15, cls: 'bob-b' })}
          ${drawTulipMini(158, 78, '#c693f2', 0.82, 16)}
        `;
        break;

      case 'letter':
        content = `
          ${renderSingleBear({
            variant: 'male',
            expr: 'peaceful',
            x: 92,
            y: 55,
            scale: 0.84,
            leftArmAngle: 18,
            rightArmAngle: -24,
            cls: 'bob-a',
            extra: `<g transform="translate(28, 36) rotate(22)">
                      <path d="M0 16 C6 0, 12 -18, 22 -26 C20 -8, 12 4, 0 16Z" fill="#fffaf0" stroke="#7d589c" stroke-width="1.3"/>
                    </g>`
          })}
          ${renderSingleBear({ variant: 'female', expr: 'shyblush', x: 188, y: 55, scale: 0.84, leftArmAngle: 24, rightArmAngle: -20, cls: 'bob-b' })}
          <text x="134" y="30" font-size="14" class="sparkle-float">💌</text>
        `;
        break;

      case 'gift':
        content = `
          <!-- EXTRA LARGE Male Ghost Bear offering Bouquet & Ferrero Rocher to blushing Female Ashu Bear -->
          ${renderSingleBear({
            variant: 'male',
            expr: 'hearteyes',
            x: 108,
            y: 88,
            scale: 1.24,
            leftArmAngle: -12,
            rightArmAngle: -42,
            cls: 'gift-giver'
          })}
          ${renderSingleBear({
            variant: 'female',
            expr: 'shyblush',
            x: 312,
            y: 88,
            scale: 1.24,
            leftArmAngle: 38,
            rightArmAngle: 12,
            cls: 'gift-receiver'
          })}
          <!-- Lily & Tulip Bouquet presented nicely above-left -->
          ${drawBouquet(186, 100, 0.94)}
          <!-- Golden Ferrero Rocher box right in front between both bears -->
          ${drawFerreroBox(182, 148, 1.04)}
          <!-- Floating blush hearts -->
          <text x="195" y="40" font-size="18" class="heart-float h1">💗</text>
          <text x="235" y="28" font-size="14" class="heart-float h2">💜</text>
          <text x="164" y="54" font-size="13" class="heart-float h3">✨</text>
        `;
        break;

      case 'wish':
        content = `
          ${renderSingleBear({
            variant: 'male',
            expr: 'closed',
            x: 92,
            y: 55,
            scale: 0.85,
            leftArmAngle: 32,
            rightArmAngle: -32,
            cls: 'bob-a'
          })}
          ${renderSingleBear({
            variant: 'female',
            expr: 'closed',
            x: 188,
            y: 55,
            scale: 0.85,
            leftArmAngle: 32,
            rightArmAngle: -32,
            cls: 'bob-b'
          })}
          <text x="133" y="24" font-size="14" class="sparkle-float">🌟</text>
        `;
        break;

      case 'blessing':
        content = `
          ${renderSingleBear({
            variant: 'male',
            expr: 'peaceful',
            x: 94,
            y: 54,
            scale: 0.84,
            leftArmAngle: 36,
            rightArmAngle: -36,
            cls: 'bob-a'
          })}
          ${renderSingleBear({
            variant: 'female',
            expr: 'peaceful',
            x: 186,
            y: 54,
            scale: 0.84,
            leftArmAngle: 36,
            rightArmAngle: -36,
            cls: 'bob-b'
          })}
          <text x="132" y="26" font-size="15" class="sparkle-float">🙏✨</text>
        `;
        break;
    }

    return {
      svg: `<svg class="teddy-svg ${isLarge ? 'teddy-svg-xl' : ''}" viewBox="0 0 ${viewW} ${viewH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cute teddy bears (${mood})">${defs}${content}</svg>`,
      speech
    };
  }

  global.TeddyArt = {
    renderTeddyPair,
    drawLilyMini,
    drawTulipMini
  };
})(window);
