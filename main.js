// ============================================
// FUTURISTIC SCI-FI PRELOADER ENGINE
// ============================================
function initSitePreloaderEngine() {
  const preloader = document.getElementById('site-preloader');
  const fill = document.getElementById('preloader-fill');
  const percentText = document.getElementById('preloader-percent');
  const statusText = document.getElementById('preloader-status-text');

  if (!preloader || !fill || !percentText) return;

  // Skip preloader entirely on repeat visits
  try {
    if (localStorage.getItem('viper_preloader_seen') === '1') {
      preloader.style.display = 'none';
      return;
    }
    localStorage.setItem('viper_preloader_seen', '1');
  } catch (e) {}

  let progress = 0;
  const statusMessages = [
    { at: 15, msg: "LOADING VIPER STUDIO..." },
    { at: 50, msg: "INITIALIZING 3D CUBE ENGINE..." },
    { at: 85, msg: "READY." }
  ];

  const startTime = performance.now();
  const duration = 650; // Capped under 1s total including fade-out

  function updatePreloader(now) {
    const elapsed = now - startTime;
    progress = Math.min(Math.floor((elapsed / duration) * 100), 100);

    fill.style.width = `${progress}%`;
    percentText.textContent = `${progress}%`;

    for (let i = statusMessages.length - 1; i >= 0; i--) {
      if (progress >= statusMessages[i].at) {
        statusText.textContent = statusMessages[i].msg;
        break;
      }
    }

    if (progress < 100) {
      requestAnimationFrame(updatePreloader);
    } else {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 280);
    }
  }

  requestAnimationFrame(updatePreloader);
}

// ============================================
// AI ROBOT GUIDE SPEECH MESSAGES BY SECTION
// ============================================
const ROBOT_GUIDE_SPEECH = [
  {
    range: [0, 0.20],
    message: "👋 Welcome to Viper Intelligence! I am VIPER BOT (Alex), your AI companion. Type any question in the chat box or click topic buttons to talk with me!",
    eyeState: 'happy'
  },
  {
    range: [0.20, 0.45],
    message: "We build fast web apps, mobile apps, interactive 3D designs, and practical AI solutions tailored for your business.",
    eyeState: 'smart'
  },
  {
    range: [0.45, 0.70],
    message: "Check out our live client platforms: Master PTE AI, Master IELTS AI, Crafted Coffee & Cafe, and Angel Family Dentistry.",
    eyeState: 'star'
  },
  {
    range: [0.70, 0.88],
    message: "Need Web Dev, 3D Design, AI Consulting, or a Mobile App? Click any side of the 3D cube or service card to see full details.",
    eyeState: 'love'
  },
  {
    range: [0.88, 1.0],
    message: "Ready to start your project? Message Subash directly on WhatsApp or email info@viperintelligence.com.np.",
    eyeState: 'happy'
  }
];

const TOPIC_VOICE_RESPONSES = {
  services: {
    message: "We offer Web Development, 3D Design, AI Consulting, App Development, Branding & UI Design, and Digital Marketing.",
    eyeState: 'smart'
  },
  projects: {
    message: "Explore our live deliverables: Master PTE AI, Master IELTS AI, Crafted Coffee & Cafe, and Angel Family Dentistry.",
    eyeState: 'star'
  },
  pricing: {
    message: "💎 We offer flexible pricing tiers: Startup Launch at Rs 10,000, Scale & Business at Rs 30,000, and Enterprise Custom at Rs 50,000+!",
    eyeState: 'love'
  },
  contact: {
    message: "📩 Ready to launch your project online? Fill out our inquiry form or click send message to chat directly with Subash Bhandari on WhatsApp at +977 9763876490!",
    eyeState: 'happy'
  },
  whatsapp: {
    message: "💬 Launching direct WhatsApp connection with Lead Architect Subash Bhandari (+977 9763876490). You can book your project directly!",
    eyeState: 'happy'
  }
};

const ROBOT_VOICE_QUOTES = [
  "Hello there! I am VIPER BOT (Alex), your AI companion! Welcome to Viper Intelligence founded by Subash Bhandari and Rohan Aacharya!",
  "Beep boop! All systems operating at peak performance! You can type any question in our live chat box above!",
  "Need custom branding or interactive 3D web graphics? Viper Intelligence has got you covered! Let's build something extraordinary together!",
  "Ready to go online with your business? Contact Subash Bhandari directly on WhatsApp at +977 9763876490!"
];

// Web Audio API Sci-Fi Sound Effects
function playSciFiBeep(type = 'chirp') {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'chirp') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(700, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === 'talk') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(900, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.08);
      osc.frequency.linearRampToValueAtTime(600, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.18);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    }
  } catch (e) {}
}

// Cached Natural Neural Voice Selector for VIPER BOT
let cachedPreferredVoice = null;

function selectAttractiveVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  // Priority order: warm, natural Neural / HD English voices across Edge, Chrome, Safari, iOS, Android
  const preferredMatchers = [
    v => /Microsoft Aria Online.*Natural/i.test(v.name),
    v => /Microsoft Jenny Online.*Natural/i.test(v.name),
    v => /Microsoft Sonia Online.*Natural/i.test(v.name),
    v => /Microsoft Guy Online.*Natural/i.test(v.name),
    v => /Natural/i.test(v.name) && /^en/i.test(v.lang),
    v => /Google UK English Female/i.test(v.name),
    v => /Google US English/i.test(v.name),
    v => /(Samantha|Ava|Allison|Serena|Karen|Moira|Tessa|Siri)/i.test(v.name) && /^en/i.test(v.lang),
    v => /Google/i.test(v.name) && /^en/i.test(v.lang),
    v => /^en-(US|GB|AU)/i.test(v.lang) && !/Zira|David|eSpeak/i.test(v.name),
    v => /^en/i.test(v.lang)
  ];

  for (const match of preferredMatchers) {
    const found = voices.find(match);
    if (found) {
      cachedPreferredVoice = found;
      return found;
    }
  }
  cachedPreferredVoice = voices[0] || null;
  return cachedPreferredVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    selectAttractiveVoice();
  };
  selectAttractiveVoice();
}

// Web Speech Synthesis Voice Helper (Natural, warm concierge voice)
function speakRobotMessage(text) {
  playSciFiBeep('chirp');
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // Stop ongoing speech

    // Strip emojis & make symbols read naturally
    const cleanSpeechText = text
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2300}-\u{23FF}]/gu, '')
      .replace(/Rs\s*/g, 'Rupees ')
      .replace(/&/g, ' and ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanSpeechText) return;

    const utterance = new SpeechSynthesisUtterance(cleanSpeechText);
    const voice = cachedPreferredVoice || selectAttractiveVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = (voice && voice.lang) || 'en-US';
    utterance.pitch = 1.04; // Warm, natural, pleasant tone (no squeaky chipmunk pitch)
    utterance.rate = 0.98;  // Clear, confident conversational pace
    utterance.volume = 0.95;
    window.speechSynthesis.speak(utterance);
  }
}

// Helper to draw rounded rectangles on HTML Canvas
function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// Draw Pure Canvas Vector Trident Emblem (100% WebGL CORS Safe on file://)
function drawVectorTridentLogo(ctx, cx, cy, scale, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = color;
  ctx.shadowBlur = 25;

  // Center Spear Tip
  ctx.beginPath();
  ctx.moveTo(0, -85);
  ctx.lineTo(-16, -40);
  ctx.lineTo(-7, -40);
  ctx.lineTo(-7, 45);
  ctx.lineTo(7, 45);
  ctx.lineTo(7, -40);
  ctx.lineTo(16, -40);
  ctx.closePath();
  ctx.fill();

  // Left Curved Wing Prong
  ctx.beginPath();
  ctx.moveTo(-7, 10);
  ctx.bezierCurveTo(-45, 10, -50, -25, -50, -55);
  ctx.lineTo(-58, -35);
  ctx.lineTo(-42, -35);
  ctx.lineTo(-50, -55);
  ctx.stroke();

  // Right Curved Wing Prong
  ctx.beginPath();
  ctx.moveTo(7, 10);
  ctx.bezierCurveTo(45, 10, 50, -25, 50, -55);
  ctx.lineTo(58, -35);
  ctx.lineTo(42, -35);
  ctx.lineTo(50, -55);
  ctx.stroke();

  // Base Shaft
  ctx.beginPath();
  ctx.moveTo(0, 45);
  ctx.lineTo(0, 85);
  ctx.stroke();

  ctx.restore();
}

