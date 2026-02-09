const steps = Array.from(document.querySelectorAll(".step"));
let current = 0;

function showStep(i){
  steps[current].classList.remove("active");
  current = Math.max(0, Math.min(steps.length - 1, i));
  steps[current].classList.add("active");
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("next")) showStep(current + 1);
  if (e.target.classList.contains("back")) showStep(current - 1);
});

// Valentine logic
const yesBtn = document.getElementById("yesBtn");
const noBtn  = document.getElementById("noBtn");
const successStep = document.getElementById("successStep");

let yesScale = 1;

noBtn?.addEventListener("click", () => {
  // Make YES bigger every time she clicks NO
  yesScale *= 1.25;
  yesBtn.style.transform = `scale(${yesScale})`;

  // When it gets huge, make it basically impossible to miss
  if (yesScale > 3) {
    yesBtn.style.padding = "18px 28px";
    yesBtn.style.fontSize = "20px";
  }
  if (yesScale > 6) {
    yesBtn.style.position = "fixed";
    yesBtn.style.left = "50%";
    yesBtn.style.top = "55%";
    yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    yesBtn.style.zIndex = "9999";
  }
});

yesBtn?.addEventListener("click", () => {
  // Go to final screen
  showStep(steps.indexOf(successStep));
  // Confetti burst
  startConfetti(1800);
});

/* ---------------- Confetti (no libraries) ---------------- */

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
let W, H;

function resize(){
  W = canvas.width = window.innerWidth * devicePixelRatio;
  H = canvas.height = window.innerHeight * devicePixelRatio;
}
window.addEventListener("resize", resize);
resize();

let confetti = [];
let confettiRunning = false;

function rand(min, max){ return Math.random() * (max - min) + min; }

function addConfetti(n=180){
  for(let i=0;i<n;i++){
    confetti.push({
      x: rand(0, W),
      y: rand(-H*0.2, 0),
      r: rand(4, 10) * devicePixelRatio,
      vx: rand(-2.5, 2.5) * devicePixelRatio,
      vy: rand(2, 7) * devicePixelRatio,
      a: rand(0, Math.PI*2),
      va: rand(-0.2, 0.2),
      life: rand(60, 140),
      // bright colors
      c: `hsl(${Math.floor(rand(0,360))} 90% 60%)`
    });
  }
}

function tick(){
  if(!confettiRunning) return;

  ctx.clearRect(0,0,W,H);

  confetti.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.a += p.va;
    p.life -= 1;

    // little "flutter"
    p.vx *= 0.995;
    p.vy *= 1.01;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.a);
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r);
    ctx.restore();
  });

  confetti = confetti.filter(p => p.life > 0 && p.y < H + 50);

  requestAnimationFrame(tick);
}

function startConfetti(durationMs=1500){
  confettiRunning = true;
  addConfetti(220);
  tick();

  const interval = setInterval(() => addConfetti(80), 160);

  setTimeout(() => {
    clearInterval(interval);
    // Let remaining pieces fall out
    setTimeout(() => { confettiRunning = false; ctx.clearRect(0,0,W,H); }, 900);
  }, durationMs);
}