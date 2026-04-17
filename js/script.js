// ─── NAVBAR SHADOW ON SCROLL ───────────────────
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (!nav) return;

  nav.style.boxShadow =
    window.scrollY > 10
      ? "0 4px 12px rgba(0,0,0,0.12)"
      : "0 2px 8px rgba(0,0,0,0.06)";
});


// ─── BUTTON CLICK EFFECT ───────────────────────
document.querySelectorAll(".btn-primary").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "translateY(-2px) scale(0.95)";

    setTimeout(() => {
      btn.style.transform = "translateY(-2px) scale(1)";
    }, 150);
  });
});


// ─── SCROLL FADE-IN (INTERSECTION OBSERVER) ───
const elements = document.querySelectorAll(".fade-in");

if (elements.length > 0) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";

          // optional: stop observe lepas muncul (performance)
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2 // trigger bila 20% nampak
    }
  );

  elements.forEach(el => observer.observe(el));
}