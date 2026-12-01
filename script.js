
// ====================================
// ADITYA WEB STUDIO - CONFIGURATION
// ====================================

// Replace these with your actual details.
const BUSINESS_EMAIL = "chandraadirya2311@gmail.com";
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Automatically update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Display email
document.getElementById("emailDisplay").textContent =
  BUSINESS_EMAIL;

// WhatsApp button
const whatsappButton = document.getElementById("whatsappButton");

if (/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
  whatsappButton.href =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(
      "Hello Aditya Web Studio! I want to discuss a project."
    );
} else {
  whatsappButton.hidden = true;
}

// Contact form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !service || !message) {
    alert("Please fill in all the fields.");
    return;
  }

  if (BUSINESS_EMAIL === "YOUR_EMAIL@example.com") {
    alert("Please configure your business email in script.js first.");
    return;
  }

  const subject = encodeURIComponent(
    "New Project Enquiry - " + service
  );

  const body = encodeURIComponent(
    "Name: " + name +
    "\nEmail: " + email +
    "\nService: " + service +
    "\nProject Details: " + message
  );

  window.location.href =
    "mailto:" + BUSINESS_EMAIL +
    "?subject=" + subject +
    "&body=" + body;
});
