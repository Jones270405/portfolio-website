"use strict";

/* -----------------------------
   Smooth Scroll (Safe Version)
------------------------------*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const targetEl = document.querySelector(targetId);

    if (!targetEl) return; // prevent errors

    e.preventDefault();

    targetEl.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

/* -----------------------------
   Scroll Fade-in Animation
------------------------------*/
const elements = document.querySelectorAll(".section, .project-card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.1
  }
);

elements.forEach((el) => {
  observer.observe(el);
});