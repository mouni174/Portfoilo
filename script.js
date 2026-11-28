/* ==========================================================
   Portfolio – Tadikonda Mounika
   ----------------------------------------------------------
   Add your real URLs below. Any link left empty ("") is
   automatically hidden, so no fake or broken links appear.
   ========================================================== */
const LINKS = {
  linkedin: "https://www.linkedin.com/in/tadikonda-mounika-aa93b0294/",
  github: "https://github.com/mouni174",
  projects: {
    "student-management": "https://github.com/mouni174/System-Managuement",
    "auto-form-filling": "https://auto-form-filling-agent.onrender.com",
    "studybuddy": "https://studybuddy-mouni174.streamlit.app/?utm_source=chatgpt.com"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Apply profile links (hide when empty) ---------- */
  document.querySelectorAll("[data-link]").forEach((item) => {
    const url = LINKS[item.dataset.link];
    const anchor = item.querySelector("a");
    if (url) anchor.href = url;
    else item.hidden = true;
  });

  document.querySelectorAll("[data-project]").forEach((btn) => {
    const url = LINKS.projects[btn.dataset.project];
    if (url) btn.href = url;
    else btn.hidden = true;
  });

  /* ---------- Mobile navigation ---------- */
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  const closeMenu = () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  /* ---------- Navbar shadow on scroll ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Active nav link highlighting ---------- */
  const links = menu.querySelectorAll('a[href^="#"]:not(.nav-cta)');
  const sections = [...links]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
        );
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
