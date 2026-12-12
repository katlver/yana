/* ✏️ EDIT THIS PART to make it personal ✏️ */
const CONFIG = {
  name: "Giullana Mae",
  dateLabel: "December 17",
  message:
    "Hi Giullana Mae Lorenzo! 💕 I could have just sent a text, but you deserve more than that, " +
    "so I built you a whole website. (Yes, I’m that kind of guy.) " +
    "You make ordinary days feel like movie scenes, and I’d love to make one with you. " +
    "Flip the hearts below, then I have one very important question. 🌸 — Keneth",
  reasons: [
    { icon: "😊", text: "Your smile fixes my whole day" },
    { icon: "🤭", text: "Your laugh is my favorite sound" },
    { icon: "✨", text: "You glow even in bad lighting" },
    { icon: "🍓", text: "You’re sweeter than anything on a menu" },
    { icon: "🌸", text: "You’re beautiful inside and out" },
    { icon: "🎬", text: "I want you as my co-star on Dec 17" },
  ],
  yesText: "She said YES!! 🥹💖 Dec 17 is officially a date!",
  noTexts: ["Nope 😝", "Try again 😏", "Too slow! 🐇", "Wrong button 🙈", "Can’t catch me 💨", "Just say yes 🥺", "Keneth is crying 😭"],
};

const $ = (id) => document.getElementById(id);
const rand = (a, b) => Math.random() * (b - a) + a;
const HEARTS = ["🪻", "🌺", "💖", "💗", "💕", "💘", "🌸", "✨", "🎀", "💓"];

/* Floating background hearts */
function spawnFloater() {
  const el = document.createElement("span");
  el.className = "floater";
  el.textContent = HEARTS[Math.floor(rand(0, HEARTS.length))];
  el.style.left = rand(0, 100) + "vw";
  el.style.fontSize = rand(16, 42) + "px";
  el.style.opacity = rand(0.4, 0.9);
  el.style.setProperty("--drift", rand(-80, 80) + "px");
  el.style.setProperty("--spin", rand(-60, 60) + "deg");
  el.style.animationDuration = rand(6, 12) + "s";
  $("floaters").appendChild(el);
  setTimeout(() => el.remove(), 12000);
}
setInterval(spawnFloater, 350);

/* Sparkle trail that follows finger or mouse */
let lastSparkle = 0;
function sparkle(x, y) {
  const now = Date.now();
  if (now - lastSparkle < 50) return;
  lastSparkle = now;
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = ["✨", "💖", "⭐", "🌸"][Math.floor(rand(0, 4))];
  s.style.left = x + "px";
  s.style.top = y + "px";
  s.style.fontSize = rand(14, 26) + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
}
document.addEventListener("mousemove", (e) => sparkle(e.clientX, e.clientY));
document.addEventListener("touchmove", (e) => {
  const t = e.touches[0];
  sparkle(t.clientX, t.clientY);
}, { passive: true });

/* Confetti / heart explosion from a point */
function burst(x, y, count = 60) {
  for (let i = 0; i < count; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.textContent = HEARTS[Math.floor(rand(0, HEARTS.length))];
    c.style.left = x + "px";
    c.style.top = y + "px";
    c.style.fontSize = rand(16, 36) + "px";
    const angle = rand(0, Math.PI * 2);
    const dist = rand(120, 420);
    c.style.setProperty("--x", Math.cos(angle) * dist + "px");
    c.style.setProperty("--y", Math.sin(angle) * dist + 200 + "px");
    c.style.setProperty("--r", rand(-720, 720) + "deg");
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1800);
  }
}

/* Typewriter */
function typeText(el, text, speed = 35) {
  let i = 0;
  const tick = () => {
    el.firstChild.nodeValue = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, speed);
    else el.classList.add("done");
  };
  el.prepend(document.createTextNode(""));
  tick();
}

/* Build the flip cards */
CONFIG.reasons.forEach((r) => {
  const card = document.createElement("button");
  card.className = "card";
  card.innerHTML =
    `<div class="inner"><div class="face front">${r.icon}</div>` +
    `<div class="face back">${r.text}</div></div>`;
  card.addEventListener("click", (e) => {
    card.classList.toggle("flipped");
    if (card.classList.contains("flipped")) burst(e.clientX, e.clientY, 12);
  });
  $("cards").appendChild(card);
});

/* Open the gift */
$("gift").addEventListener("click", (e) => {
  const gift = $("gift");
  const rect = gift.getBoundingClientRect();
  gift.classList.add("open");
  burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 90);

  setTimeout(() => {
    $("intro").classList.add("hidden");
    $("main").classList.remove("hidden");
    $("title").textContent = `Hi ${CONFIG.name} 💗`;
    typeText($("message"), CONFIG.message);
    burst(innerWidth / 2, innerHeight / 3, 50);
  }, 1100);
});

/* The runaway "No" button */
const no = $("no");
let noCount = 0;
function dodge(e) {
  e.preventDefault();
  no.classList.add("run");
  const maxX = innerWidth - no.offsetWidth - 10;
  const maxY = innerHeight - no.offsetHeight - 10;
  no.style.left = rand(10, Math.max(10, maxX)) + "px";
  no.style.top = rand(10, Math.max(10, maxY)) + "px";
  no.textContent = CONFIG.noTexts[noCount++ % CONFIG.noTexts.length];
  const yes = $("yes");
  yes.style.fontSize = Math.min(2.6, 1.2 + noCount * 0.12) + "rem";
}
no.addEventListener("mouseenter", dodge);
no.addEventListener("touchstart", dodge, { passive: false });
no.addEventListener("click", dodge);