// ============================================
// 1. REFINED VIPER INTELLIGENCE & BINARY MATRIX STREAM (RETINA + CURSOR GLOW)
// ============================================
function initMatrixGridCanvas() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = window.innerWidth;
  let height = window.innerHeight;

  const fontPx = 13;
  const colSpacing = 28;
  const rowSpacing = 26;
  const PHRASE = "VIPER·INTELLIGENCE·0101·";

  let cols = 0;
  let rows = 0;
  let drops = [];
  let mouse = { x: -9999, y: -9999 };

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = Math.ceil(width / colSpacing);
    rows = Math.ceil(height / rowSpacing);
    drops = [];
    for (let c = 0; c < cols; c++) {
      // Staggered vertical streams: ~45% active binary/brand streams for clean breathing room
      const isViperCol = c % 3 === 0;
      const isOrangeAccent = c % 9 === 0;
      drops.push({
        y: Math.random() * rows * 1.4 - rows * 0.4,
        speed: 0.035 + Math.random() * 0.055,
        trail: 6 + Math.floor(Math.random() * 9),
        isViperCol,
        isOrangeAccent,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });
  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  let tick = 0;

  function renderGrid() {
    ctx.clearRect(0, 0, width, height);

    // Soft interactive radial lighting spotlight under cursor
    if (mouse.x > -500 && mouse.y > -500) {
      const spot = ctx.createRadialGradient(mouse.x, mouse.y, 10, mouse.x, mouse.y, 210);
      spot.addColorStop(0, 'rgba(16, 185, 129, 0.16)');
      spot.addColorStop(0.45, 'rgba(56, 189, 248, 0.08)');
      spot.addColorStop(1, 'rgba(6, 9, 19, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(mouse.x - 210, mouse.y - 210, 420, 420);
    }

    ctx.font = `700 ${fontPx}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    tick += 0.022;
    const activeHeads = [];

    for (let c = 0; c < cols; c++) {
      const stream = drops[c];
      stream.y += stream.speed * 1.15;
      if (stream.y - stream.trail > rows + 2) {
        stream.y = -Math.random() * 8;
        stream.speed = 0.04 + Math.random() * 0.06;
      }

      const x = c * colSpacing + colSpacing * 0.5;
      const headRow = Math.floor(stream.y);

      if (headRow >= 0 && headRow < rows) {
        activeHeads.push({
          x,
          y: headRow * rowSpacing + rowSpacing * 0.5,
          color: stream.isOrangeAccent ? '#ff6b00' : (stream.isViperCol ? '#10b981' : '#38bdf8')
        });
      }

      for (let r = 0; r < rows; r++) {
        const y = r * rowSpacing + rowSpacing * 0.5;

        let ch;
        if (stream.isViperCol) {
          ch = PHRASE[(r + c * 2) % PHRASE.length];
        } else {
          ch = ((r * 13 + c * 7 + Math.floor(tick * 0.8)) % 2 === 0) ? '0' : '1';
        }

        const distBehind = headRow - r;
        let alpha = 0;
        let colorType = 'ambient';
        let isHead = false;

        if (distBehind === 0) {
          alpha = 1.0;
          isHead = true;
          colorType = stream.isOrangeAccent ? 'orange' : (stream.isViperCol ? 'emerald' : 'cyan');
        } else if (distBehind > 0 && distBehind <= stream.trail) {
          const fade = 1 - distBehind / stream.trail;
          alpha = fade * fade * 0.72;
          colorType = stream.isOrangeAccent ? 'orange' : (stream.isViperCol ? 'emerald' : 'cyan');
        } else {
          const wave = Math.sin(r * 0.22 - tick * 1.6 + c * 0.14 + stream.phase);
          if (wave > 0.28) {
            alpha = (wave - 0.28) * 0.24;
            colorType = stream.isViperCol ? 'emerald' : 'ambient';
          }
        }

        // Bright interactive cursor lighting boost
        let cursorBoost = 0;
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 32400) { // 180px radius
          cursorBoost = 1 - Math.sqrt(distSq) / 180;
          alpha = Math.min(1.0, alpha + cursorBoost * 0.82);
          colorType = cursorBoost > 0.5 ? 'emerald' : 'cyan';
        }

        if (alpha <= 0.03) continue;

        if (isHead) {
          // Luminous hot-core comet head with neon glow
          ctx.shadowBlur = 14;
          if (colorType === 'orange') {
            ctx.shadowColor = '#ff6b00';
            ctx.fillStyle = '#ffedd5';
          } else if (colorType === 'emerald') {
            ctx.shadowColor = '#10b981';
            ctx.fillStyle = '#d1fae5';
          } else {
            ctx.shadowColor = '#38bdf8';
            ctx.fillStyle = '#e0f2fe';
          }
        } else if (cursorBoost > 0.35) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = colorType === 'emerald' ? '#10b981' : '#38bdf8';
          ctx.fillStyle = colorType === 'emerald'
            ? `rgba(52, 211, 153, ${alpha})`
            : `rgba(56, 189, 248, ${alpha})`;
        } else {
          ctx.shadowBlur = 0;
          if (colorType === 'orange') {
            ctx.fillStyle = `rgba(255, 107, 0, ${alpha})`;
          } else if (colorType === 'emerald') {
            ctx.fillStyle = `rgba(16, 185, 129, ${alpha})`;
          } else if (colorType === 'cyan') {
            ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;
          }
        }

        ctx.fillText(ch, x, y);
      }
    }

    // Subtle electric lightning filaments arcing between nearby falling stream heads
    ctx.lineWidth = 1.1;
    for (let i = 0; i < activeHeads.length; i++) {
      const a = activeHeads[i];
      for (let j = i + 1; j < activeHeads.length; j++) {
        const b = activeHeads[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < 12100 && dSq > 900) { // 30px to 110px
          const strength = (1 - Math.sqrt(dSq) / 110) * 0.42;
          const midX = (a.x + b.x) * 0.5 + Math.sin(tick * 6 + i) * 7;
          const midY = (a.y + b.y) * 0.5 + Math.cos(tick * 6 + j) * 7;
          ctx.shadowBlur = 8;
          ctx.shadowColor = a.color;
          ctx.strokeStyle = a.color === '#ff6b00'
            ? `rgba(255, 107, 0, ${strength})`
            : (a.color === '#10b981' ? `rgba(16, 185, 129, ${strength})` : `rgba(56, 189, 248, ${strength})`);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(midX, midY);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.shadowBlur = 0;

    requestAnimationFrame(renderGrid);
  }

  renderGrid();
}

// ============================================
// 2. 6-SIDED INTERACTIVE SERVICE CUBE (HIGH-LEGIBILITY TYPOGRAPHY & CLICKABLE FACES)
// ============================================

function drawPanelBase(ctx, badgeText, accentColor, secondaryColor) {
  // Deep solid navy card surface for maximum text legibility
  const bgGrad = ctx.createRadialGradient(512, 460, 80, 512, 512, 680);
  bgGrad.addColorStop(0, '#0f1b33');
  bgGrad.addColorStop(0.65, '#091122');
  bgGrad.addColorStop(1, '#050a14');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle architectural curved frame matching physical rounded cube corners
  const pad = 34, w = 1024 - pad * 2, h = 1024 - pad * 2;
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(pad, pad, w, h, 108);
  ctx.stroke();

  // Subtle inner hairline curved border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(pad + 20, pad + 20, w - 40, h - 40, 88);
  ctx.stroke();

  // Top label pill
  if (badgeText) {
    ctx.font = '700 28px "JetBrains Mono", monospace';
    const textW = ctx.measureText(badgeText).width;
    const pillW = textW + 64;
    const pillX = 512 - pillW / 2;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(pillX, 92, pillW, 54, 27);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, 512, 119);
  }

  // Bottom clickable CTA pill
  const ctaText = 'CLICK TO VIEW FACILITY  →';
  ctx.font = '700 26px "JetBrains Mono", monospace';
  const ctaW = ctx.measureText(ctaText).width + 76;
  const ctaX = 512 - ctaW / 2;
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.roundRect(ctaX, 858, ctaW, 64, 32);
  ctx.fill();

  ctx.fillStyle = '#040812';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(ctaText, 512, 890);
  ctx.textBaseline = 'alphabetic';
}

function drawCrispTitle(ctx, line1, line2, y1, y2) {
  ctx.font = '900 84px "Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(line1, 512, y1);
  if (line2) ctx.fillText(line2, 512, y2);
}

function drawCrispSubtext(ctx, line1, line2, y1, y2) {
  ctx.font = '600 38px "Inter", "Outfit", -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#d8e1ec';
  ctx.fillText(line1, 512, y1);
  if (line2) ctx.fillText(line2, 512, y2);
}

// FACE 0 (FRONT): WEB DEVELOPMENT
function createWebDevFaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  drawPanelBase(ctx, '01 / WEB ENGINEERING', '#38bdf8', '#10b981');

  const cx = 512, cy = 295;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#38bdf8';

  ctx.beginPath();
  ctx.moveTo(cx - 75, cy - 60);
  ctx.lineTo(cx - 140, cy);
  ctx.lineTo(cx - 75, cy + 60);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx + 24, cy - 75);
  ctx.lineTo(cx - 24, cy + 75);
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx + 75, cy - 60);
  ctx.lineTo(cx + 140, cy);
  ctx.lineTo(cx + 75, cy + 60);
  ctx.strokeStyle = '#38bdf8';
  ctx.stroke();

  drawCrispTitle(ctx, 'WEB', 'DEVELOPMENT', 525, 620);
  drawCrispSubtext(ctx, 'Fast websites, portals &', 'custom full-stack platforms.', 705, 758);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// FACE 1 (TOP): 3D DESIGN
function create3DDesignFaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  drawPanelBase(ctx, '02 / 3D STUDIO', '#ff6b00', '#38bdf8');

  // Isometric wireframe cube icon
  const cx = 512, cy = 295, r = 92;
  ctx.lineWidth = 12;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#ff6b00';
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r * 0.87, cy - r * 0.5);
  ctx.lineTo(cx + r * 0.87, cy + r * 0.5);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r * 0.87, cy + r * 0.5);
  ctx.lineTo(cx - r * 0.87, cy - r * 0.5);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy + r);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + r * 0.87, cy - r * 0.5);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - r * 0.87, cy - r * 0.5);
  ctx.stroke();

  drawCrispTitle(ctx, '3D DESIGN', '& WEBGL', 525, 620);
  drawCrispSubtext(ctx, 'Interactive 3D models,', 'product visuals & motion.', 705, 758);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// FACE 2 (RIGHT): AI CONSULTANT
function createAIConsultantFaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  drawPanelBase(ctx, '03 / AI ADVISORY', '#10b981', '#38bdf8');

  // Clean neural network nodes icon
  const cx = 512, cy = 295;
  const nodes = [
    [cx - 95, cy - 55], [cx - 95, cy + 55],
    [cx, cy - 80], [cx, cy], [cx, cy + 80],
    [cx + 95, cy - 55], [cx + 95, cy + 55]
  ];
  const links = [
    [0, 2], [0, 3], [1, 3], [1, 4],
    [2, 5], [3, 5], [3, 6], [4, 6]
  ];
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.75)';
  ctx.lineWidth = 8;
  links.forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[a][0], nodes[a][1]);
    ctx.lineTo(nodes[b][0], nodes[b][1]);
    ctx.stroke();
  });
  nodes.forEach(([nx, ny], idx) => {
    ctx.beginPath();
    ctx.arc(nx, ny, idx === 3 ? 22 : 16, 0, Math.PI * 2);
    ctx.fillStyle = idx === 3 ? '#ffffff' : '#10b981';
    ctx.fill();
  });

  drawCrispTitle(ctx, 'AI', 'CONSULTANT', 525, 620);
  drawCrispSubtext(ctx, 'AI strategy, custom chatbots', '& workflow automation.', 705, 758);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// FACE 3 (LEFT): APP DEVELOPMENT
function createAppDevFaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  drawPanelBase(ctx, '04 / MOBILE APPS', '#38bdf8', '#a78bfa');

  // Crisp smartphone frame icon
  const cx = 512, cy = 295;
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.roundRect(cx - 58, cy - 95, 116, 190, 24);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(cx - 24, cy - 76, 48, 8, 4);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy + 70, 9, 0, Math.PI * 2);
  ctx.fill();

  drawCrispTitle(ctx, 'APP', 'DEVELOPMENT', 525, 620);
  drawCrispSubtext(ctx, 'Smooth iOS & Android apps', 'built for daily reliability.', 705, 758);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// FACE 4 (BACK): BRANDING & UI DESIGN
function createBrandingFaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  drawPanelBase(ctx, '05 / DESIGN SYSTEMS', '#a78bfa', '#38bdf8');

  // Crisp pen nib / diamond design icon
  const cx = 512, cy = 295;
  ctx.strokeStyle = '#a78bfa';
  ctx.lineWidth = 12;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 92);
  ctx.lineTo(cx + 76, cy + 10);
  ctx.lineTo(cx + 38, cy + 88);
  ctx.lineTo(cx - 38, cy + 88);
  ctx.lineTo(cx - 76, cy + 10);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy + 8, 18, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  drawCrispTitle(ctx, 'BRANDING', '& UI DESIGN', 525, 620);
  drawCrispSubtext(ctx, 'Visual identity, logos &', 'clean interface systems.', 705, 758);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// FACE 5 (BOTTOM): DIGITAL MARKETING
function createMarketingFaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  drawPanelBase(ctx, '06 / GROWTH', '#ff6b00', '#10b981');

  // Clean ascending trend arrow icon
  const cx = 512, cy = 295;
  ctx.strokeStyle = '#ff6b00';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 105, cy + 65);
  ctx.lineTo(cx - 30, cy - 5);
  ctx.lineTo(cx + 22, cy + 32);
  ctx.lineTo(cx + 100, cy - 62);
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx + 52, cy - 62);
  ctx.lineTo(cx + 100, cy - 62);
  ctx.lineTo(cx + 100, cy - 14);
  ctx.stroke();

  drawCrispTitle(ctx, 'DIGITAL', 'MARKETING', 525, 620);
  drawCrispSubtext(ctx, 'Technical SEO, paid ads &', 'measurable client growth.', 705, 758);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// ============================================
// 3. 3D EXPLODED HOLOGRAPHIC SERVICE CUBE ENGINE
// ============================================
function init3DTechCubeEngine() {
  const container = document.getElementById('hero-cube-container');
  if (!container || typeof THREE === 'undefined') return;

  const cubeScene = new THREE.Scene();
  const cubeCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);

  const cubeRenderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  cubeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  if (THREE.ACESFilmicToneMapping) {
    cubeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    cubeRenderer.toneMappingExposure = 1.25;
  }

  container.innerHTML = '';
  container.appendChild(cubeRenderer.domElement);

  function updateResponsiveDimensions() {
    const parent = container.parentElement;
    const parentWidth = parent ? parent.clientWidth : window.innerWidth;
    const maxAllowedWidth = Math.max(260, Math.min(window.innerWidth - 24, parentWidth || (window.innerWidth - 24)));
    const w = container.clientWidth > 0 ? Math.min(container.clientWidth, maxAllowedWidth) : maxAllowedWidth;
    const h = window.innerWidth <= 360 ? 280 : (window.innerWidth < 480 ? 310 : (window.innerWidth < 768 ? 350 : 440));
    cubeCamera.aspect = w / h;
    
    // Balanced optical distance: maximizes text clarity without any corner clipping during 3D rotation
    if (w <= 360 || window.innerWidth <= 360) {
      cubeCamera.position.set(0, 0, 4.85);
    } else if (w < 480 || window.innerWidth < 480) {
      cubeCamera.position.set(0, 0, 4.85);
    } else if (w < 768 || window.innerWidth < 768) {
      cubeCamera.position.set(0, 0, 4.95);
    } else {
      cubeCamera.position.set(0, 0, 5.1);
    }
    cubeCamera.updateProjectionMatrix();
    cubeRenderer.setSize(w, h);
    if (cubeRenderer.domElement) {
      cubeRenderer.domElement.style.maxWidth = '100%';
      cubeRenderer.domElement.style.height = 'auto';
      cubeRenderer.domElement.style.display = 'block';
    }
  }

  updateResponsiveDimensions();

  // Master Group for Hover, Parallax & Drag Physics
  const cubeGroup = new THREE.Group();
  cubeScene.add(cubeGroup);

  // Maximum Anisotropy for Razor-Sharp Angled Textures
  const maxAnisotropy = cubeRenderer.capabilities.getMaxAnisotropy();

  // 6 Interactive Service Panels (Mapped 1:1 to Service Facility Modal)
  const panelConfigs = [
    {
      name: 'front',
      serviceIdx: 0,
      texture: createWebDevFaceTexture(),
      pos: [0, 0, 1.18],
      rot: [0, 0, 0],
      edgeColor: 0x38bdf8
    },
    {
      name: 'top',
      serviceIdx: 1,
      texture: create3DDesignFaceTexture(),
      pos: [0, 1.18, 0],
      rot: [-Math.PI / 2, 0, 0],
      edgeColor: 0xff6b00
    },
    {
      name: 'right',
      serviceIdx: 2,
      texture: createAIConsultantFaceTexture(),
      pos: [1.18, 0, 0],
      rot: [0, Math.PI / 2, 0],
      edgeColor: 0x10b981
    },
    {
      name: 'left',
      serviceIdx: 3,
      texture: createAppDevFaceTexture(),
      pos: [-1.18, 0, 0],
      rot: [0, -Math.PI / 2, 0],
      edgeColor: 0x38bdf8
    },
    {
      name: 'back',
      serviceIdx: 4,
      texture: createBrandingFaceTexture(),
      pos: [0, 0, -1.18],
      rot: [0, Math.PI, 0],
      edgeColor: 0xa78bfa
    },
    {
      name: 'bottom',
      serviceIdx: 5,
      texture: createMarketingFaceTexture(),
      pos: [0, -1.18, 0],
      rot: [Math.PI / 2, 0, 0],
      edgeColor: 0xff6b00
    }
  ];

  // Helper: Smooth Rounded Rectangle Shape for Tactile Curved Cube Panels
  function createRoundedRectShape(w, h, r) {
    const shape = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);
    return shape;
  }

  const panelSize = 2.16;
  const cornerRadius = 0.24;
  const roundedShape = createRoundedRectShape(panelSize, panelSize, cornerRadius);

  // Curved Beveled 3D Backing Body
  const bevelBodyGeo = new THREE.ExtrudeGeometry(roundedShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.036,
    bevelSize: 0.036,
    bevelSegments: 5,
    curveSegments: 18
  });
  bevelBodyGeo.center();

  // Matching Curved Front Display Surface with Clean [0..1] UVs
  const frontFaceGeo = new THREE.ShapeGeometry(roundedShape, 18);
  const posAttr = frontFaceGeo.attributes.position;
  const uvs = new Float32Array(posAttr.count * 2);
  for (let i = 0; i < posAttr.count; i++) {
    uvs[i * 2] = (posAttr.getX(i) + panelSize / 2) / panelSize;
    uvs[i * 2 + 1] = (posAttr.getY(i) + panelSize / 2) / panelSize;
  }
  frontFaceGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

  // Smooth Curved Rim LineLoop Geometry
  const rimPts2D = roundedShape.getSpacedPoints(80);
  const rimPts3D = rimPts2D.map(p => new THREE.Vector3(p.x, p.y, 0.059));
  const curvedRimGeo = new THREE.BufferGeometry().setFromPoints(rimPts3D);

  const interactivePanels = [];

  panelConfigs.forEach(cfg => {
    // Enable Anisotropic Filtering on Every Texture
    cfg.texture.anisotropy = maxAnisotropy;
    cfg.texture.generateMipmaps = true;
    cfg.texture.minFilter = THREE.LinearMipmapLinearFilter;
    cfg.texture.magFilter = THREE.LinearFilter;
    cfg.texture.needsUpdate = true;

    const panelAssembly = new THREE.Group();
    panelAssembly.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    panelAssembly.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);

    // Sleek dark titanium curved beveled chassis
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x091326,
      metalness: 0.88,
      roughness: 0.22
    });
    const bodyMesh = new THREE.Mesh(bevelBodyGeo, bodyMat);
    bodyMesh.userData = { serviceIdx: cfg.serviceIdx, faceName: cfg.name };
    panelAssembly.add(bodyMesh);

    // Self-Illuminating Curved Front Display Face
    const frontFaceMat = new THREE.MeshBasicMaterial({
      map: cfg.texture,
      transparent: true,
      opacity: 0.99
    });
    const frontMesh = new THREE.Mesh(frontFaceGeo, frontFaceMat);
    frontMesh.position.z = 0.058;
    frontMesh.userData = { serviceIdx: cfg.serviceIdx, faceName: cfg.name };
    panelAssembly.add(frontMesh);

    // Glowing Smooth Curved Accent Rim
    const rimMat = new THREE.LineBasicMaterial({
      color: cfg.edgeColor,
      transparent: true,
      opacity: 0.78
    });
    const rimLoop = new THREE.LineLoop(curvedRimGeo, rimMat);
    panelAssembly.add(rimLoop);

    interactivePanels.push(frontMesh, bodyMesh);
    cubeGroup.add(panelAssembly);
  });

  // Central Glowing Quantum Plasma Core
  const coreGeo = new THREE.OctahedronGeometry(0.78, 0);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x00f0ff,
    emissive: 0x10b981,
    emissiveIntensity: 0.7,
    roughness: 0.08,
    metalness: 0.85,
    clearcoat: 1.0,
    flatShading: true
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  cubeGroup.add(coreMesh);

  // Internal Point Light Radiating from the Core Through the Panel Gaps
  const innerLight = new THREE.PointLight(0x00f0ff, 4.5, 6.0);
  cubeGroup.add(innerLight);

  // Metallic Connector Struts from Core to Panel Vertices
  const strutGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.45, 8);
  const strutMat = new THREE.MeshStandardMaterial({
    color: 0x0a1628,
    metalness: 0.95,
    roughness: 0.2
  });
  const strutOffsets = [
    [0.7, 0.7, 0.7], [-0.7, 0.7, 0.7], [0.7, -0.7, 0.7], [-0.7, -0.7, 0.7],
    [0.7, 0.7, -0.7], [-0.7, 0.7, -0.7], [0.7, -0.7, -0.7], [-0.7, -0.7, -0.7]
  ];
  strutOffsets.forEach(([sx, sy, sz]) => {
    const strut = new THREE.Mesh(strutGeo, strutMat);
    strut.position.set(sx * 0.7, sy * 0.7, sz * 0.7);
    strut.lookAt(0, 0, 0);
    cubeGroup.add(strut);
  });

  // Ambient Quantum Stardust (40 glowing motes)
  const particleCount = 40;
  const pGeo = new THREE.BufferGeometry();
  const pPositions = new Float32Array(particleCount * 3);
  const pColors = new Float32Array(particleCount * 3);
  const pPalette = [new THREE.Color(0x10b981), new THREE.Color(0x00f0ff), new THREE.Color(0xffffff)];

  for (let i = 0; i < particleCount; i++) {
    const r = 0.9 + Math.random() * 1.6;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);

    pPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pPositions[i * 3 + 2] = r * Math.cos(phi);

    const c = pPalette[Math.floor(Math.random() * pPalette.length)];
    pColors[i * 3]     = c.r;
    pColors[i * 3 + 1] = c.g;
    pColors[i * 3 + 2] = c.b;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending
  });
  const quantumDust = new THREE.Points(pGeo, pMat);
  cubeScene.add(quantumDust);

  // Holographic Concentric Floor Projection Pedestal
  const projCanvas = document.createElement('canvas');
  projCanvas.width = 512;
  projCanvas.height = 512;
  const pCtx = projCanvas.getContext('2d');
  
  // Soft Drop Shadow
  const pShadow = pCtx.createRadialGradient(256, 256, 15, 256, 256, 230);
  pShadow.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
  pShadow.addColorStop(0.35, 'rgba(16, 185, 129, 0.28)');
  pShadow.addColorStop(0.65, 'rgba(0, 240, 255, 0.10)');
  pShadow.addColorStop(1, 'transparent');
  pCtx.fillStyle = pShadow;
  pCtx.fillRect(0, 0, 512, 512);

  // Outer Glowing Ring
  pCtx.strokeStyle = 'rgba(16, 185, 129, 0.6)';
  pCtx.lineWidth = 2.5;
  pCtx.shadowColor = '#10b981';
  pCtx.shadowBlur = 14;
  pCtx.beginPath();
  pCtx.arc(256, 256, 210, 0, Math.PI * 2);
  pCtx.stroke();
  pCtx.shadowBlur = 0;

  // Segmented Cyan Ring
  pCtx.strokeStyle = 'rgba(0, 240, 255, 0.5)';
  pCtx.lineWidth = 1.5;
  pCtx.setLineDash([8, 14]);
  pCtx.beginPath();
  pCtx.arc(256, 256, 175, 0, Math.PI * 2);
  pCtx.stroke();
  pCtx.setLineDash([]);

  // Coordinates
  pCtx.font = '600 12px "JetBrains Mono", monospace';
  pCtx.fillStyle = 'rgba(16, 185, 129, 0.75)';
  pCtx.textAlign = 'center';
  pCtx.textBaseline = 'middle';
  pCtx.fillText('000°', 256, 38);
  pCtx.fillText('090°', 474, 256);
  pCtx.fillText('180°', 256, 474);
  pCtx.fillText('270°', 38, 256);

  const projTex = new THREE.CanvasTexture(projCanvas);
  const shadowGeo = new THREE.PlaneGeometry(3.8, 3.8);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: projTex,
    transparent: true,
    opacity: 0.85,
    depthWrite: false
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = -2.1;
  cubeScene.add(contactShadow);

  // Dynamic 3-Point Studio Lighting
  const ambLight = new THREE.AmbientLight(0xffffff, 1.4);
  cubeScene.add(ambLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
  keyLight.position.set(6, 8, 7);
  cubeScene.add(keyLight);

  const fillLightCyan = new THREE.PointLight(0x00f0ff, 2.5, 12);
  fillLightCyan.position.set(-5, 4, 4);
  cubeScene.add(fillLightCyan);

  const rimLightWarm = new THREE.PointLight(0x10b981, 2.2, 10);
  rimLightWarm.position.set(5, -4, 4);
  cubeScene.add(rimLightWarm);

  // Interactive Drag, Hover, Parallax Tilt & Click-to-Open Facility Raycaster
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  let isDraggingCube = false;
  let isHovered = false;
  let pointerDownPos = { x: 0, y: 0 };
  let prevPointer = { x: 0, y: 0 };
  let velocity = { x: 0, y: 0.0045 };
  let targetTilt = { x: 0, y: 0 };

  const domEl = cubeRenderer.domElement;
  domEl.style.touchAction = 'pan-y';
  domEl.style.cursor = 'grab';

  domEl.addEventListener('pointerdown', (e) => {
    isDraggingCube = true;
    pointerDownPos = { x: e.clientX, y: e.clientY };
    prevPointer = { x: e.clientX, y: e.clientY };
    velocity = { x: 0, y: 0 };
    domEl.style.cursor = 'grabbing';
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDraggingCube) return;
    const deltaX = e.clientX - prevPointer.x;
    const deltaY = e.clientY - prevPointer.y;

    velocity.y = deltaX * 0.0075;
    velocity.x = deltaY * 0.0075;

    cubeGroup.rotation.y += velocity.y;
    cubeGroup.rotation.x += velocity.x;

    prevPointer = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDraggingCube) return;
    isDraggingCube = false;
    domEl.style.cursor = 'pointer';

    // Detect clean click/tap (< 8px movement) to open clicked face's facility modal
    const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moveDist < 8) {
      const rect = domEl.getBoundingClientRect();
      if (
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom
      ) {
        pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNDC, cubeCamera);
        const hits = raycaster.intersectObjects(interactivePanels, false);
        if (hits.length > 0 && typeof hits[0].object.userData.serviceIdx === 'number') {
          openServiceModal(hits[0].object.userData.serviceIdx);
        }
      }
    }
  });

  window.addEventListener('pointercancel', () => {
    isDraggingCube = false;
    domEl.style.cursor = 'grab';
  });

  // Slow down on container hover for comfortable reading of services
  container.addEventListener('mouseenter', () => {
    isHovered = true;
  });

  container.addEventListener('mouseleave', () => {
    isHovered = false;
    targetTilt.x = 0;
    targetTilt.y = 0;
  });

  // Parallax Tilt (desktop only - ignored on touch)
  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetTilt.y = nx * 0.22;
    targetTilt.x = -ny * 0.22;
  });

  window.addEventListener('resize', updateResponsiveDimensions);
  window.addEventListener('orientationchange', () => {
    setTimeout(updateResponsiveDimensions, 150);
  });

  // Cinematic Zero-G Levitation & Rotation Loop
  const clock = new THREE.Clock();
  function animateCube() {
    requestAnimationFrame(animateCube);
    const time = clock.getElapsedTime();

    // Zero-G Levitation
    const hoverY = Math.sin(time * 1.5) * 0.09;
    cubeGroup.position.y = hoverY;

    // Contact shadow sync
    contactShadow.scale.setScalar(1.0 - hoverY * 0.22);
    contactShadow.material.opacity = 0.85 - hoverY * 0.18;
    contactShadow.rotation.z = time * 0.05;

    // Smooth Glide Rotation
    if (!isDraggingCube) {
      const baseSpeed = isHovered ? 0.0008 : 0.0045; // Gentle reading speed on hover
      velocity.x *= 0.95;
      velocity.y = velocity.y * 0.95 + baseSpeed * 0.05;
      cubeGroup.rotation.y += velocity.y;
      cubeGroup.rotation.x += velocity.x + (targetTilt.x - cubeGroup.rotation.x) * 0.04;
      cubeGroup.rotation.z += (targetTilt.y - cubeGroup.rotation.z) * 0.04;
    }

    // Inner Quantum Diamond Core Spin & Breath
    coreMesh.rotation.x += 0.015;
    coreMesh.rotation.y += 0.020;
    innerLight.intensity = 3.8 + Math.sin(time * 2.8) * 0.8;

    // Quantum Dust Orbit
    quantumDust.rotation.y = time * 0.08;

    cubeRenderer.render(cubeScene, cubeCamera);
  }

  animateCube();
}

// ============================================
// 3. CANVAS TEXTURE GENERATOR FOR HIGH-RES EXPRESSIVE VISOR (VIPER BOT)
// ============================================
function createRobotVisorTexture(eyeState = 'happy') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 256);

  // Smooth pill-shaped obsidian glass visor with subtle top glass reflection
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(14, 14, 484, 228, 96);
  ctx.clip();

  const bgGrad = ctx.createRadialGradient(256, 110, 15, 256, 128, 265);
  bgGrad.addColorStop(0, '#0f1c34');
  bgGrad.addColorStop(0.7, '#060c18');
  bgGrad.addColorStop(1, '#02050c');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle curved top glass highlight reflection
  const sheenGrad = ctx.createLinearGradient(0, 14, 0, 110);
  sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
  sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheenGrad;
  ctx.beginPath();
  ctx.ellipse(256, 42, 200, 44, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 22;

  if (eyeState === 'happy') {
    ctx.strokeStyle = '#38bdf8';
    ctx.shadowColor = '#38bdf8';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';

    ctx.beginPath(); ctx.arc(165, 134, 42, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.beginPath(); ctx.arc(347, 134, 42, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();

    ctx.strokeStyle = '#10b981';
    ctx.shadowColor = '#10b981';
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(256, 172, 26, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  } else if (eyeState === 'smart') {
    ctx.fillStyle = '#38bdf8';
    ctx.shadowColor = '#38bdf8';

    ctx.beginPath(); ctx.ellipse(160, 120, 36, 45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(352, 120, 36, 45, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(172, 108, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(364, 108, 12, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(256, 175, 20, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  } else if (eyeState === 'star') {
    ctx.fillStyle = '#ff6b00';
    ctx.shadowColor = '#ff6b00';

    ctx.beginPath(); ctx.arc(160, 120, 42, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(352, 120, 42, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(175, 105, 14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(367, 105, 14, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#ff6b00';
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(256, 170, 30, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  } else if (eyeState === 'love') {
    ctx.fillStyle = '#ec4899';
    ctx.shadowColor = '#ec4899';

    ctx.beginPath(); ctx.arc(160, 120, 40, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(352, 120, 40, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(172, 108, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(364, 108, 12, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(256, 175, 22, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  } else {
    ctx.fillStyle = '#10b981';
    ctx.shadowColor = '#10b981';

    ctx.beginPath(); ctx.arc(160, 125, 40, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(352, 125, 40, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(174, 112, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(366, 112, 12, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();

  // Crisp subtle cyan rim around the pill visor
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(14, 14, 484, 228, 96);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function createChestLogoTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#060913';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#10b981';
  ctx.shadowColor = '#10b981';
  ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.arc(128, 128, 110, 0, Math.PI * 2); ctx.fill();

  drawVectorTridentLogo(ctx, 128, 128, 0.8, '#ffffff');

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// ============================================
// 4. ULTRA-ATTRACTIVE 3D SCI-FI AI ROBOT ("VIPER BOT")
// ============================================
let robotScene, robotCamera, robotRenderer, robotGroup;
let headGroup, armLeft, armRight, hoverRing1, hoverRing2, chestBadgeMat;
let visorMaterial, currentEyeState = 'happy';
let stickyViewportEl;

let targetRobotRot = (typeof THREE !== 'undefined') ? new THREE.Euler(0, 0, 0) : { x: 0, y: 0, z: 0 };

let isDraggingRobot = false;
let previousPointerPos = { x: 0, y: 0 };
let manualRotation = { x: 0, y: 0 };
let armWaveTime = 0;

function init3DAIRobotEngine() {
  const container = document.getElementById('cube-canvas-container');
  stickyViewportEl = document.getElementById('sticky-3d-viewport');
  if (!container || typeof THREE === 'undefined') return;

  const width = container.clientWidth || 440;
  const height = container.clientHeight || 380;

  robotScene = new THREE.Scene();

  robotCamera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  robotCamera.position.set(0, 0, 7.5);

  robotRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  robotRenderer.setSize(width, height);
  robotRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  if (THREE.ACESFilmicToneMapping) {
    robotRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    robotRenderer.toneMappingExposure = 1.08;
  }

  container.innerHTML = '';
  container.appendChild(robotRenderer.domElement);

  robotGroup = new THREE.Group();
  robotScene.add(robotGroup);

  // Studio-grade physical materials (Pearl Titanium + Brushed Slate + Obsidian Glass + Subtle Neon)
  const pearlCeramicMat = new THREE.MeshPhysicalMaterial({
    color: 0xd8e2f0,
    metalness: 0.22,
    roughness: 0.28,
    clearcoat: 0.9,
    clearcoatRoughness: 0.14
  });
  const slateTitaniumMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.82,
    roughness: 0.28
  });
  const darkChromeMat = new THREE.MeshStandardMaterial({
    color: 0x0b1220,
    metalness: 0.92,
    roughness: 0.14
  });
  const emeraldGlowMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    metalness: 0.5,
    roughness: 0.2,
    emissive: 0x10b981,
    emissiveIntensity: 0.75
  });
  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.5,
    roughness: 0.2,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.7
  });

  // ── HEAD GROUP (Sleek Sculpted Pearl Helmet + Glossy Curved Obsidian Face Visor) ──
  headGroup = new THREE.Group();
  headGroup.position.set(0, 1.08, 0);
  robotGroup.add(headGroup);

  // Outer sculpted pearl-titanium helmet
  const helmetGeo = new THREE.SphereGeometry(0.92, 48, 36);
  const helmetMesh = new THREE.Mesh(helmetGeo, pearlCeramicMat);
  helmetMesh.scale.set(1.16, 0.94, 0.98);
  headGroup.add(helmetMesh);

  // Dark obsidian visor bezel shell sitting cleanly in front of the helmet (zero Z-clipping!)
  const visorBezelGeo = new THREE.SphereGeometry(0.86, 40, 24, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.26, Math.PI * 0.46);
  const visorBezelMat = new THREE.MeshPhysicalMaterial({
    color: 0x050914,
    metalness: 0.4,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });
  const visorBezelMesh = new THREE.Mesh(visorBezelGeo, visorBezelMat);
  visorBezelMesh.rotation.y = Math.PI / 2;
  visorBezelMesh.scale.set(1.06, 0.96, 1.18);
  visorBezelMesh.position.set(0, -0.02, 0.14);
  headGroup.add(visorBezelMesh);

  // Expressive Glowing LED Face Display Plane (Curved seamlessly over the obsidian visor)
  const visorFaceGeo = new THREE.CylinderGeometry(0.96, 0.96, 0.62, 36, 1, true, -Math.PI * 0.27, Math.PI * 0.54);
  visorMaterial = new THREE.MeshBasicMaterial({
    map: createRobotVisorTexture('happy'),
    transparent: true,
    side: THREE.FrontSide
  });
  const visorMesh = new THREE.Mesh(visorFaceGeo, visorMaterial);
  visorMesh.position.set(0, -0.01, 0.05);
  headGroup.add(visorMesh);

  // Sleek Headphone-Style Side Audio Pods (Left & Right)
  const earCupGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.18, 32);
  earCupGeo.rotateZ(Math.PI / 2);
  const earRingGeo = new THREE.TorusGeometry(0.24, 0.025, 16, 32);
  earRingGeo.rotateY(Math.PI / 2);

  const earLeft = new THREE.Mesh(earCupGeo, slateTitaniumMat);
  earLeft.position.set(-1.06, 0.02, 0);
  headGroup.add(earLeft);
  const earLeftRing = new THREE.Mesh(earRingGeo, cyanGlowMat);
  earLeftRing.position.set(-1.16, 0.02, 0);
  headGroup.add(earLeftRing);

  const earRight = new THREE.Mesh(earCupGeo, slateTitaniumMat);
  earRight.position.set(1.06, 0.02, 0);
  headGroup.add(earRight);
  const earRightRing = new THREE.Mesh(earRingGeo, cyanGlowMat);
  earRightRing.position.set(1.16, 0.02, 0);
  headGroup.add(earRightRing);

  // Minimal Sculpted Top Sensor Fin (Replaces cartoon floating halo)
  const antennaStem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.28, 16), slateTitaniumMat);
  antennaStem.position.set(0, 0.96, -0.05);
  headGroup.add(antennaStem);
  const antennaBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 20), emeraldGlowMat);
  antennaBeacon.position.set(0, 1.12, -0.05);
  headGroup.add(antennaBeacon);

  // ── TORSO & NECK GROUP (Sculpted Tapered Pearl Shell + Titanium Collar) ──
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, -0.28, 0);
  robotGroup.add(bodyGroup);

  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 0.34, 24), darkChromeMat);
  neckMesh.position.set(0, 0.84, 0);
  bodyGroup.add(neckMesh);

  // Tapered collar ring
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 16, 36), slateTitaniumMat);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.set(0, 0.72, 0);
  bodyGroup.add(collarRing);

  // Sculpted smooth capsule-like torso
  const torsoPts = [
    new THREE.Vector2(0.01, -0.96),
    new THREE.Vector2(0.42, -0.88),
    new THREE.Vector2(0.68, -0.52),
    new THREE.Vector2(0.84, 0.05),
    new THREE.Vector2(0.82, 0.48),
    new THREE.Vector2(0.56, 0.74),
    new THREE.Vector2(0.01, 0.78)
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPts, 48);
  const torsoMesh = new THREE.Mesh(torsoGeo, pearlCeramicMat);
  torsoMesh.scale.set(1.02, 1.0, 0.88);
  bodyGroup.add(torsoMesh);

  // Recessed Titanium Chest Core & Viper Emblem
  const coreHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.40, 0.1, 32), slateTitaniumMat);
  coreHousing.rotation.x = Math.PI / 2;
  coreHousing.position.set(0, 0.22, 0.70);
  bodyGroup.add(coreHousing);

  const chestBadgeGeo = new THREE.CylinderGeometry(0.30, 0.30, 0.06, 32);
  chestBadgeGeo.rotateX(Math.PI / 2);
  chestBadgeMat = new THREE.MeshBasicMaterial({ map: createChestLogoTexture(), side: THREE.FrontSide });
  const chestBadgeMesh = new THREE.Mesh(chestBadgeGeo, chestBadgeMat);
  chestBadgeMesh.position.set(0, 0.22, 0.75);
  bodyGroup.add(chestBadgeMesh);

  const coreRingMesh = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.026, 16, 36), emeraldGlowMat);
  coreRingMesh.position.set(0, 0.22, 0.75);
  bodyGroup.add(coreRingMesh);

  // ── ARTICULATED CURVED ARMS (Connected Shoulder -> Upper Arm -> Elbow Ring -> Forearm/Hand) ──
  function createSculptedArm(side) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.96, 0.42, 0.02);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), slateTitaniumMat);
    arm.add(shoulder);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.46, 20), pearlCeramicMat);
    upperArm.position.set(side * 0.10, -0.24, 0.05);
    upperArm.rotation.z = side * 0.28;
    arm.add(upperArm);

    const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 20), darkChromeMat);
    elbowJoint.position.set(side * 0.18, -0.46, 0.10);
    arm.add(elbowJoint);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.42, 20), pearlCeramicMat);
    forearm.position.set(side * 0.16, -0.68, 0.22);
    forearm.rotation.x = -0.45;
    forearm.rotation.z = -side * 0.12;
    arm.add(forearm);

    const handTip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), cyanGlowMat);
    handTip.position.set(side * 0.14, -0.88, 0.32);
    arm.add(handTip);

    return arm;
  }

  armLeft = createSculptedArm(-1);
  bodyGroup.add(armLeft);

  armRight = createSculptedArm(1);
  bodyGroup.add(armRight);

  // ── SUBTLE HOLOGRAPHIC HOVER THRUSTER RINGS (Refined Cyan & Emerald, No Cartoon Yellow) ──
  const ring1Geo = new THREE.TorusGeometry(0.76, 0.028, 16, 48);
  hoverRing1 = new THREE.Mesh(ring1Geo, cyanGlowMat);
  hoverRing1.rotation.x = Math.PI / 2;
  hoverRing1.position.set(0, -1.32, 0);
  robotGroup.add(hoverRing1);

  const ring2Geo = new THREE.TorusGeometry(1.02, 0.018, 16, 48);
  hoverRing2 = new THREE.Mesh(ring2Geo, emeraldGlowMat);
  hoverRing2.rotation.x = Math.PI / 2;
  hoverRing2.position.set(0, -1.46, 0);
  robotGroup.add(hoverRing2);

  // Subtle Ambient Micro-Dust (Refined, not cluttered)
  const pCount = 45;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  const pCols = new Float32Array(pCount * 3);
  const colors = [new THREE.Color(0x10b981), new THREE.Color(0x38bdf8), new THREE.Color(0xe2e8f0)];
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3]     = (Math.random() - 0.5) * 4.2;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 3.6 - 0.3;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
    const c = colors[Math.floor(Math.random() * colors.length)];
    pCols[i * 3]     = c.r;
    pCols[i * 3 + 1] = c.g;
    pCols[i * 3 + 2] = c.b;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCols, 3));
  const pMat = new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending });
  const auraPoints = new THREE.Points(pGeo, pMat);
  robotScene.add(auraPoints);

  // Balanced 3-Point Studio Lighting (Sculpted Highlights & Realistic Depth — Zero White Blowout!)
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0b1224, 0.78);
  robotScene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
  keyLight.position.set(4.5, 6.5, 6);
  robotScene.add(keyLight);

  const rimCyanLight = new THREE.DirectionalLight(0x38bdf8, 0.95);
  rimCyanLight.position.set(-5, 3, -3);
  robotScene.add(rimCyanLight);

  const underGlowLight = new THREE.PointLight(0x10b981, 1.25, 7);
  underGlowLight.position.set(0, -2.1, 2.2);
  robotScene.add(underGlowLight);

  function updateScrollTransforms() {
    const scrollY = window.scrollY || 0;
    const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
    const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

    // Keep docked in bottom-right corner cleanly via CSS. Only update subtle 3D robot rotation.
    if (progress < 0.20) {
      targetRobotRot.set(0, -0.2 + manualRotation.y, 0);
    } else if (progress < 0.45) {
      targetRobotRot.set(0.1, 0.3 + manualRotation.y, 0);
    } else if (progress < 0.70) {
      targetRobotRot.set(0, 0 + manualRotation.y, 0);
    } else if (progress < 0.88) {
      targetRobotRot.set(0.1, -0.3 + manualRotation.y, 0);
    } else {
      targetRobotRot.set(0, 0.2 + manualRotation.y, 0);
    }
  }

  window.addEventListener('scroll', updateScrollTransforms);
  updateScrollTransforms();

  const domEl = robotRenderer.domElement;
  domEl.addEventListener('pointerdown', (e) => {
    isDraggingRobot = true;
    previousPointerPos = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDraggingRobot) return;
    const deltaX = e.clientX - previousPointerPos.x;
    const deltaY = e.clientY - previousPointerPos.y;

    manualRotation.y += deltaX * 0.008;
    manualRotation.x += deltaY * 0.008;

    previousPointerPos = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointerup', () => { isDraggingRobot = false; });

  // CLICK VIPER BOT: SPEAKS OUT LOUD!
  domEl.addEventListener('click', () => {
    armWaveTime = 3.0;
    playSciFiBeep('chirp');
    const randomQuote = ROBOT_VOICE_QUOTES[Math.floor(Math.random() * ROBOT_VOICE_QUOTES.length)];
    appendBotChatMessage(randomQuote);
    speakRobotMessage(randomQuote);

    visorMaterial.map = createRobotVisorTexture('star');
    visorMaterial.needsUpdate = true;

    setTimeout(() => {
      visorMaterial.map = createRobotVisorTexture(currentEyeState);
      visorMaterial.needsUpdate = true;
    }, 3500);
  });

  // QUICK ACTION BUTTONS
  const actionBtns = document.querySelectorAll('.bot-action-btn');
  actionBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      playSciFiBeep('chirp');
      armWaveTime = 3.0;
      const actionKey = btn.getAttribute('data-action');
      const topicData = TOPIC_VOICE_RESPONSES[actionKey];

      if (topicData) {
        appendBotChatMessage(topicData.message);
        speakRobotMessage(topicData.message);

        visorMaterial.map = createRobotVisorTexture(topicData.eyeState);
        visorMaterial.needsUpdate = true;

        setTimeout(() => {
          visorMaterial.map = createRobotVisorTexture(currentEyeState);
          visorMaterial.needsUpdate = true;
        }, 4000);
      }

      if (actionKey === 'whatsapp') {
        setTimeout(() => {
          if (typeof window.openViperWhatsAppBookingModal === 'function') {
            window.openViperWhatsAppBookingModal();
          }
        }, 800);
      }
    });
  });

  window.addEventListener('resize', () => {
    const w = container.clientWidth || 440;
    const h = container.clientHeight || 380;
    robotCamera.aspect = w / h;
    robotCamera.updateProjectionMatrix();
    robotRenderer.setSize(w, h);
  });

  const clock = new THREE.Clock();
  function animateRobot() {
    requestAnimationFrame(animateRobot);
    const elapsedTime = clock.getElapsedTime();

    const hoverY = Math.sin(elapsedTime * 2.4) * 0.14;
    robotGroup.position.y += (hoverY - robotGroup.position.y) * 0.08;

    robotGroup.rotation.y += (targetRobotRot.y - robotGroup.rotation.y) * 0.08;
    robotGroup.rotation.x += (targetRobotRot.x + manualRotation.x - robotGroup.rotation.x) * 0.08;

    headGroup.rotation.y = Math.sin(elapsedTime * 1.4) * 0.18;
    headGroup.rotation.z = Math.cos(elapsedTime * 1.6) * 0.06;

    if (armWaveTime > 0) {
      armWaveTime -= 0.02;
      armRight.rotation.z = Math.sin(elapsedTime * 14) * 0.6 + 0.6;
      armLeft.rotation.z = -Math.sin(elapsedTime * 14) * 0.6 - 0.6;
    } else {
      armRight.rotation.z = Math.sin(elapsedTime * 2.2) * 0.12;
      armLeft.rotation.z = -Math.sin(elapsedTime * 2.2) * 0.12;
    }

    hoverRing1.rotation.z = elapsedTime * 1.8;
    hoverRing2.rotation.z = -elapsedTime * 2.0;

    auraPoints.rotation.y = elapsedTime * 0.18;

    robotRenderer.render(robotScene, robotCamera);
  }

  animateRobot();
}

// ============================================
// 5. INTERACTIVE LIVE CHATBOT ENGINE & CLOSE/REOPEN HANDLERS
// ============================================
function appendUserChatMessage(text) {
  const container = document.getElementById('bot-chat-messages');
  if (!container) return;
  const msgEl = document.createElement('div');
  msgEl.className = 'chat-msg user-msg';
  msgEl.textContent = text;
  container.appendChild(msgEl);
  container.scrollTop = container.scrollHeight;
}

function appendBotChatMessage(text) {
  const container = document.getElementById('bot-chat-messages');
  if (!container) return;
  const msgEl = document.createElement('div');
  msgEl.className = 'chat-msg bot-msg';
  msgEl.textContent = text;
  container.appendChild(msgEl);
  container.scrollTop = container.scrollHeight;
}

function getBotAIResponse(query) {
  const q = query.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('rate') || q.includes('how much') || q.includes('package')) {
    return {
      text: "💎 Our pricing packages: Startup Launch at Rs 10,000, Scale & Business at Rs 30,000, and Enterprise Custom at Rs 50,000+! Need a custom quote?",
      eyeState: 'love'
    };
  } else if (q.includes('contact') || q.includes('phone') || q.includes('whatsapp') || q.includes('number') || q.includes('email') || q.includes('subash')) {
    return {
      text: "You can reach Lead Architect Subash Bhandari directly on WhatsApp at +977 9763876490, or email info@viperintelligence.com.np / hello@viperintelligence.com.np.",
      eyeState: 'smart'
    };
  } else if (q.includes('rohan') || q.includes('founder') || q.includes('team') || q.includes('who built')) {
    return {
      text: "Viper Intelligence is founded by Subash Bhandari (Lead Architect) & Rohan Aacharya (Lead Engineer) in Kohalpur, Banke.",
      eyeState: 'happy'
    };
  } else if (q.includes('service') || q.includes('web') || q.includes('app') || q.includes('3d') || q.includes('ai') || q.includes('brand') || q.includes('marketing')) {
    return {
      text: "We provide Web Development, App Development, 3D Design & WebGL, AI Consulting, Branding & UI Design, and Digital Marketing.",
      eyeState: 'smart'
    };
  } else if (q.includes('project') || q.includes('ielts') || q.includes('pte') || q.includes('magic') || q.includes('menu') || q.includes('cafe') || q.includes('dental') || q.includes('work')) {
    return {
      text: "Check out our 5 live client platforms: Master PTE AI (pte-self.vercel.app), Master IELTS AI (masterieltsai.com), Magic Moment Restaurant digital menu (magicmomentsrestro.netlify.app), Crafted Coffee & Cafe, and Angel Family Dentistry!",
      eyeState: 'star'
    };
  } else if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('namaste')) {
    return {
      text: "👋 Namaste & Hello! I am VIPER BOT (Alex). How can I assist you with your software development goals today?",
      eyeState: 'happy'
    };
  } else {
    return {
      text: `🤖 Thanks for your question about "${query}"! Feel free to click our contact section or chat directly with Subash Bhandari on WhatsApp at +977 9763876490!`,
      eyeState: 'smart'
    };
  }
}

function initLiveChatbotEngine() {
  const chatForm = document.getElementById('bot-chat-form');
  const chatInput = document.getElementById('bot-chat-input');
  const closeBtn = document.getElementById('close-bot-bubble-btn');
  const reopenBtn = document.getElementById('reopen-bot-btn');
  const viewport = document.getElementById('sticky-3d-viewport');

  // Enforce minimized state on startup
  if (viewport && reopenBtn) {
    viewport.classList.add('minimized');
    reopenBtn.classList.remove('hidden');
  }

  // Close / Minimize Bot Bubble
  if (closeBtn && viewport && reopenBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playSciFiBeep('chirp');
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      viewport.classList.add('minimized');
      reopenBtn.classList.remove('hidden');
    });

    reopenBtn.addEventListener('click', () => {
      playSciFiBeep('chirp');
      viewport.classList.remove('minimized');
      reopenBtn.classList.add('hidden');
      // Quiet reopening without unsolicited text-to-speech
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userText = chatInput.value.trim();
      if (!userText) return;

      appendUserChatMessage(userText);
      chatInput.value = '';
      playSciFiBeep('chirp');
      armWaveTime = 3.0;

      setTimeout(() => {
        const botReply = getBotAIResponse(userText);
        appendBotChatMessage(botReply.text);
        speakRobotMessage(botReply.text);

        if (visorMaterial) {
          visorMaterial.map = createRobotVisorTexture(botReply.eyeState);
          visorMaterial.needsUpdate = true;

          setTimeout(() => {
            visorMaterial.map = createRobotVisorTexture(currentEyeState);
            visorMaterial.needsUpdate = true;
          }, 3500);
        }
      }, 500);
    });
  }
}

// ============================================
// 6. INTERACTIVE 3D TILT & PARALLAX ENGINE FOR CARDS
// ============================================
function init3DCardParallaxEngine() {
  const cards = document.querySelectorAll('.service-card, .project-showcase-card, .pricing-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
      
      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;
      card.style.setProperty('--glare-x', `${percentX}%`);
      card.style.setProperty('--glare-y', `${percentY}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}

// ============================================
// 7. SERVICE MODAL CONTROLLER
// ============================================
const SERVICES_MODAL_DATA = [
  {
    id: 0, title: 'Web Development', category: '01 / FULL-STACK WEB', icon: '</>',
    image: '/assets/cafe.webp',
    example: 'Live Work: Crafted Coffee & Magic Moment Digital Menu',
    bestFor: 'Startups, clinics, restaurants, and businesses that want a fast, custom website or full-stack web portal with zero bloated templates.',
    timeline: '1–3 Weeks • Starting Rs 10,000',
    desc: 'Custom websites, online ordering portals, SaaS dashboards, and fast web apps built with React, Next.js, and Node.js — handed over with 100% full Git source code.',
    features: ['✓ Responsive React & Next.js web applications', '✓ Custom backend APIs & admin dashboards', '✓ Fast page loads & SEO-ready structure', '✓ 100% source code & Git repo handover'],
    tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js']
  },
  {
    id: 1, title: '3D Design & WebGL', category: '02 / 3D STUDIO', icon: '3D',
    image: '/assets/project6.webp',
    example: 'Live Work: Interactive 3D Hero Scenes & Product Models',
    bestFor: 'Brands, real estate, and product launches looking to stand out with interactive 3D visuals that run smoothly right in the browser.',
    timeline: '1–2 Weeks • Custom / Add-on Rs 8,000+',
    desc: 'Interactive Three.js web experiences, 3D product showcases, and custom 3D brand assets built with Three.js and Blender — optimized for both desktop and mobile.',
    features: ['✓ Interactive Three.js & WebGL hero scenes', '✓ Custom 3D product modeling & studio lighting', '✓ 3D brand icons & motion visual assets', '✓ Smooth mobile-friendly WebGL performance'],
    tech: ['Three.js', 'Blender', 'Spline', 'WebGL', 'GLSL']
  },
  {
    id: 2, title: 'AI Consultant', category: '03 / AI ADVISORY & SYSTEMS', icon: 'AI',
    image: '/assets/master_pte.webp',
    example: 'Live Work: Master PTE AI & Master IELTS AI Platforms',
    bestFor: 'Institutes, SaaS founders, and businesses automating customer support, AI tutoring, exam grading, or internal document workflows.',
    timeline: '2–4 Weeks • Custom / Add-on Rs 9,000+',
    desc: 'Practical AI consulting and end-to-end implementation — from custom RAG chatbots trained on your documents to automated scoring engines and AI assistants.',
    features: ['✓ Practical AI strategy & integration roadmap', '✓ Custom RAG chatbots & AI tutors on your data', '✓ Document & customer-support automation', '✓ LLM prompt tuning, guardrails & cost control'],
    tech: ['OpenAI / Gemini APIs', 'Python', 'LangChain', 'pgvector', 'FastAPI']
  },
  {
    id: 3, title: 'App Development', category: '04 / MOBILE APPS', icon: 'APP',
    image: '/assets/project2.webp',
    example: 'Capability: Cross-Platform iOS & Android Mobile Suites',
    bestFor: 'Growing businesses launching customer-facing iOS & Android apps with bookings, local payments, push alerts, and offline caching.',
    timeline: '3–5 Weeks • Starting Rs 22,000',
    desc: 'Cross-platform iOS and Android mobile apps built with React Native and Flutter — smooth animations, offline support, and store-ready builds.',
    features: ['✓ Single codebase for iOS & Android', '✓ Offline caching & push notifications', '✓ Secure auth & eSewa / Khalti / Stripe billing', '✓ App Store & Play Store submission support'],
    tech: ['React Native', 'Flutter', 'TypeScript', 'Firebase', 'REST APIs']
  },
  {
    id: 4, title: 'Branding & UI Design', category: '05 / DESIGN SYSTEMS', icon: 'UI',
    image: '/assets/dental.webp',
    example: 'Live Work: Angel Family Dentistry & Studio Brand Kits',
    bestFor: 'New ventures or rebrands that need a sharp visual identity, memorable logo, clickable Figma prototypes, and a consistent UI system.',
    timeline: '1–2 Weeks • Starting Rs 10,000',
    desc: 'Thoughtful visual identity, logos, Figma prototypes, and reusable component libraries crafted so your brand feels cohesive across every screen.',
    features: ['✓ Logo, typography & color systems', '✓ Wireframes & interactive Figma prototypes', '✓ Accessible UI component libraries', '✓ Pitch decks & social brand kits'],
    tech: ['Figma', 'Illustrator', 'Photoshop', 'Framer', 'Design Tokens']
  },
  {
    id: 5, title: 'Digital Marketing & SEO', category: '06 / GROWTH', icon: 'SEO',
    image: '/assets/master_ielts.webp',
    example: 'Capability: Technical SEO & Lead Generation Funnels',
    bestFor: 'Local and global businesses wanting higher Google rankings, targeted ad campaigns, and steady WhatsApp & website inquiries.',
    timeline: 'Monthly Retainer • Custom Growth Plan',
    desc: 'Honest, data-backed technical SEO, Google Ads, and social media campaigns focused on bringing real leads and measurable ROI.',
    features: ['✓ Technical SEO & Core Web Vitals tuning', '✓ Google Search & Meta ad campaigns', '✓ Landing page conversion optimization', '✓ Monthly analytics & lead tracking'],
    tech: ['Google Analytics 4', 'Search Console', 'Google Ads', 'Meta Ads']
  }
];

function openServiceModal(serviceIdx) {
  const modalBackdrop = document.getElementById('service-modal-backdrop');
  if (!modalBackdrop) return;

  const data = SERVICES_MODAL_DATA[serviceIdx] || SERVICES_MODAL_DATA[0];

  const imgEl = document.getElementById('modal-preview-img');
  if (imgEl && data.image) {
    imgEl.src = data.image;
    imgEl.alt = `${data.title} preview`;
  }
  const exEl = document.getElementById('modal-example-tag');
  if (exEl) exEl.textContent = data.example || '';

  const bestForEl = document.getElementById('modal-best-for');
  if (bestForEl) bestForEl.textContent = data.bestFor || '';

  const timelineEl = document.getElementById('modal-timeline');
  if (timelineEl) timelineEl.textContent = data.timeline || '';

  document.getElementById('modal-icon-badge').textContent = data.icon;
  document.getElementById('modal-category').textContent = data.category;
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-desc').textContent = data.desc;

  const listEl = document.getElementById('modal-features-list');
  listEl.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');

  const pillsEl = document.getElementById('modal-tech-pills');
  pillsEl.innerHTML = data.tech.map(t => `<span>${t}</span>`).join('');

  const tabBtns = document.querySelectorAll('.modal-tab-item');
  tabBtns.forEach((btn, idx) => {
    if (idx === serviceIdx) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  modalBackdrop.classList.add('active');
}

function initModalHandlers() {
  const modalBackdrop = document.getElementById('service-modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');
  const tabBtns = document.querySelectorAll('.modal-tab-item');

  if (closeBtn && modalBackdrop) {
    closeBtn.addEventListener('click', () => { modalBackdrop.classList.remove('active'); });
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) modalBackdrop.classList.remove('active');
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') modalBackdrop.classList.remove('active');
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-service'), 10);
      openServiceModal(idx);
    });
  });
}

