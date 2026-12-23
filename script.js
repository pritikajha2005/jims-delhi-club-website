const header = document.getElementById("site-header");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav__links a");
const desktopQuery = window.matchMedia("(min-width: 960px)");

/* ---------- Mobile navigation ---------- */
function setMenuOpen(isOpen) {
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navMenu.classList.toggle("is-open", isOpen);
  if (isOpen) {
    // Place the panel directly under the header, wherever it currently sits
    const headerBottom = header.getBoundingClientRect().bottom;
    navMenu.style.setProperty("--menu-top", `${headerBottom}px`);
  }
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

// Close the menu after choosing a link, pressing Escape, or resizing to desktop
navMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
    setMenuOpen(false);
    navToggle.focus();
  }
});

desktopQuery.addEventListener("change", () => setMenuOpen(false));

/* ---------- Header shadow once the page scrolls ---------- */
function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* ---------- Highlight the nav link for the section in view ---------- */
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  },
  // A section counts as "current" when it crosses the middle band of the screen
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((section) => sectionObserver.observe(section));

/* ---------- Fade sections in as they scroll into view ---------- */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // animate once only
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Live dates ---------- */
// The club posts a "<Month> menu" highlight on Instagram each month
const monthName = new Date().toLocaleString("en-GB", { month: "long" });
document.querySelectorAll("[data-month]").forEach((el) => {
  el.textContent = `${monthName}'s`;
});
document.querySelectorAll("[data-month-highlight]").forEach((el) => {
  el.textContent = `${monthName} menu`;
});

document.getElementById("year").textContent = new Date().getFullYear();
