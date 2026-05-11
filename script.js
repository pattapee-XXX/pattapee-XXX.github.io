/* ================================================================
   script.js — Love Website for Ririn ♡
   You don't need to edit this file unless you want to
   change the hearts animation or scroll behaviour.
================================================================ */

// ── FLOATING HEARTS ANIMATION ──────────────────────────────────
const canvas = document.getElementById('hearts-canvas');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Heart {
  constructor() { this.reset(true); }

  reset(init = false) {
    this.x           = Math.random() * canvas.width;
    this.y           = init ? Math.random() * canvas.height : canvas.height + 20;
    this.size        = 8 + Math.random() * 16;
    this.speed       = 0.3 + Math.random() * 0.6;
    this.opacity     = 0.15 + Math.random() * 0.4;
    this.drift       = (Math.random() - 0.5) * 0.4;
    this.wobble      = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 0.01 + Math.random() * 0.02;
    this.hue         = 340 + Math.random() * 20;
  }

  draw() {
    const s = this.size;
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.fillStyle = `hsl(${this.hue}, 75%, 70%)`;
    ctx.beginPath();
    ctx.moveTo(0,      s *  0.35);
    ctx.bezierCurveTo(-s * 0.5, -s * 0.1, -s, -s * 0.6, 0, -s * 0.9);
    ctx.bezierCurveTo( s * 0.5, -s * 0.1,  s, -s * 0.6, 0,  s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  update() {
    this.y       -= this.speed;
    this.wobble  += this.wobbleSpeed;
    this.x       += this.drift + Math.sin(this.wobble) * 0.3;
    if (this.y < -30) this.reset();
  }
}

// ✏️ EDIT: change 28 to more/fewer hearts
const hearts = Array.from({ length: 28 }, () => new Heart());

function animationLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach(h => { h.update(); h.draw(); });
  requestAnimationFrame(animationLoop);
}
animationLoop();

// ── MUSIC BUTTON ───────────────────────────────────────────────
const musicBtn = document.getElementById('music-btn');
const audio    = document.getElementById('bg-music');
let   playing  = false;

musicBtn.addEventListener('click', () => {
  // If no audio source is set, show a hint
  if (!audio.src || audio.src === window.location.href) {
    musicBtn.title = 'Add <source src="song.mp3"> inside the <audio> tag in index.html';
    musicBtn.style.border = '1.5px solid #c97a85';
    return;
  }
  if (playing) {
    audio.pause();
    playing = false;
    musicBtn.textContent = '♪';
  } else {
    audio.play();
    playing = true;
    musicBtn.textContent = '■';
  }
});

// ── MOBILE MENU ────────────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeBtn   = document.getElementById('close-menu');

hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
closeBtn.addEventListener('click',  closeMobileMenu);

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}

// ── SCROLL REVEAL ──────────────────────────────────────────────
// Elements fade in when they enter the viewport
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.photo-card, .message-card, .timeline-item')
  .forEach(el => revealObserver.observe(el));
