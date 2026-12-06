// 星空生成
const starBg = document.getElementById("starBg");
function createStar() {
  const s = document.createElement("div");
  s.className = "star";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  const size = Math.random() * 2 + 0.5;
  s.style.width = size + "px";
  s.style.height = size + "px";
  s.style.animationDelay = Math.random() * 3 + "s";
  starBg.appendChild(s);
}
function createMeteor() {
  const m = document.createElement("div");
  m.className = "meteor";
  m.style.left = Math.random() * 100 + "%";
  m.style.animationDelay = Math.random() * 6 + "s";
  starBg.appendChild(m);
}
for (let i = 0; i < 120; i++) createStar();
for (let i = 0; i < 4; i++) createMeteor();

// 鼠标光晕
const glow = document.getElementById("cursorGlow");
document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// 卡片 3D 倾斜
document.querySelectorAll(".tilt-card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = (y / rect.height - 0.5) * -10;
    const ry = (x / rect.width - 0.5) * 10;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  });
});

// 移动端菜单
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
menuBtn.onclick = () => navMenu.classList.toggle("active");

// 复制按钮
document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.onclick = async () => {
    const txt = btn.dataset.text;
    await navigator.clipboard.writeText(txt);
    btn.innerText = "已复制";
    setTimeout(() => btn.innerText = "复制", 1200);
  };
});

// FAQ 折叠
document.querySelectorAll(".faq-question").forEach(q => {
  q.onclick = () => q.parentElement.classList.toggle("open");
});

// 背景音乐
const audio = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let musicPlay = false;
musicBtn.onclick = () => {
  if (musicPlay) {
    audio.pause();
    musicBtn.innerText = "🎵 背景音乐";
  } else {
    audio.play().catch(() => {});
    musicBtn.innerText = "🔊 播放中";
  }
  musicPlay = !musicPlay;
};

// 服务器状态（这里是占位，你后续可以换成真实 API）
const statusText = document.getElementById("statusText");
setTimeout(() => {
  statusText.innerText = "✅ 服务器在线，欢迎加入星落 SMP";
}, 1200);