/* She said yes! */
$("yes").addEventListener("click", (e) => {
  $("answer").textContent = CONFIG.yesText;
  no.style.display = "none";
  burst(e.clientX, e.clientY, 120);
  let rounds = 0;
  const party = setInterval(() => {
    burst(rand(0, innerWidth), rand(0, innerHeight * 0.6), 40);
    if (++rounds > 6) clearInterval(party);
  }, 400);
  for (let i = 0; i < 25; i++) setTimeout(spawnFloater, i * 60);
});

/* Countdown to the date */
(function () {
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 17);
  if (now > target) target = new Date(now.getFullYear() + 1, 11, 17);
  const days = Math.ceil((target - now) / 864e5);
  $("countdown").textContent = days <= 0 ? "Today is the day! 🎉" : `⏳ ${days} day${days > 1 ? "s" : ""} until December 17`;
})();

/* Ticket pops up after YES */
$("yes").addEventListener("click", () => {
  setTimeout(() => $("ticket").classList.remove("hidden"), 700);
});

/* Cat appears on the side after YES */
const catGif = $("catgif");
function useGif() { catGif.hidden = false; $("catsvg").style.display = "none"; }
catGif.addEventListener("load", useGif);
catGif.addEventListener("error", () => catGif.remove());
if (catGif.complete && catGif.naturalWidth) useGif();

$("yes").addEventListener("click", () => {
  $("askRow").classList.add("said-yes");
  $("cat").classList.remove("hidden");
  setTimeout(() => $("askRow").scrollIntoView({ behavior: "smooth", block: "center" }), 300);
});

/* ---------- Polaroid wall: edit photos and captions here ---------- */
const PICS = [
  [9, "main character 🌙"], [11, "that look 🥹"], [8, "night market glow ✨"], [7, "chin on hand, heart gone"],
  [13, "tilted & dreamy"], [14, "sideways, still perfect"], [15, "silly mode 😛"], [16, "caught mid-glance"],
  [17, "stop being cute 😤"], [10, "the pout 🥺"], [12, "pout level: max"], [1, "shhh… 🤫"],
  [2, "mirror, mirror 🪞"], [3, "surprise! 😮"], [4, "hair flip ✨"], [6, "sleepy cutie 🌷"], [5, "shy mode 🙈"],
];
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target;
  setTimeout(() => el.classList.add("in"), (el.dataset.i % 4) * 120);
  io.unobserve(el);
}), { threshold: 0.15 });
PICS.forEach(([n, cap], i) => {
  const b = document.createElement("button");
  b.className = "polaroid";
  b.dataset.i = i;
  b.style.setProperty("--d", (i % 5) * 0.4 + "s");
  b.innerHTML = `<img src="p${n}.webp" alt="${cap}" loading="lazy" decoding="async"><span>${cap}</span>`;
  b.addEventListener("click", (e) => {
    burst(e.clientX, e.clientY, 14);
    $("lbimg").src = `p${n}.webp`;
    $("lbcap").textContent = cap;
    $("lb").classList.remove("hidden");
  });
  $("wall").appendChild(b);
  io.observe(b);
});
$("lb").addEventListener("click", () => $("lb").classList.add("hidden"));
document.addEventListener("keydown", (e) => e.key === "Escape" && $("lb").classList.add("hidden"));

/* ---------- Background music ----------
   Option A (easiest, no upload): paste the YouTube video ID of the song below.
   Option B: upload a file named song.mp3 next to index.html and leave YT_ID empty. */
const YT_ID = "QPsP7I6e52Y"; // e.g. for youtube.com/watch?v=AbC123xyz_- paste AbC123xyz_-
let yt = null, ytReady = false;
if (YT_ID) {
  const d = document.createElement("div");
  d.id = "ytp";
  d.style.cssText = "position:fixed;left:-300px;bottom:0;width:200px;height:200px;pointer-events:none";
  document.body.appendChild(d);
  const t = document.createElement("script");
  t.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(t);
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player("ytp", { width: 200, height: 200, videoId: YT_ID,
      playerVars: { loop: 1, playlist: YT_ID, playsinline: 1 }, events: { onReady: () => (ytReady = true) } });
  };
}
const bgm = $("bgm"), mbtn = $("music");
bgm.volume = 0.6;
let playing = false;
const setMusic = (on) => { playing = on; mbtn.classList.toggle("on", on); mbtn.textContent = on ? "🎵" : "🔇"; };
const startMusic = () => {
  if (YT_ID) { if (yt && ytReady) { yt.playVideo(); setMusic(true); } }
  else bgm.play().then(() => setMusic(true)).catch(() => setMusic(false));
};
const stopMusic = () => { if (YT_ID) { yt && ytReady && yt.pauseVideo(); } else bgm.pause(); setMusic(false); };
$("gift").addEventListener("click", () => { mbtn.classList.remove("hidden"); startMusic(); });
mbtn.addEventListener("click", () => (playing ? stopMusic() : startMusic()));
bgm.addEventListener("error", () => { if (!YT_ID) mbtn.remove(); });

/* Spotify code: tap to enlarge so it's easy to scan */
$("spot").addEventListener("click", () => {
  $("lbimg").src = "spotify.webp";
  $("lbcap").textContent = "scan with Spotify 🎧";
  $("lb").classList.remove("hidden");
});
