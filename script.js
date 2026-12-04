const menu = document.getElementById("menu");
const navlinks = document.getElementById("navlinks");
if (menu && navlinks) {
  menu.addEventListener("click", () => navlinks.classList.toggle("open"));
  navlinks.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => navlinks.classList.remove("open"))
  );
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
const progress = document.getElementById("progress");
window.addEventListener("scroll", () => {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
}, { passive: true });
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".fade").forEach(el => observer.observe(el));
} else {
  document.querySelectorAll(".fade").forEach(el => el.classList.add("visible"));
}