
const PASSWORD = "1981August5";

const lockScreen = document.getElementById("lockScreen");
const introScreen = document.getElementById("introScreen");
const mainContent = document.getElementById("mainContent");
const unlockBtn = document.getElementById("unlockBtn");
const startBtn = document.getElementById("startBtn");
const passwordInput = document.getElementById("passwordInput");
const errorText = document.getElementById("errorText");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

function unlock() {
  if (passwordInput.value.trim() === PASSWORD) {
    errorText.textContent = "";
    lockScreen.classList.remove("active");
    introScreen.classList.add("active");
  } else {
    errorText.textContent = "That password is not correct. Try again ❤️";
  }
}

unlockBtn.addEventListener("click", unlock);
passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") unlock();
});

startBtn.addEventListener("click", async () => {
  introScreen.classList.remove("active");
  mainContent.classList.remove("hidden");
  musicToggle.classList.remove("hidden");

  try {
    await bgMusic.play();
    musicToggle.textContent = "🔊";
  } catch (err) {
    musicToggle.textContent = "🎵";
  }

  createPetals();
  revealOnScroll();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

musicToggle.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicToggle.textContent = "🔊";
    } catch (err) {
      musicToggle.textContent = "🎵";
    }
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
  }
});

function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.35 ? "🌹" : "🌸";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = 14 + Math.random() * 18 + "px";
  petal.style.animationDuration = 6 + Math.random() * 6 + "s";
  petal.style.setProperty("--drift", (Math.random() * 160 - 80) + "px");
  petal.style.opacity = 0.55 + Math.random() * 0.35;
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 13000);
}

function createPetals() {
  for (let i = 0; i < 18; i++) {
    setTimeout(createPetal, i * 180);
  }
  setInterval(createPetal, 550);
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}