// ============================================
// 8. STATS COUNT-UP ANIMATION
// ============================================
function initStatsCounter() {
  const statElements = document.querySelectorAll('.stat-number');
  if (!statElements.length) return;

  function runCounter(el) {
    if (el.getAttribute('data-active') === 'true') return;
    el.setAttribute('data-active', 'true');

    const target = parseInt(el.getAttribute('data-target'), 10);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1600;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeProgress * target);

      el.textContent = `${prefix}${current}${suffix}`;

      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = `${prefix}${target}${suffix}`;
    }

    requestAnimationFrame(update);
  }

  setTimeout(() => {
    statElements.forEach(el => runCounter(el));
  }, 200);
}

// ============================================
// 9. TYPEWRITER EFFECT FOR HERO SUBTITLE
// ============================================
// ============================================
// 8. HERO DYNAMIC TYPING & ROTATING BADGE ANIMATION
// ============================================
function initHeroHeadlineMotion() {
  const phraseEl = document.getElementById('hero-dynamic-phrase');
  const badgeEl = document.getElementById('hero-rotating-badge');

  if (phraseEl) {
    const phrases = [
      'fast web applications',
      'interactive 3D experiences',
      'practical AI solutions',
      'smooth mobile apps',
      'modern digital products'
    ];
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = false;

    function stepType() {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        phraseEl.textContent = current.slice(0, cIdx);
        if (cIdx >= current.length) {
          deleting = true;
          setTimeout(stepType, 2000);
          return;
        }
        setTimeout(stepType, 55);
      } else {
        cIdx--;
        phraseEl.textContent = current.slice(0, Math.max(0, cIdx));
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(stepType, 280);
          return;
        }
        setTimeout(stepType, 30);
      }
    }
    setTimeout(() => { deleting = true; stepType(); }, 2200);
  }

  if (badgeEl) {
    const textEl = badgeEl.querySelector('.hero-badge-text') || badgeEl;
    const badges = ['UNDER SCALE', 'BUILT FOR SPEED', 'WITH 3D & AI', 'ZERO BLOAT'];
    let bIdx = 0;
    setInterval(() => {
      bIdx = (bIdx + 1) % badges.length;
      // Flip current phrase upward & out
      textEl.classList.add('flip-out-up');
      setTimeout(() => {
        // Position next phrase below (upside-down entry) without transition
        textEl.classList.remove('flip-out-up');
        textEl.classList.add('flip-in-prep');
        textEl.textContent = badges[bIdx];
        // Force reflow then smoothly flip up into place
        void textEl.offsetWidth;
        textEl.classList.remove('flip-in-prep');
      }, 320);
    }, 3000);
  }
}

