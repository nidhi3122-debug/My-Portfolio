// Typed.js animation
var typed = new Typed('#typed', {
  strings: ["Frontend Developer", "UI/UX Designer", "Creative Coder"],
  typeSpeed: 80,
  backSpeed: 50,
  loop: true
});

// Smooth scroll
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// Vanilla Tilt for project cards
VanillaTilt.init(document.querySelectorAll(".project-card"), {
  max: 25,
  speed: 400
});

// Particles.js background
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 80 },
    "size": { "value": 3 },
    "move": { "speed": 2 },
    "line_linked": { "enable": true, "color": "#ff4d4d" }
  }
});

// Music autoplay + toggle
const music = document.getElementById("bg-music");

// Try to autoplay when page loads
window.addEventListener("load", () => {
  music.play().catch(() => {
    // If blocked, wait for first click anywhere
    document.body.addEventListener("click", () => {
      music.play();
    }, { once: true });
  });
});

function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}
