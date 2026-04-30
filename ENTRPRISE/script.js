// ========= CUSTOM CURSOR =========
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; 
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateRing);
}

animateRing();

// Interactive elements cursor expand
document.querySelectorAll('a, button, .service-card, .team-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width = '56px'; 
    ring.style.height = '56px';
    ring.style.borderColor = 'rgba(52,211,153,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width = '36px'; 
    ring.style.height = '36px';
    ring.style.borderColor = 'rgba(52,211,153,0.5)';
  });
});

// ========= PARTICLES ANIMATION =========
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3,
    opacity: Math.random() * 0.5 + 0.1
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(52,211,153,${p.opacity})`;
    ctx.fill();
    p.x += p.dx; 
    p.y += p.dy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
  });
  requestAnimationFrame(drawParticles);
}

drawParticles();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ========= SCROLL REVEAL =========
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

reveals.forEach(r => observer.observe(r));

// ========= COUNTER ANIMATION =========
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = el.innerText.replace(/\D/g, '');
    const suffix = el.innerText.replace(/[0-9]/g, '');
    if (!target) return;
    
    let count = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      count = Math.min(count + step, parseInt(target));
      el.innerText = count + suffix;
      if (count >= parseInt(target)) clearInterval(timer);
    }, 40);
  });
}

setTimeout(animateCounters, 800);

// ========= FORM HANDLER =========
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.innerText = '✓ Message envoyé !';
  btn.style.background = '#059669';
  setTimeout(() => {
    btn.innerText = 'Envoyer ma Demande 🚀';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}

// ========= SMOOTH NAVIGATION SCROLL =========
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
