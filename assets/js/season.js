// carregado no <head> (sem defer), como theme.js, para o tema do evento valer antes da página aparecer
const SEASON_OVERRIDE_KEY = "alienbyte_season_override";

// datas no formato MM-DD; um evento com fim menor que o início atravessa a virada do ano
const SEASONS = [
  { id: "natal", start: "12-01", end: "12-25" },
  { id: "ano-novo", start: "12-26", end: "01-06" },
];

const SNOWFLAKE_COUNT = 40;

function toMonthDay(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${month}-${day}`;
}

function isInSeason(season, monthDay) {
  if (season.start <= season.end) {
    return monthDay >= season.start && monthDay <= season.end;
  }
  return monthDay >= season.start || monthDay <= season.end;
}

function getSeasonByDate(date) {
  const monthDay = toMonthDay(date);
  return SEASONS.find((season) => isInSeason(season, monthDay))?.id ?? null;
}

// ?tema=natal | ano-novo | padrao força um tema até fechar a aba; ?tema=auto volta para a data
function getSeasonOverride() {
  const requested = new URLSearchParams(location.search).get("tema");
  try {
    if (requested === "auto") sessionStorage.removeItem(SEASON_OVERRIDE_KEY);
    else if (requested) sessionStorage.setItem(SEASON_OVERRIDE_KEY, requested);
    return sessionStorage.getItem(SEASON_OVERRIDE_KEY);
  } catch {
    return requested === "auto" ? null : requested;
  }
}

function resolveSeason(date) {
  const override = getSeasonOverride();
  if (override === "padrao") return null;
  if (SEASONS.some((season) => season.id === override)) return override;
  return getSeasonByDate(date);
}

function getNextNewYear(now) {
  const year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
  return new Date(year, 0, 1);
}

function formatCountdown(now) {
  const newYear = getNextNewYear(now);
  const remaining = newYear - now;
  if (remaining <= 0) return `Feliz ${newYear.getFullYear()}!`;

  const totalMinutes = Math.floor(remaining / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = String(Math.floor(totalMinutes / 60) % 24).padStart(2, "0");
  const minutes = String(totalMinutes % 60).padStart(2, "0");
  return `Faltam ${days}d ${hours}h ${minutes}min para ${newYear.getFullYear()}`;
}

function createSeasonBar(season) {
  const bar = document.createElement("div");
  bar.className = "season-bar";

  if (season === "natal") {
    bar.innerHTML = `<i class="bx bx-gift" aria-hidden="true"></i>
      <span>Especial de Natal<span class="season-bar__extra"> · presentes para todos os planetas</span></span>`;
    return bar;
  }

  bar.innerHTML = `<i class="bx bxs-star" aria-hidden="true"></i>
    <span><span class="season-bar__countdown"></span><span class="season-bar__extra"> · ano novo, setup novo</span></span>`;
  const countdown = bar.querySelector(".season-bar__countdown");
  const update = () => { countdown.textContent = formatCountdown(new Date()); };
  update();
  setInterval(update, 30000);
  return bar;
}

function createSnow() {
  const snow = document.createElement("div");
  snow.className = "season-snow";
  snow.setAttribute("aria-hidden", "true");

  for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
    const flake = document.createElement("span");
    flake.style.setProperty("--x", `${Math.random() * 100}%`);
    flake.style.setProperty("--size", `${2 + Math.random() * 4}px`);
    flake.style.setProperty("--drift", `${Math.random() * 60 - 30}px`);
    flake.style.setProperty("--duration", `${8 + Math.random() * 10}s`);
    // atraso negativo: a neve já começa espalhada pela tela, sem "chuva" inicial
    flake.style.setProperty("--delay", `${-Math.random() * 18}s`);
    snow.appendChild(flake);
  }
  return snow;
}

function initSeasonDecorations() {
  const season = document.documentElement.dataset.season;
  if (!season) return;

  document.querySelector("nav .navbar")?.prepend(createSeasonBar(season));

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (season === "natal" && !prefersReducedMotion) document.body.appendChild(createSnow());
}

const activeSeason = resolveSeason(new Date());
if (activeSeason) document.documentElement.dataset.season = activeSeason;
document.addEventListener("partialsLoaded", initSeasonDecorations);
