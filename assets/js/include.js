// carrega nav e footer compartilhados e avisa o resto da página quando terminar
async function loadPartial(url, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    container.innerHTML = await res.text();
  } catch (error) {
    console.error(`Falha ao carregar ${url}:`, error);
  }
}

// dispara mesmo se um partial falhar, para carrinho e favoritos continuarem funcionando
Promise.all([
  loadPartial("partials/nav.html", "nav-placeholder"),
  loadPartial("partials/footer.html", "footer-placeholder"),
]).then(() => {
  document.dispatchEvent(new Event("partialsLoaded"));
});
