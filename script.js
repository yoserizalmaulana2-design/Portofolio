/* =========================================
   DEV_ROOT Portfolio — script.js
   ========================================= */

// ---------- Typing Animation ----------
const phrases = ["Halo selamat datang di website saya"];
let phraseIndex = 0;
let charIndex = 0;
const typingSpeed = 100;
const eraseSpeed = 50;
const delayBetweenPhrases = 2000;

const typingTextElement = document.getElementById("typing-text");

function type() {
  if (!typingTextElement) return;
  if (charIndex < phrases[phraseIndex].length) {
    typingTextElement.textContent += phrases[phraseIndex].charAt(charIndex);
    typingTextElement.classList.add("typing-cursor");
    charIndex++;
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, delayBetweenPhrases);
  }
}

function erase() {
  if (!typingTextElement) return;
  if (charIndex > 0) {
    typingTextElement.textContent = phrases[phraseIndex].substring(
      0,
      charIndex - 1,
    );
    charIndex--;
    setTimeout(erase, eraseSpeed);
  } else {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(type, typingSpeed);
  }
}

// ---------- Flicker Animation on Glass Panels ----------
function applyFlickerDelays() {
  const flickerElements = document.querySelectorAll(".glass-panel");
  flickerElements.forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`;
    el.classList.add("flicker-in-load");
  });
}

// ---------- Contact Form Handling ----------
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = "PESAN TERKIRIM ✓";
    btn.disabled = true;
    btn.style.opacity = "0.7";
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      btn.style.opacity = "";
      form.reset();
    }, 3000);
  });
}

// ---------- Mobile Menu Toggle ----------
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!mobileMenuBtn || !mobileMenu) return;

  // Toggle menu on button click
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Close menu when a link is clicked
  const menuLinks = mobileMenu.querySelectorAll("a");
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.add("hidden");
    }
  });
}

// ---------- Navbar Active Link Detection & Smooth Scroll ----------
function initNavbarScroll() {
  const navLinks = document.querySelectorAll("nav a, #mobile-menu a");
  const sections = document.querySelectorAll("section[id]");

  // Add click animation and smooth scroll
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      // Add pulse animation
      const pulse = document.createElement("span");
      pulse.className = "click-pulse";
      pulse.style.position = "absolute";
      pulse.style.width = "100%";
      pulse.style.height = "100%";
      pulse.style.pointerEvents = "none";
      link.style.position = "relative";
      link.style.overflow = "hidden";
      link.appendChild(pulse);

      // Get target section
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        // Smooth scroll with offset for header (navbar height)
        const headerHeight = 100;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Update active link on scroll
  window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;

      if (
        window.pageYOffset >= sectionTop &&
        window.pageYOffset < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    // Update active class on all nav links
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });
}

// ---------- Init on DOM Ready ----------
document.addEventListener("DOMContentLoaded", () => {
  // Clear any server-rendered text and start typing
  if (typingTextElement) {
    typingTextElement.textContent = "";
    setTimeout(type, 1000);
  }

  applyFlickerDelays();
  initContactForm();
  initMobileMenu();
  initNavbarScroll();
});
