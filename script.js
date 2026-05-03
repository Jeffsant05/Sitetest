const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const response = document.getElementById("response");

// ===== FUNDO ANIMADO (leve pra iPhone) =====
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 40; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2,
    speedX: Math.random() * 0.3 - 0.15,
    speedY: Math.random() * 0.3 - 0.15
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "#60a5fa";
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ===== BOTÕES =====

// SIM
yesBtn.addEventListener("click", () => {
  response.innerHTML = "Eu sabia 😄💙";
  document.body.style.background = "radial-gradient(circle, #020617, #000)";
});

// NÃO foge (funciona no iPhone)
function fugir() {
  const maxX = window.innerWidth - 100;
  const maxY = window.innerHeight - 100;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// PC
noBtn.addEventListener("mouseover", fugir);

// iPhone
noBtn.addEventListener("touchstart", fugir);