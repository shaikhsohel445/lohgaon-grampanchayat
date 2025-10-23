// Language Toggle Functionality
let currentLang = "mr" // Default language is Marathi

const langToggle = document.getElementById("langToggle")
const elementsWithLang = document.querySelectorAll("[data-mr][data-en]")

function switchLanguage() {
  currentLang = currentLang === "mr" ? "en" : "mr"

  // Update all elements with language data
  elementsWithLang.forEach((element) => {
    const marathiText = element.getAttribute("data-mr")
    const englishText = element.getAttribute("data-en")

    if (currentLang === "en") {
      element.textContent = englishText
    } else {
      element.textContent = marathiText
    }
  })

  // Update language toggle button
  const langMr = document.querySelectorAll(".lang-mr")
  const langEn = document.querySelectorAll(".lang-en")

  if (currentLang === "en") {
    langMr.forEach((el) => (el.style.display = "none"))
    langEn.forEach((el) => (el.style.display = "inline"))
    document.body.classList.add("lang-en")
  } else {
    langMr.forEach((el) => (el.style.display = "inline"))
    langEn.forEach((el) => (el.style.display = "none"))
    document.body.classList.remove("lang-en")
  }

  // Save language preference
  localStorage.setItem("preferredLanguage", currentLang)
}

// Load saved language preference
const savedLang = localStorage.getItem("preferredLanguage")
if (savedLang && savedLang !== currentLang) {
  switchLanguage()
}

langToggle.addEventListener("click", switchLanguage)

// Mobile Navigation Toggle
const mobileToggle = document.getElementById("mobileToggle")
const navMenu = document.getElementById("navMenu")

mobileToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
    navMenu.classList.remove("active")
  }
})

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
  })
})

// WhatsApp Popup Functionality
const whatsappFloat = document.getElementById("whatsappFloat")
const whatsappPopup = document.getElementById("whatsappPopup")
const popupClose = document.getElementById("popupClose")

whatsappFloat.addEventListener("click", () => {
  whatsappPopup.classList.toggle("active")
})

popupClose.addEventListener("click", () => {
  whatsappPopup.classList.remove("active")
})

// Close popup when clicking outside
document.addEventListener("click", (e) => {
  if (!whatsappPopup.contains(e.target) && !whatsappFloat.contains(e.target)) {
    whatsappPopup.classList.remove("active")
  }
})

// News Slider - Duplicate slides for infinite scroll
const slider = document.getElementById("newsSlider")
if (slider) {
  const slides = slider.innerHTML
  slider.innerHTML = slides + slides // Duplicate slides for seamless loop
}

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
const animateElements = document.querySelectorAll(
  ".quick-card, .service-card, .scheme-card, .news-article, .content-card",
)
animateElements.forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Console log for debugging
console.log("[v0] Lohgaon Gram Panchayat website loaded successfully")
console.log("[v0] Current language:", currentLang)
