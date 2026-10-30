// sem backend ainda: evita que o GET padrão jogue os dados do formulário na URL
const contactForm = document.getElementById("contact-form");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.reset();
  contactForm.querySelector(".contact-status").textContent = "Mensagem enviada! Responderemos em breve.";
});