function initTypewriter() {
  const target = document.getElementById('typing-target');
  if (!target) return;

  const phrases = [
    "mobile & web applications",
    "interactive 3D web experiences",
    "practical AI consulting & tools",
    "branding & UI design systems"
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      target.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
    } else {
      target.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
    }

    let delay = isDeleting ? 35 : 75;

    if (!isDeleting && charIdx === currentPhrase.length) {
      delay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 350;
    }

    setTimeout(type, delay);
  }

  type();
}

// ============================================
// 10. NAVBAR SCROLL & ACTIVE LINK HIGHLIGHTER
// ============================================
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  });
}

// ============================================
// 11. DIRECT WHATSAPP DISPATCH FORM SUBMISSION HANDLER
// ============================================
function initFormHandlers() {
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value.trim();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Opening WhatsApp...</span>`;

      const waText = `*🔥 NEW INQUIRY - VIPER INTELLIGENCE*

*👤 Name:* ${name}
*📧 Email:* ${email}
*⚡ Interested Service:* ${service}
*💬 Message:* ${message}

----------------------------------------
Sent via Viper Intelligence Web Portal`;

      const whatsappUrl = `https://wa.me/9779763876490?text=${encodeURIComponent(waText)}`;

      playSciFiBeep('chirp');

      setTimeout(() => {
        window.open(whatsappUrl, '_blank');

        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>Send Message to Subash on WhatsApp</span>`;
        if (formStatus) {
          formStatus.className = 'form-status success';
          formStatus.textContent = '✓ Inquiry prepared! WhatsApp has been opened to chat directly with Subash Bhandari.';
        }
        contactForm.reset();
      }, 800);
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for subscribing to Viper Intelligence updates!');
      newsletterForm.reset();
    });
  }
}

// Mobile Menu Toggle
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleBtn.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Auto-close drawer when any link is clicked
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        toggleBtn.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleBtn.classList.remove('active');
        navMenu.classList.remove('open');
      }
    });
  }
}

// ============================================
// INTERACTIVE PROJECT COST CALCULATOR (SERVICES.HTML)
// ============================================
function initCostCalculator() {
  const calcContainer = document.querySelector('.calculator-wrapper');
  const totalDisplay = document.getElementById('calc-total-display');
  const breakdownList = document.getElementById('calc-breakdown-list');
  const dispatchBtn = document.getElementById('btn-dispatch-calc-whatsapp');

  if (!calcContainer || !totalDisplay) return;

  function calculateAndRender() {
    // 1. Selected Platform
    const selectedPlatform = document.querySelector('input[name="calc-platform"]:checked');
    const basePrice = selectedPlatform ? parseInt(selectedPlatform.value, 10) : 15000;
    const platformName = selectedPlatform ? selectedPlatform.getAttribute('data-name') : 'Responsive Web Application';

    // Update active class on platform cards
    document.querySelectorAll('.calc-platform-card').forEach(card => {
      const radio = card.querySelector('input[type="radio"]');
      if (radio && radio.checked) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    // 2. Selected Add-ons
    let addonsTotal = 0;
    const selectedAddons = [];
    document.querySelectorAll('.calc-addon-check:checked').forEach(check => {
      const price = parseInt(check.value, 10);
      const name = check.getAttribute('data-name');
      addonsTotal += price;
      selectedAddons.push({ name, price });
    });

    // Update active class on addon items
    document.querySelectorAll('.calc-addon-item').forEach(item => {
      const check = item.querySelector('.calc-addon-check');
      if (check && check.checked) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Timeline Modifier
    const selectedSpeed = document.querySelector('input[name="calc-speed"]:checked');
    const speedMultiplier = selectedSpeed ? parseFloat(selectedSpeed.value) : 1.0;
    const speedName = selectedSpeed ? selectedSpeed.getAttribute('data-name') : 'Standard Sprint (3-4 Weeks)';

    // Update active class on speed cards
    document.querySelectorAll('.calc-speed-card').forEach(card => {
      const radio = card.querySelector('input[type="radio"]');
      if (radio && radio.checked) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    // 4. Calculate Final Total
    const subtotal = Math.round((basePrice + addonsTotal) * speedMultiplier);
    totalDisplay.textContent = subtotal.toLocaleString();

    // 5. Render Breakdown
    if (breakdownList) {
      let breakdownHtml = `
        <div class="breakdown-row">
          <span>${platformName}</span>
          <span>Rs ${basePrice.toLocaleString()}</span>
        </div>
      `;

      selectedAddons.forEach(addon => {
        breakdownHtml += `
          <div class="breakdown-row">
            <span>+ ${addon.name}</span>
            <span>Rs ${addon.price.toLocaleString()}</span>
          </div>
        `;
      });

      if (speedMultiplier > 1.0) {
        const rushFee = Math.round((basePrice + addonsTotal) * (speedMultiplier - 1.0));
        breakdownHtml += `
          <div class="breakdown-row" style="color: #ff6b00;">
            <span>⚡ Expedited Delivery (+20%)</span>
            <span>Rs ${rushFee.toLocaleString()}</span>
          </div>
        `;
      }

      breakdownList.innerHTML = breakdownHtml;
    }
  }

  // Attach change listeners to all inputs
  calcContainer.addEventListener('change', calculateAndRender);

  // WhatsApp Dispatch Handler
  if (dispatchBtn) {
    dispatchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedPlatform = document.querySelector('input[name="calc-platform"]:checked');
      const platformName = selectedPlatform ? selectedPlatform.getAttribute('data-name') : 'Responsive Web Application';
      const basePrice = selectedPlatform ? parseInt(selectedPlatform.value, 10) : 15000;

      const selectedAddons = [];
      document.querySelectorAll('.calc-addon-check:checked').forEach(check => {
        selectedAddons.push(check.getAttribute('data-name') + ' (Rs ' + parseInt(check.value, 10).toLocaleString() + ')');
      });

      const selectedSpeed = document.querySelector('input[name="calc-speed"]:checked');
      const speedName = selectedSpeed ? selectedSpeed.getAttribute('data-name') : 'Standard Sprint (3-4 Weeks)';
      const totalEstimated = totalDisplay.textContent;

      let msg = `*💎 CUSTOM PROJECT ESTIMATE - VIPER INTELLIGENCE*\n\n`;
      msg += `*Selected Platform:* ${platformName} (Base: Rs ${basePrice.toLocaleString()})\n\n`;
      msg += `*Selected Capabilities:*\n`;
      if (selectedAddons.length > 0) {
        selectedAddons.forEach(addon => {
          msg += `• ${addon}\n`;
        });
      } else {
        msg += `• Standard Architecture Package\n`;
      }
      msg += `\n*Target Timeline:* ${speedName}\n`;
      msg += `*Estimated Investment:* Rs ${totalEstimated}\n\n`;
      msg += `----------------------------------------\n`;
      msg += `Hi Subash! I calculated this project specification on the Viper Intelligence website and would like to proceed with a formal kickoff consultation.`;

      const waUrl = `https://wa.me/9779763876490?text=${encodeURIComponent(waText)}`;
      window.open(waUrl, '_blank');
    });
  }

  // Initial calculation run
  calculateAndRender();
}

