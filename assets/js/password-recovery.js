// fluxo demonstrativo de "esqueci a senha": sem backend, só alterna as etapas da página
const PASSWORD_RULES = {
  length: (password) => password.length >= 8,
  case: (password) => /[a-z]/.test(password) && /[A-Z]/.test(password),
  number: (password) => /\d/.test(password),
};

const steps = document.querySelectorAll(".recovery-step");

// mostra só a etapa pedida e leva o foco ao título dela, para leitores de tela anunciarem a mudança
function showStep(name) {
  steps.forEach((step) => {
    step.hidden = step.dataset.step !== name;
  });
  document.querySelector(`.recovery-step[data-step="${name}"] .form-title`)?.focus();
}

function setError(element, message) {
  element.textContent = message;
}

function getBrokenRules(password) {
  return Object.keys(PASSWORD_RULES).filter((rule) => !PASSWORD_RULES[rule](password));
}

function updateRuleList(password) {
  document.querySelectorAll(".password-rules__item").forEach((item) => {
    const isMet = PASSWORD_RULES[item.dataset.rule](password);
    item.classList.toggle("is-met", isMet);
    item.querySelector("i").className = isMet ? "bx bx-check-circle" : "bx bx-circle";
  });
}

function initEmailStep() {
  const form = document.getElementById("recovery-email-form");
  const input = document.getElementById("recovery-email");
  const error = document.getElementById("recovery-email-error");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = input.value.trim();

    if (!email) {
      setError(error, "Informe o e-mail da sua conta.");
      input.focus();
      return;
    }
    if (!input.checkValidity()) {
      setError(error, "Esse e-mail não parece válido. Confira e tente de novo.");
      input.focus();
      return;
    }

    setError(error, "");
    document.querySelector(".recovery-email-echo").textContent = email;
    showStep("sent");
  });
}

function initSentStep() {
  document.getElementById("recovery-open-link").addEventListener("click", () => showStep("reset"));
  document.getElementById("recovery-change-email").addEventListener("click", () => {
    showStep("email");
    document.getElementById("recovery-email").focus();
  });
}

function initPasswordToggles() {
  document.querySelectorAll(".password-toggle").forEach((button) => {
    const input = document.getElementById(button.getAttribute("aria-controls"));
    const hiddenLabel = button.getAttribute("aria-label");
    const visibleLabel = hiddenLabel.replace("Mostrar", "Ocultar");

    button.addEventListener("click", () => {
      const willShow = input.type === "password";
      input.type = willShow ? "text" : "password";
      button.setAttribute("aria-pressed", String(willShow));
      button.setAttribute("aria-label", willShow ? visibleLabel : hiddenLabel);
      button.querySelector("i").className = willShow ? "bx bx-hide" : "bx bx-show";
    });
  });
}

function initResetStep() {
  const form = document.getElementById("recovery-reset-form");
  const password = document.getElementById("recovery-password");
  const confirmation = document.getElementById("recovery-password-confirm");
  const error = document.getElementById("recovery-reset-error");

  password.addEventListener("input", () => updateRuleList(password.value));

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (getBrokenRules(password.value).length) {
      setError(error, "A nova senha ainda não cumpre todos os requisitos.");
      password.focus();
      return;
    }
    if (password.value !== confirmation.value) {
      setError(error, "As senhas não são iguais.");
      confirmation.focus();
      return;
    }

    setError(error, "");
    form.reset();
    updateRuleList("");
    showStep("done");
  });
}

initEmailStep();
initSentStep();
initPasswordToggles();
initResetStep();
