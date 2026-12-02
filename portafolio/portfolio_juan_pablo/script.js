const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");
let points = [];
let width = 0;
let height = 0;
let animationFrame;

function setupNetwork() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(75, Math.max(28, Math.floor(width / 17)));
  points = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - .5) * .22,
    vy: (Math.random() - .5) * .22,
    radius: Math.random() * 1.5 + .5
  }));
}

function drawNetwork() {
  ctx.clearRect(0, 0, width, height);
  const maxDistance = width < 680 ? 105 : 145;

  for (const p of points) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < -10 || p.x > width + 10) p.vx *= -1;
    if (p.y < -10 || p.y > height + 10) p.vy *= -1;
  }

  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    for (let j = i + 1; j < points.length; j++) {
      const b = points[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distance = Math.hypot(dx, dy);
      if (distance < maxDistance) {
        ctx.strokeStyle = `rgba(36, 157, 231, ${.18 * (1 - distance / maxDistance)})`;
        ctx.lineWidth = .7;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.fillStyle = "rgba(107, 213, 255, .7)";
    ctx.shadowColor = "rgba(40, 173, 255, .8)";
    ctx.shadowBlur = 8;
    ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  animationFrame = requestAnimationFrame(drawNetwork);
}

setupNetwork();
drawNetwork();
window.addEventListener("resize", () => {
  cancelAnimationFrame(animationFrame);
  setupNetwork();
  drawNetwork();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));

document.getElementById("year").textContent = new Date().getFullYear();
