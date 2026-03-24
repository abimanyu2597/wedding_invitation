const weddingDate = new Date("2026-06-25T10:30:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const scrollProgress = document.getElementById("scrollProgress");
const revealElements = document.querySelectorAll(".reveal");
const petalsContainer = document.getElementById("petals");
const introScreen = document.getElementById("introScreen");
const enterInviteBtn = document.getElementById("enterInviteBtn");

let isPlaying = false;

/* Countdown */
function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

/* Music */
async function playMusic() {
  try {
    await music.play();
    isPlaying = true;
    musicIcon.textContent = "❚❚";
    musicToggle.classList.add("playing");
  } catch (error) {
    console.error("Audio play failed:", error);
  }
}

function pauseMusic() {
  music.pause();
  isPlaying = false;
  musicIcon.textContent = "♪";
  musicToggle.classList.remove("playing");
}

musicToggle.addEventListener("click", async () => {
  if (!isPlaying) {
    await playMusic();
  } else {
    pauseMusic();
  }
});

/* Intro */
enterInviteBtn.addEventListener("click", async () => {
  introScreen.classList.add("hidden");
  await playMusic();
});

/* Reveal on scroll */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((el) => observer.observe(el));

/* Scroll progress */
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress);
updateScrollProgress();

/* Petals */
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${6 + Math.random() * 6}s`;
  petal.style.opacity = `${0.45 + Math.random() * 0.4}`;
  petal.style.transform = `scale(${0.7 + Math.random() * 0.8}) rotate(${Math.random() * 360}deg)`;

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 12000);
}

setInterval(createPetal, 550);

/* Gentle parallax */
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  const y = window.scrollY;
  hero.style.backgroundPosition = `center ${y * 0.12}px`;
});