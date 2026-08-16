// ======================================================
// CONFIGURAÇÕES DO NOSSO ÁLBUM ❤️
// Altere SOMENTE esta parte quando quiser personalizar.
// ======================================================

const CONFIG = {
  // Coloque a data real do início do namoro neste formato:
  // "AAAA-MM-DDTHH:MM:00"
  // Exemplo: "2024-08-16T19:30:00"
  relationshipStart: "2018-08-20T00:00:00",

  // Caso coloque arquivos MP3, use os nomes abaixo.
  // Exemplo: "assets/music/mirrors.mp3"
  tracks: [
    {
      title: "Mirrors",
      artist: "Justin Timberlake",
      cover: "assets/photos/foto3.jpeg",
      audio: "assets/music/mirros.mp3"
    },
    {
      title: "Best Part",
      artist: "H.E.R ft Daniel Caesar",
      cover: "assets/photos/foto2.jpeg",
      audio: "assets/music/bestpart.mp3"
    },
    {
      title: "Me Encontra",
      artist: "Charlie Brown Jr",
      cover: "assets/photos/foto4.jpeg",
      audio: "assets/music/brown.mp3"
    },
    {
      title: "Goo Goo Dolls",
      artist: "Iris",
      cover: "assets/photos/foto7.jpeg",
      audio: "assets/music/dolls.mp3"
    }
  ]
};

// -------------------------
// LOADING
// -------------------------
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("loader").classList.add("hide"), 700);
});

// -------------------------
// REVEAL NO SCROLL
// -------------------------
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// -------------------------
// COMEÇAR / PLAYER
// -------------------------
const player = document.getElementById("musicPlayer");
const audio = document.getElementById("audio");
const playPause = document.getElementById("playPause");
const prevTrack = document.getElementById("prevTrack");
const nextTrack = document.getElementById("nextTrack");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const playerCover = document.getElementById("playerCover");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const toast = document.getElementById("toast");

let currentTrack = 0;
let audioAvailable = false;

function formatTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const min = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${min}:${s}`;
}

function loadTrack(index, autoplay = false) {
  currentTrack = (index + CONFIG.tracks.length) % CONFIG.tracks.length;
  const track = CONFIG.tracks[currentTrack];

  playerTitle.textContent = track.title;
  playerArtist.textContent = track.artist;
  playerCover.src = track.cover;
  audio.src = track.audio;
  progress.value = 0;
  currentTime.textContent = "0:00";
  duration.textContent = "0:00";

  document.querySelectorAll(".track").forEach((el, i) => {
    el.classList.toggle("active", i === currentTrack);
  });

  audio.load();
  audioAvailable = false;

  if (autoplay) {
    audio.play().then(() => {
      audioAvailable = true;
      playPause.textContent = "❚❚";
    }).catch(() => {
      showToast();
      playPause.textContent = "▶";
    });
  }
}

function showToast() {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

document.getElementById("startBtn").addEventListener("click", () => {
  player.classList.add("show");
  loadTrack(0, true);
  document.getElementById("trilha").scrollIntoView({ behavior: "smooth" });
});

playPause.addEventListener("click", () => {
  player.classList.add("show");
  if (!audio.src || audio.src.endsWith("/")) {
    showToast();
    return;
  }
  if (audio.paused) {
    audio.play().then(() => {
      audioAvailable = true;
      playPause.textContent = "❚❚";
    }).catch(showToast);
  } else {
    audio.pause();
    playPause.textContent = "▶";
  }
});

prevTrack.addEventListener("click", () => loadTrack(currentTrack - 1, true));
nextTrack.addEventListener("click", () => loadTrack(currentTrack + 1, true));

document.querySelectorAll(".track").forEach((trackEl, index) => {
  trackEl.addEventListener("click", () => {
    player.classList.add("show");
    loadTrack(index, true);
  });
});

audio.addEventListener("loadedmetadata", () => {
  duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTime.textContent = formatTime(audio.currentTime);
});

progress.addEventListener("input", () => {
  if (audio.duration) audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener("play", () => playPause.textContent = "❚❚");
audio.addEventListener("pause", () => playPause.textContent = "▶");
audio.addEventListener("ended", () => loadTrack(currentTrack + 1, true));

// -------------------------
// CONTADOR
// -------------------------
function updateCounter() {
  const counterSub = document.querySelector(".counter-sub");
  if (!CONFIG.relationshipStart) {
    counterSub.textContent = "Abra js/script.js e coloque a data real do início do namoro.";
    return;
  }

  const start = new Date(CONFIG.relationshipStart);
  const now = new Date();

  if (Number.isNaN(start.getTime()) || start > now) {
    counterSub.textContent = "Confira a data do namoro em js/script.js.";
    return;
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();

  if (hours < 0) { hours += 24; days--; }
  if (days < 0) {
    const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += previousMonth;
    months--;
  }
  if (months < 0) { months += 12; years--; }

  document.getElementById("years").textContent = years;
  document.getElementById("months").textContent = months;
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  counterSub.textContent = "E cada dia ainda é mais um capítulo da nossa história.";
}
updateCounter();
setInterval(updateCounter, 60000);

// -------------------------
// GALERIA / MODAL
// -------------------------
const photos = [...document.querySelectorAll(".photo")];
const modal = document.getElementById("photoModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
let modalIndex = 0;

function openPhoto(index) {
  modalIndex = index;
  const fig = photos[modalIndex];
  modalImage.src = fig.querySelector("img").src;
  modalImage.alt = fig.querySelector("img").alt;
  modalCaption.textContent = fig.dataset.caption || fig.querySelector("figcaption").textContent;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closePhoto() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function movePhoto(direction) {
  modalIndex = (modalIndex + direction + photos.length) % photos.length;
  openPhoto(modalIndex);
}
photos.forEach((photo, i) => photo.addEventListener("click", () => openPhoto(i)));
document.getElementById("modalClose").addEventListener("click", closePhoto);
document.getElementById("modalPrev").addEventListener("click", () => movePhoto(-1));
document.getElementById("modalNext").addEventListener("click", () => movePhoto(1));
modal.addEventListener("click", e => { if (e.target === modal) closePhoto(); });
document.addEventListener("keydown", e => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closePhoto();
  if (e.key === "ArrowLeft") movePhoto(-1);
  if (e.key === "ArrowRight") movePhoto(1);
});

// -------------------------
// RECOMEÇAR
// -------------------------
document.getElementById("restartBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Pequeno detalhe interativo no coração
document.getElementById("topHeart").addEventListener("click", () => {
  const heart = document.createElement("div");
  heart.textContent = "♥";
  heart.style.cssText = `
    position:fixed;right:30px;top:70px;z-index:300;color:#ff6b9d;
    font-size:20px;pointer-events:none;animation:heartFloat 1.4s ease forwards;
  `;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1400);
});
const style = document.createElement("style");
style.textContent = `
@keyframes heartFloat {
  0% { opacity:0; transform:translateY(10px) scale(.7); }
  20% { opacity:1; }
  100% { opacity:0; transform:translateY(-90px) scale(1.3); }
}`;
document.head.appendChild(style);
