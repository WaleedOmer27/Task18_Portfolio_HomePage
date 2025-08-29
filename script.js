
// =============================
// AOS (scroll animations)
// =============================
if (window.AOS) {
  AOS.init({
    duration: 800,
    once: true,
    offset: 60
  });
}

// =============================
// Dark mode with persistence
// =============================
const root = document.documentElement;
const darkToggle = document.getElementById("darkToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  root.classList.add("dark");
}

function applyThemeButton() {
  const isDark = root.classList.contains("dark");
  darkToggle.textContent = isDark ? "☀️" : "🌙";
}
applyThemeButton();

darkToggle.addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
  applyThemeButton();
});

// =============================
// Mobile menu
// =============================
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  const expanded = hamburger.getAttribute("aria-expanded") === "true";
  hamburger.setAttribute("aria-expanded", String(!expanded));
  navLinks.classList.toggle("active");
});

// Close menu on link click
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// =============================
// Filter logic (portfolio cards)
// =============================
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = Array.from(document.querySelectorAll(".card"));

function showCard(el) {
  el.classList.remove("hidden");
  el.style.display = "";
  requestAnimationFrame(() => el.classList.remove("hiding"));
}

function hideCard(el) {
  el.classList.add("hiding");
  setTimeout(() => {
    el.classList.add("hidden");
    el.style.display = "none";
  }, 180);
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;

    cards.forEach(card => {
      const match = cat === "all" || card.dataset.category === cat;
      if (match) showCard(card);
      else hideCard(card);
    });
  });
});

// =============================
// Modal functionality
// =============================
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalDemo = document.getElementById("modalDemo");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

// Open modal when "More Info" clicked
document.querySelectorAll(".more-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    if (!card) return;

    // Grab image safely
    const cardImg = card.querySelector("img");
    const imageSrc = card.dataset.image || (cardImg ? cardImg.src : "");

    modalImg.src = imageSrc;
    modalTitle.textContent = card.dataset.title || "";
    modalDesc.textContent = card.dataset.long || "";
    modalDemo.href = card.dataset.demo || "#";

    // Show modal
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

// Close modal function
function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("show")) {
    closeModal();
  }
});

// =============================
// Active nav link on scroll
// =============================
const sections = [
  { id: "hero", el: document.getElementById("hero") },
  { id: "about", el: document.getElementById("about") },
  { id: "portfolio", el: document.getElementById("portfolio") },
  { id: "contact", el: document.getElementById("contact") }
].filter(s => s.el);

const linkMap = {};
document.querySelectorAll(".nav-links a").forEach(a => {
  const href = a.getAttribute("href") || "";
  if (href.startsWith("#")) {
    linkMap[href.slice(1)] = a;
  }
});

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      Object.values(linkMap).forEach(a => a.classList.remove("active"));
      if (linkMap[id]) linkMap[id].classList.add("active");
    }
  });
}, {
  rootMargin: "-40% 0px -55% 0px",
  threshold: 0.01
});

sections.forEach(s => io.observe(s.el));

// =============================
// Back to Top button
// =============================
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});