// ============================================
// PORTFOLIO FILTERING ENGINE (PROJECTS.HTML)
// ============================================
function initProjectFilter() {
  const filterBar = document.getElementById('project-filter-bar');
  if (!filterBar) return;

  const filterBtns = filterBar.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.filter-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').toLowerCase();
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.classList.remove('hidden-filter');
        } else {
          card.classList.add('hidden-filter');
        }
      });

      playSciFiBeep('chirp');
    });
  });
}

// ============================================
// FAQ ACCORDION ENGINE (PRICING.HTML)
// ============================================
function initFaqAccordion() {
  const accordion = document.getElementById('faq-accordion');
  if (!accordion) return;

  const faqItems = accordion.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const toggleIcon = item.querySelector('.faq-toggle-icon');

    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all items
      faqItems.forEach(i => {
        i.classList.remove('active');
        const q = i.querySelector('.faq-question');
        const icon = i.querySelector('.faq-toggle-icon');
        if (q) q.setAttribute('aria-expanded', 'false');
        if (icon) icon.innerHTML = '&#43;';
      });

      // If clicked item was not active, open it
      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        if (toggleIcon) toggleIcon.innerHTML = '&minus;';
      }

      playSciFiBeep('blip');
    });
  });
}

// ============================================
// CONSULTATION & DIRECT INQUIRY DISPATCH (CONTACT.HTML)
// ============================================
function initConsultationPortal() {
  const consultationForm = document.getElementById('consultation-project-form');
  const dispatchWaBtn = document.getElementById('btn-dispatch-whatsapp');
  const feedbackBox = document.getElementById('contact-form-feedback');

  // Handle URL query prefill (e.g. ?plan=startup)
  const urlParams = new URLSearchParams(window.location.search);
  const planParam = urlParams.get('plan');
  if (planParam) {
    const budgetSelect = document.getElementById('contact-budget');
    const serviceSelect = document.getElementById('contact-service');

    if (planParam === 'startup') {
      if (budgetSelect) budgetSelect.value = 'Rs 10,000 - Rs 25,000';
      if (serviceSelect) serviceSelect.value = 'Startup MVP Rapid Build';
    } else if (planParam === 'scale') {
      if (budgetSelect) budgetSelect.value = 'Rs 25,000 - Rs 50,000';
      if (serviceSelect) serviceSelect.value = 'Full-Stack Web Application';
    } else if (planParam === 'enterprise') {
      if (budgetSelect) budgetSelect.value = 'Rs 50,000 - Rs 100,000';
      if (serviceSelect) serviceSelect.value = 'AI Consultant & Custom Automation';
    }
  }

  if (!consultationForm) return;

  function buildInquiryMessage() {
    const name = (document.getElementById('contact-name')?.value || '').trim();
    const email = (document.getElementById('contact-email')?.value || '').trim();
    const phone = (document.getElementById('contact-phone')?.value || '').trim();
    const service = document.getElementById('contact-service')?.value || 'General Architecture Consultation';
    const budget = document.getElementById('contact-budget')?.value || 'Flexible';
    const timeline = document.getElementById('contact-timeline')?.value || '1 to 2 Weeks';
    const message = (document.getElementById('contact-message')?.value || '').trim();

    return {
      name, email, phone, service, budget, timeline, message,
      isValid: name.length > 0 && phone.length > 0 && message.length > 0
    };
  }

  // 1. WhatsApp Instant Dispatch Button
  if (dispatchWaBtn) {
    dispatchWaBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const data = buildInquiryMessage();

      if (!data.isValid) {
        alert('Please provide your Name, Phone Number, and Project Notes before dispatching via WhatsApp.');
        return;
      }

      let waText = `*🚀 VIPER INTELLIGENCE - PROJECT INTAKE*\n\n`;
      waText += `*👤 Name / Org:* ${data.name}\n`;
      waText += `*📧 Email:* ${data.email || 'N/A'}\n`;
      waText += `*📱 WhatsApp:* ${data.phone}\n`;
      waText += `*⚡ Service:* ${data.service}\n`;
      waText += `*💰 Budget Tier:* ${data.budget}\n`;
      waText += `*⏱ Target Launch:* ${data.timeline}\n`;
      waText += `*📝 Project Goals:* ${data.message}\n\n`;
      waText += `----------------------------------------\n`;
      waText += `Sent via Viper Intelligence Consultation Portal`;

      playSciFiBeep('chirp');
      const whatsappUrl = `https://wa.me/9779763876490?text=${encodeURIComponent(waText)}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // 2. Direct Architectural Inquiry Submit
  consultationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = buildInquiryMessage();

    const submitBtn = document.getElementById('btn-submit-direct');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Transmitting Specification...</span>`;
    }

    playSciFiBeep('chirp');

    setTimeout(() => {
      if (feedbackBox) {
        feedbackBox.className = 'form-feedback-box success';
        feedbackBox.innerHTML = `
          <strong>✓ Specification Received Successfully!</strong><br>
          Lead Architect <strong>Subash Bhandari</strong> (+977 9763876490) and Rohan Aacharya have received your brief. We will review your parameters and respond within 2 hours.
        `;
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>Send Architectural Inquiry &rarr;</span>`;
      }

      consultationForm.reset();
    }, 1000);
  });
}

// ============================================
// 15. INTERACTIVE DEVELOPER WORKBENCH & CLI ENGINE
// ============================================
function initDeveloperWorkbench() {
  const tabs = document.querySelectorAll('#terminal-tabs .t-tab');
  const panes = document.querySelectorAll('.terminal-tab-pane');
  const screen = document.getElementById('terminal-screen');
  const cmdBtns = document.querySelectorAll('.btn-cli-cmd');
  const logStream = document.getElementById('log-stream-box');

  if (!tabs.length || !panes.length) return;

  // 1. Terminal Tab Navigation
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');

      const targetTab = tab.getAttribute('data-tab');
      const targetPane = document.getElementById(`pane-${targetTab}`);
      if (targetPane) targetPane.classList.add('active');
    });
  });

  // 2. Interactive CLI Command Execution Simulator
  let isExecuting = false;

  const CLI_COMMANDS = {
    deploy: {
      cmd: 'viper deploy --prod',
      lines: [
        { text: '✔ Initializing Next.js 15 Turbopack compilation...', cls: 't-success', delay: 180 },
        { text: '✔ Bundling Three.js WebGL shaders & responsive assets...', cls: 't-success', delay: 350 },
        { text: '✔ Automated build & integration checks passed (simulated).', cls: 't-success', delay: 520 },
        { text: '✔ Deploying release to global Edge CDN network.', cls: 't-success', delay: 700 },
        { text: '🚀 SIMULATED PRODUCTION RELEASE READY ON EDGE CDN', cls: 't-cyan', delay: 850 }
      ]
    },
    benchmark: {
      cmd: 'viper benchmark --run-all',
      lines: [
        { text: '⚡ Running Core Web Vitals & Mobile Audit Checklist (simulated)...', cls: 't-success', delay: 180 },
        { text: '   Performance: Optimized | Accessibility: High Contrast | Best Practices: Verified | SEO: Ready', cls: 't-cyan', delay: 350 },
        { text: '✔ Edge Cache Strategy: Sub-second Time To First Byte target', cls: 't-success', delay: 500 },
        { text: '✔ Concurrency Architecture: Auto-scaling serverless edge workers', cls: 't-success', delay: 680 },
        { text: '📊 AUDIT SUMMARY: Engineered lean with zero heavy CMS template bloat.', cls: 't-cyan', delay: 850 }
      ]
    },
    stack: {
      cmd: 'viper stack --inspect',
      lines: [
        { text: '📦 FRONTEND: Next.js 15 (App Router, Server Actions, React 19)', cls: 't-cyan', delay: 150 },
        { text: '🎮 GRAPHICS: Three.js r128 WebGL + GLSL custom fragment shaders', cls: 't-cyan', delay: 300 },
        { text: '⚡ BACKEND: Serverless Edge Workers + Node.js 22 LTS APIs', cls: 't-cyan', delay: 450 },
        { text: '🗄️ PERSISTENCE: Neon Serverless PostgreSQL + Redis Cache Cluster (Upstash)', cls: 't-cyan', delay: 600 },
        { text: '🛡️ SECURITY & WAF: Strict CSP Level 3 + TLS 1.3 + Zero-Trust DDOS shield', cls: 't-success', delay: 750 }
      ]
    },
    founders: {
      cmd: 'viper team --verify',
      lines: [
        { text: '👤 SUBASH BHANDARI — Lead System Architect & Full-Stack Engineer', cls: 't-cyan', delay: 180 },
        { text: '   Specialty: Distributed Edge Systems, Next.js Architecture, High-Concurrency APIs', delay: 320 },
        { text: '👤 ROHAN AACHARYA — Core Infrastructure Engineer & Graphics Specialist', cls: 't-cyan', delay: 460 },
        { text: '   Specialty: 3D Three.js WebGL Shaders, AI Systems, Performance Optimization', delay: 600 },
        { text: '💬 Direct WhatsApp Engineering Dispatch: +977 9763876490 (Zero Junior Middlemen)', cls: 't-success', delay: 750 }
      ]
    }
  };

  cmdBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (isExecuting || !screen) return;
      const cmdKey = btn.getAttribute('data-cmd');
      const data = CLI_COMMANDS[cmdKey];
      if (!data) return;

      isExecuting = true;
      playSciFiBeep('chirp');

      // Add user command to terminal screen
      const cmdPrompt = document.createElement('div');
      cmdPrompt.className = 'terminal-line prompt-line';
      cmdPrompt.innerHTML = `<span class="t-host">subash@viper-edge</span>:<span class="t-dir">~/production</span>$ <span class="t-cmd-active">${data.cmd}</span>`;
      screen.appendChild(cmdPrompt);

      let completedCount = 0;
      data.lines.forEach((item) => {
        setTimeout(() => {
          const lineEl = document.createElement('div');
          lineEl.className = `terminal-line ${item.cls ? 'highlight' : ''}`;
          if (item.cls) {
            lineEl.innerHTML = `<span class="${item.cls}">${item.text}</span>`;
          } else {
            lineEl.textContent = item.text;
          }
          screen.appendChild(lineEl);
          screen.scrollTop = screen.scrollHeight;

          completedCount++;
          if (completedCount === data.lines.length) {
            const nextPrompt = document.createElement('div');
            nextPrompt.className = 'terminal-line prompt-line blink-line';
            nextPrompt.innerHTML = `<span class="t-host">subash@viper-edge</span>:<span class="t-dir">~/production</span>$ <span class="terminal-cursor">█</span>`;
            screen.appendChild(nextPrompt);
            screen.scrollTop = screen.scrollHeight;
            isExecuting = false;
          }
        }, item.delay);
      });
    });
  });

  // 3. Live Edge Telemetry Log Stream Simulation
  if (logStream) {
    const SAMPLE_NODES = ['EDGE-SGP', 'EDGE-LHR', 'EDGE-NRT', 'EDGE-JFK', 'EDGE-FRA'];
    const SAMPLE_PATHS = ['/api/v1/telemetry', '/services/calculator', '/api/v1/benchmark', '/projects/masterielts', '/api/v1/healthz'];

    setInterval(() => {
      if (document.hidden) return;
      const node = SAMPLE_NODES[Math.floor(Math.random() * SAMPLE_NODES.length)];
      const path = SAMPLE_PATHS[Math.floor(Math.random() * SAMPLE_PATHS.length)];
      const ms = Math.floor(Math.random() * 35) + 18;
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');

      const entry = document.createElement('div');
      entry.className = 'log-entry';
      entry.innerHTML = `<span class="log-time">[${timeStr}]</span> <span class="log-tag tag-edge">${node}</span> 200 OK &mdash; GET ${path} (${ms}ms) &mdash; CDN CACHE HIT`;

      logStream.appendChild(entry);
      if (logStream.children.length > 9) {
        logStream.removeChild(logStream.firstElementChild);
      }
      logStream.scrollTop = logStream.scrollHeight;
    }, 4500);
  }
}

// ============================================
// 16. INTERACTIVE ARCHITECTURE STACK INSPECTOR
// ============================================
const ARCHITECTURE_DATA = {
  frontend: {
    category: 'CLIENT-SIDE PERFORMANCE',
    title: 'Serverless Edge SSR & Three.js Graphics',
    desc: 'We eliminate sluggish client bundles by pre-rendering dynamic routes on edge workers and running GPU-accelerated Three.js shaders cleanly with zero render-blocking bloat.',
    metrics: [
      { label: 'Largest Contentful Paint', val: 'Fast Edge SSR' },
      { label: 'Rendering Frame Target', val: 'Smooth 60 FPS' },
      { label: 'Bundle Architecture', val: 'Lean JS Payload' },
      { label: 'Core Web Vitals', val: 'Performance-First' }
    ],
    code: `<span class="c-comment">// Edge-rendered high-speed route</span>
<span class="c-keyword">export const</span> runtime = <span class="c-str">'edge'</span>;
<span class="c-keyword">export const</span> revalidate = <span class="c-num">60</span>;

<span class="c-keyword">export default async function</span> <span class="c-func">Page</span>() {
  <span class="c-keyword">const</span> data = <span class="c-keyword">await</span> <span class="c-func">getEdgeCache</span>();
  <span class="c-keyword">return</span> &lt;<span class="c-type">QuantumRenderer</span> assets={data} /&gt;;
}`
  },
  backend: {
    category: 'DISTRIBUTED SYSTEMS',
    title: 'High-Concurrency Microservices',
    desc: 'Engineered in Go and Node.js with asynchronous I/O, horizontal autoscaling on container clusters, and distributed Redis caching built to handle traffic spikes reliably.',
    metrics: [
      { label: 'API Response Profile', val: 'Low-Latency Edge' },
      { label: 'Scaling Architecture', val: 'Auto-Scaling' },
      { label: 'Database Connection Pooling', val: 'Pooled Postgres' },
      { label: 'System Reliability', val: 'High-Availability' }
    ],
    code: `<span class="c-comment">// High-concurrency cluster worker</span>
<span class="c-keyword">import</span> { <span class="c-type">EdgeWorkerPool</span> } <span class="c-keyword">from</span> <span class="c-str">'@viper/concurrency'</span>;

<span class="c-keyword">export const</span> worker = <span class="c-keyword">new</span> <span class="c-type">EdgeWorkerPool</span>({
  autoscale: <span class="c-keyword">true</span>,
  timeoutMs: <span class="c-num">150</span>,
  cacheLayer: <span class="c-str">'redis-cluster'</span>,
  onBurst: (req) => req.<span class="c-func">drain</span>()
});`
  },
  ai: {
    category: 'INTELLIGENT WORKFLOWS',
    title: 'Vector Pipelines & Autonomous AI Agents',
    desc: 'Embedding custom domain knowledge using pgvector, LangChain orchestration, and real-time streaming responses for production systems like Master IELTS AI.',
    metrics: [
      { label: 'Vector Retrieval', val: 'Indexed pgvector' },
      { label: 'Response Delivery', val: 'Live Streaming' },
      { label: 'Embedding Pipeline', val: 'Semantic Cosine' },
      { label: 'Knowledge Grounding', val: 'Domain-Tuned RAG' }
    ],
    code: `<span class="c-comment">// Semantic vector retrieval pipeline</span>
<span class="c-keyword">import</span> { <span class="c-type">VectorStore</span>, <span class="c-type">AIStream</span> } <span class="c-keyword">from</span> <span class="c-str">'@viper/ai'</span>;

<span class="c-keyword">export async function</span> <span class="c-func">POST</span>(req: <span class="c-type">Request</span>) {
  <span class="c-keyword">const</span> { query } = <span class="c-keyword">await</span> req.<span class="c-func">json</span>();
  <span class="c-keyword">const</span> context = <span class="c-keyword">await</span> <span class="c-type">VectorStore</span>.<span class="c-func">search</span>(query, { topK: <span class="c-num">5</span> });
  <span class="c-keyword">return</span> <span class="c-type">AIStream</span>.<span class="c-func">pipe</span>({ prompt: query, context });
}`
  },
  devops: {
    category: '3D DESIGN & INTERACTIVE WEBGL',
    title: 'Interactive 3D Models, Product Visuals & Motion',
    desc: 'We design and optimize custom 3D assets, interactive Three.js web scenes, and branded visual motion that run smoothly on both desktop and mobile browsers.',
    metrics: [
      { label: '3D Web Engine', val: 'Three.js / WebGL' },
      { label: 'Asset Pipeline', val: 'Blender & GLTF' },
      { label: 'Client IP Ownership', val: '100% Full Source' },
      { label: 'Frame Performance', val: 'Mobile-Optimized' }
    ],
    code: `<span class="c-comment">// Interactive 3D Product Scene (Three.js)</span>
<span class="c-keyword">import</span> * <span class="c-keyword">as</span> <span class="c-type">THREE</span> <span class="c-keyword">from</span> <span class="c-str">'three'</span>;

<span class="c-keyword">export function</span> <span class="c-func">createStudioScene</span>(canvas) {
  <span class="c-keyword">const</span> renderer = <span class="c-keyword">new</span> <span class="c-type">THREE.WebGLRenderer</span>({ antialias: <span class="c-keyword">true</span> });
  renderer.<span class="c-func">setPixelRatio</span>(Math.<span class="c-func">min</span>(window.devicePixelRatio, <span class="c-num">2</span>));
  <span class="c-keyword">return</span> { renderer, lighting: <span class="c-str">'3-point-studio'</span> };
}`
  }
};

function initArchitectureInspector() {
  const btns = document.querySelectorAll('.arch-tab-btn');
  const catEl = document.getElementById('arch-card-category');
  const titleEl = document.getElementById('arch-card-title');
  const descEl = document.getElementById('arch-card-desc');
  const metricsEl = document.getElementById('arch-card-metrics');
  const codeEl = document.getElementById('arch-code-snippet');

  if (!btns.length || !catEl || !titleEl || !descEl || !metricsEl || !codeEl) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      playSciFiBeep('chirp');

      const discipline = btn.getAttribute('data-discipline');
      const data = ARCHITECTURE_DATA[discipline];
      if (!data) return;

      catEl.textContent = data.category;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      codeEl.innerHTML = data.code;

      metricsEl.innerHTML = data.metrics.map(m => `
        <div class="arch-metric-item">
          <span class="m-title">${m.label}</span>
          <span class="m-val">${m.val}</span>
        </div>
      `).join('');
    });
  });
}

// ============================================
// 17. UNIVERSAL 1-CLICK WHATSAPP BOOKING MODAL
// ============================================
function initWhatsAppBookingModal() {
  const modalOverlay = document.getElementById('whatsapp-booking-modal');
  const closeBtn = document.getElementById('whatsapp-modal-close');
  const bookingForm = document.getElementById('whatsapp-booking-form');
  const triggers = document.querySelectorAll('[data-open-booking-modal]');

  const clientNameInput = document.getElementById('wa-client-name');
  const serviceSelect = document.getElementById('wa-service-type');
  const budgetSelect = document.getElementById('wa-budget-tier');
  const timelineSelect = document.getElementById('wa-timeline');
  const notesTextarea = document.getElementById('wa-project-notes');

  function openModal(serviceVal, budgetVal) {
    if (!modalOverlay) return;

    if (serviceVal && serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value.toLowerCase().includes(serviceVal.toLowerCase()) || 
            serviceVal.toLowerCase().includes(serviceSelect.options[i].value.toLowerCase())) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }

    if (budgetVal && budgetSelect) {
      for (let i = 0; i < budgetSelect.options.length; i++) {
        if (budgetSelect.options[i].value.toLowerCase().includes(budgetVal.toLowerCase()) ||
            budgetVal.toLowerCase().includes(budgetSelect.options[i].value.toLowerCase())) {
          budgetSelect.selectedIndex = i;
          break;
        }
      }
    }

    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    playSciFiBeep('chirp');

    setTimeout(() => {
      if (clientNameInput) clientNameInput.focus();
    }, 150);
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceVal = trigger.getAttribute('data-service') || '';
      const budgetVal = trigger.getAttribute('data-budget') || '';
      openModal(serviceVal, budgetVal);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = clientNameInput ? clientNameInput.value.trim() : 'Prospective Client';
      const service = serviceSelect ? serviceSelect.value : 'Custom Software Architecture';
      const budget = budgetSelect ? budgetSelect.value : 'Flexible';
      const timeline = timelineSelect ? timelineSelect.value : 'Standard Sprint';
      const notes = (notesTextarea && notesTextarea.value.trim()) ? notesTextarea.value.trim() : 'Ready to start immediately.';

      const textMessage = 
`🚀 *NEW PROJECT BOOKING — VIPER INTELLIGENCE*
━━━━━━━━━━━━━━━━━━━━
👤 *Client Name:* ${name}
💼 *Service Required:* ${service}
💰 *Budget Tier:* ${budget}
⏱️ *Target Timeline:* ${timeline}
📝 *Project Scope / Notes:*
${notes}
━━━━━━━━━━━━━━━━━━━━
📍 *Portal:* Viper Intelligence Web Platform (Kohalpur, Banke, Nepal)
👤 *Recipient:* Subash Bhandari (Lead Architect)
📞 *Direct WhatsApp:* +977 9763876490`;

      const waUrl = `https://wa.me/9779763876490?text=${encodeURIComponent(textMessage)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      closeModal();
      bookingForm.reset();
    });
  }

  // Expose global helper
  window.openViperWhatsAppBookingModal = openModal;

  // Hide floating WhatsApp FAB while hero primary WhatsApp CTA is in view (scrollY < 240)
  const waFab = document.querySelector('.floating-whatsapp-fab');
  if (waFab && document.getElementById('hero')) {
    const syncFabVisibility = () => {
      if (window.scrollY < 240) {
        waFab.classList.add('fab-hero-hidden');
      } else {
        waFab.classList.remove('fab-hero-hidden');
      }
    };
    syncFabVisibility();
    window.addEventListener('scroll', syncFabVisibility, { passive: true });
  }
}

