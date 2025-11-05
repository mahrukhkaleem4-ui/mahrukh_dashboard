// Theme Switcher (Home Page)
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
      themeToggle.textContent = "☀️ Light Mode";
    } else {
      themeToggle.textContent = "🌙 Dark Mode";
    }
  });
}

// Digital Clock (Home Page)
const clock = document.getElementById("digital-clock");
if (clock) {
  setInterval(() => {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString();
  }, 1000);
}

// Skill Progress Bars (Skills Page)
document.querySelectorAll(".progress-bar").forEach((bar) => {
  const value = bar.getAttribute("data-skill");
  setTimeout(() => {
    bar.style.width = value;
  }, 500);
});

// Project Filter (Projects Page)
const filter = document.getElementById("tech-filter");
if (filter) {
  filter.addEventListener("change", () => {
    const tech = filter.value;
    document.querySelectorAll(".project").forEach((proj) => {
      proj.style.display = tech === "all" || proj.dataset.tech === tech ? "block" : "none";
    });
  });
}

// Contact Form Validation
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msgBox = document.getElementById("form-message");

    if (!name || !email || !message) {
      msgBox.textContent = "⚠️ Please fill out all fields.";
      msgBox.style.color = "red";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      msgBox.textContent = "⚠️ Please enter a valid email address.";
      msgBox.style.color = "red";
    } else {
      msgBox.textContent = "✅ Message sent successfully!";
      msgBox.style.color = "green";
      form.reset();
    }
  });
}
