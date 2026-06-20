const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");
const quoteForm = document.querySelector("[data-quote-form]");
const formNote = document.querySelector("[data-form-note]");
const year = document.querySelector("[data-year]");

const contactEmail = "carmelitohopkins@gmail.com";

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const name = formData.get("name")?.toString().trim() || "New customer";
    const contact = formData.get("contact")?.toString().trim() || "Not provided";
    const neighborhood = formData.get("neighborhood")?.toString().trim() || "Not provided";
    const service = formData.get("service")?.toString().trim() || "Exterior window cleaning";
    const notes = formData.get("notes")?.toString().trim() || "No extra notes.";

    const subject = `Quote request from ${name}`;
    const body = [
      "Hi Suwanee Window Cleaning,",
      "",
      "I'd like an exterior window cleaning quote.",
      "",
      `Name: ${name}`,
      `Phone or email: ${contact}`,
      `Neighborhood: ${neighborhood}`,
      `Service needed: ${service}`,
      "",
      "Project notes:",
      notes,
      "",
      "Thank you!"
    ].join("\n");

    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    if (formNote) {
      formNote.textContent = "Your email app should open with the quote request filled in.";
    }
  });
}
