const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

const setHeader = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 24);
};

setHeader();
window.addEventListener("scroll", setHeader, { passive: true });

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", document.body.classList.contains("menu-open"));
  });
}

navLinks.forEach((link) => {
  const current = location.pathname.split("/").pop() || "index.html";
  if (link.getAttribute("href") === current) link.classList.add("active");
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });

document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));

const tabData = {
  day1: {
    label: "Friday 10 PM",
    title: "DEEP MASSIVE DROPS",
    text: "Sub-heavy house, red lasers, cold bottles, and a packed room until sunrise."
  },
  day2: {
    label: "Saturday 11 PM",
    title: "NEON PRESSURE",
    text: "Purple smoke, hip-hop edits, champagne flashes, and a midnight guest selector."
  },
  day3: {
    label: "Sunday 9 PM",
    title: "AFTER DARK RITUAL",
    text: "A smoother late session with deep grooves, VIP tables, and low-lit club energy."
  }
};

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    const data = tabData[tab.dataset.tab];
    const label = document.querySelector(".tab-label");
    const title = document.querySelector(".event-copy h3");
    const text = document.querySelector(".event-copy p:not(.eyebrow)");
    if (data && label && title && text) {
      label.textContent = data.label;
      title.textContent = data.title;
      text.textContent = data.text;
    }
  });
});

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    if (!button) return;
    const original = button.textContent;
    button.textContent = "Sent";
    setTimeout(() => {
      button.textContent = original;
      form.reset();
    }, 1400);
  });
});

const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const lightboxImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector("button");
  document.querySelectorAll(".lightbox-gallery img").forEach((image) => {
    image.addEventListener("click", () => {
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.removeAttribute("src");
  };
  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
}
