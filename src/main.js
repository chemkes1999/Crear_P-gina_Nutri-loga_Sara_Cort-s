import "./styles.css";

const raw = import.meta.env;

const get = (k, fallback = "") => {
  const v = raw[`VITE_${k}`];
  if (v === undefined || v === null || String(v).trim() === "") return fallback;
  return String(v);
};

const enc = (s) => encodeURIComponent(String(s));

const nutriName = get("NUTRI_NAME", "Sara Cortés Hernández");
const email = get("EMAIL", "correo@ejemplo.com");
const instagramUrl = get("INSTAGRAM_URL", "https://instagram.com/");
const bookingUrl = get("BOOKING_URL", "#contacto");
const address = get("ADDRESS", "Consultorio · Tu ciudad");
const modality = get("MODALITY", "Presencial · En línea");
const credentials = get("CREDENTIALS", "Lic. en Nutrición · Educación alimentaria · Consulta clínica");
const clinicLocation = get("CLINIC_LOCATION", "Presencial en consultorio · En línea por videollamada");

const whatsappNumber = get("WHATSAPP_NUMBER", "520000000000");
const whatsappMessage = get("WHATSAPP_MESSAGE", `Hola ${nutriName}, me gustaría agendar una consulta.`);
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${enc(whatsappMessage)}`;

const heroImageUrl = get(
  "HERO_IMAGE_URL",
  "/sara.jpg"
);

const secondImageUrl = get(
  "SECOND_IMAGE_URL",
  "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Fotograf%C3%ADa%20realista%20editorial%20de%20una%20mesa%20minimalista%20con%20alimentos%20frescos%20coloridos%20%28frutas%2C%20verduras%2C%20granos%29%2C%20una%20libreta%20de%20notas%2C%20l%C3%A1piz%20y%20una%20cinta%20m%C3%A9trica%20sutil%2C%20luz%20natural%20c%C3%A1lida%2C%20estilo%20limpio%20y%20premium%2C%20sin%20texto%2C%20alta%20calidad&image_size=portrait_16_9"
);

const applyText = (key, value) => {
  document.querySelectorAll(`[data-env-text="${key}"]`).forEach((el) => {
    el.textContent = value;
  });
};

const applyHref = (key, value) => {
  document.querySelectorAll(`[data-env-href="${key}"]`).forEach((el) => {
    el.setAttribute("href", value);
  });
};

const applySrc = (key, value) => {
  document.querySelectorAll(`[data-env-src="${key}"]`).forEach((el) => {
    el.setAttribute("src", value);
  });
};

applyText("NUTRI_NAME", nutriName);
applyText("EMAIL", email);
applyText("ADDRESS", address);
applyText("MODALITY", modality);
applyText("CREDENTIALS", credentials);
applyText("CLINIC_LOCATION", clinicLocation);

applyHref("WHATSAPP_URL", whatsappUrl);
applyHref("BOOKING_URL", bookingUrl);
applyHref("INSTAGRAM_URL", instagramUrl);
applyHref("EMAIL_MAILTO", `mailto:${email}`);

applySrc("HERO_IMAGE_URL", heroImageUrl);
applySrc("SECOND_IMAGE_URL", secondImageUrl);

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

document.querySelectorAll("[data-animate='rise']").forEach((el) => {
  el.classList.add("animate-rise");
});

// Mobile Menu Logic
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const line1 = document.getElementById("line-1");
const line2 = document.getElementById("line-2");
const mobileLinks = document.querySelectorAll(".mobile-link");
const headerBg = document.getElementById("header-bg");

let isMenuOpen = false;

const toggleMenu = () => {
  isMenuOpen = !isMenuOpen;
  
  if (isMenuOpen) {
    // Open menu
    mobileMenu.classList.remove("opacity-0", "invisible", "-translate-y-4");
    mobileMenu.classList.add("opacity-100", "visible", "translate-y-0");
    
    // Animate hamburger to X
    line1.style.transform = "translateY(3.5px) rotate(45deg)";
    line2.style.transform = "translateY(-3.5px) rotate(-45deg)";
    
    // Solid background for header
    headerBg.classList.remove("bg-gradient-to-b", "from-sand-50/95", "via-sand-50/80", "to-sand-50/0");
    headerBg.classList.add("bg-sand-50/95", "border-b", "border-ink-950/5");
  } else {
    // Close menu
    mobileMenu.classList.add("opacity-0", "invisible", "-translate-y-4");
    mobileMenu.classList.remove("opacity-100", "visible", "translate-y-0");
    
    // Animate X back to hamburger
    line1.style.transform = "none";
    line2.style.transform = "none";
    
    // Restore gradient background (unless scrolled)
    if (window.scrollY < 20) {
      headerBg.classList.add("bg-gradient-to-b", "from-sand-50/95", "via-sand-50/80", "to-sand-50/0");
      headerBg.classList.remove("bg-sand-50/95", "border-b", "border-ink-950/5");
    }
  }
};

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", toggleMenu);
}

// Close menu when clicking a link
mobileLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (isMenuOpen) toggleMenu();
  });
});

// Handle scroll for header background
const header = document.getElementById("main-header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.classList.add("shadow-sm");
    headerBg.classList.remove("bg-gradient-to-b", "from-sand-50/95", "via-sand-50/80", "to-sand-50/0");
    headerBg.classList.add("bg-sand-50/95", "border-b", "border-ink-950/5");
  } else {
    header.classList.remove("shadow-sm");
    if (!isMenuOpen) {
      headerBg.classList.add("bg-gradient-to-b", "from-sand-50/95", "via-sand-50/80", "to-sand-50/0");
      headerBg.classList.remove("bg-sand-50/95", "border-b", "border-ink-950/5");
    }
  }
});
