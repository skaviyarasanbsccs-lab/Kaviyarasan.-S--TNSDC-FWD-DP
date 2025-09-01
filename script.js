// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Fake form submission
function submitForm(event) {
  event.preventDefault();
  alert("Message sent successfully!");
}