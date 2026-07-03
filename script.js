/* ─── Navbar scroll effect ───────────────────────────────── */
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

/* ─── Hamburger menu ─────────────────────────────────────── */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

/* ─── YouTube Modal ──────────────────────────────────────── */
const trigger = document.getElementById("ytTrigger");
const overlay = document.getElementById("ytOverlay");
const frame   = document.getElementById("ytFrame");
const ytClose = document.getElementById("ytClose");

function openVideo() {
  // data-video holds ONLY the video ID e.g. "9v1A-NYDnKo"
  const id = trigger.dataset.video;
  frame.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden"; // prevent background scroll
}

function closeVideo() {
  frame.src = ""; // stops audio/video instantly
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

trigger.addEventListener("click", openVideo);
ytClose.addEventListener("click", closeVideo);

// Click dark backdrop to close
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeVideo();
});

// Escape key to close
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeVideo();
});

/* ─── Swiper ─────────────────────────────────────────────── */
const swiper = new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  speed: 1200,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

/* ─── FAQ accordion ──────────────────────────────────────── */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.querySelector(".faq-question").addEventListener("click", () => {
    faqItems.forEach((faq) => {
      if (faq !== item) {
        faq.classList.remove("active");
        faq.querySelector(".faq-answer").style.maxHeight = null;
      }
    });

    item.classList.toggle("active");
    const answer = item.querySelector(".faq-answer");
    answer.style.maxHeight = item.classList.contains("active")
      ? answer.scrollHeight + "px"
      : null;
  });
});
