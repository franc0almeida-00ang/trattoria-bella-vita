// Header background on scroll
const header = document.getElementById("header");
const onScrollHeader = () => {
  if (window.scrollY > 40) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
};
window.addEventListener("scroll", onScrollHeader);
onScrollHeader();

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  const isActive = navLinks.classList.toggle("active");
  hamburger.classList.toggle("active", isActive);
  hamburger.setAttribute("aria-expanded", String(isActive));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// Scroll reveal animations
const aosElements = document.querySelectorAll("[data-aos]");
const aosObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("aos-visible");
        aosObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
aosElements.forEach((el) => aosObserver.observe(el));

// Animated counters (supports decimals via data-decimal)
const counters = document.querySelectorAll(".counter");
const animateCounter = (el) => {
  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimal, 10) || 0;
  const duration = 1800;
  const startTime = performance.now();

  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = eased * target;
    el.textContent = decimals > 0
      ? value.toFixed(decimals)
      : Math.floor(value).toLocaleString("pt-BR");
    if (progress < 1) requestAnimationFrame(step);
    else {
      el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString("pt-BR");
    }
  };
  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
counters.forEach((counter) => counterObserver.observe(counter));

// Contact form (demo submission)
const contactForm = document.getElementById("contact-form");
const formMsg = document.getElementById("form-msg");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formMsg.textContent = "Mensagem enviada! Em breve nossa equipe confirmará sua reserva.";
  contactForm.reset();
});