// ============================================
// 19. LEGAL DOCUMENTATION SCROLLSPY
// ============================================
function initLegalNavigationSpy() {
  const cards = document.querySelectorAll('.legal-card[id]');
  const links = document.querySelectorAll('.legal-nav-link');
  if (!cards.length || !links.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-20% 0px -70% 0px'
  });

  cards.forEach(card => observer.observe(card));
}

// Initialize everything on DOM Content Loaded (Core Web Vitals optimized)
document.addEventListener('DOMContentLoaded', () => {
  initSitePreloaderEngine();
  initNavbarScroll();
  initMobileMenu();
  initHeroHeadlineMotion();
  initTypewriter();
  initModalHandlers();
  initFormHandlers();
  initCostCalculator();
  initProjectFilter();
  initFaqAccordion();
  initConsultationPortal();
  initDeveloperWorkbench();
  initArchitectureInspector();
  initWhatsAppBookingModal();
  initLegalNavigationSpy();
  initLiveChatbotEngine();
  initStatsCounter();
  init3DCardParallaxEngine();

  // Defer background matrix & 3D cube slightly so Hero H1 paints first (fast LCP)
  const scheduleVisuals = window.requestIdleCallback || ((cb) => setTimeout(cb, 60));
  scheduleVisuals(() => {
    initMatrixGridCanvas();
    const cubeEl = document.getElementById('hero-cube-container');
    if (cubeEl && 'IntersectionObserver' in window) {
      const cubeObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          cubeObs.disconnect();
          init3DTechCubeEngine();
        }
      }, { rootMargin: '200px' });
      cubeObs.observe(cubeEl);
    } else {
      init3DTechCubeEngine();
    }
  });

  // Lazy-initialize heavy 3D Robot WebGL context only when user opens VIPER AI
  let robotInitialized = false;
  const reopenBtn = document.getElementById('reopen-bot-btn');
  if (reopenBtn) {
    reopenBtn.addEventListener('click', () => {
      if (!robotInitialized) {
        robotInitialized = true;
        init3DAIRobotEngine();
      }
    });
  }
});
