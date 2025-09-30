// ================== Helpers ==================
const $  = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

// ================== Elementos base ==================
const searchInput   = $("#searchInput");
const clearBtn      = $("#clearSearch");
const newsGrid      = $("#newsGrid");
const cards         = $$(".card", newsGrid);
const resultsCount  = $("#resultsCount");
const emptyState    = $("#emptyState");
const yearSpan      = $("#year");
const subscribeForm = $("#subscribeForm");
const subscribeMsg  = $("#subscribeMsg");

// Año actual
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// ================== Filtros (pestañas + búsqueda) ==================
function getActiveTabId(){
  const active = document.querySelector('input[name="tab"]:checked');
  return active ? active.id : "tab-todas";
}
function passesTabFilter(card){
  const tab = getActiveTabId();
  if (tab === "tab-todas") return true;
  const map = {
    "tab-local": "local",
    "tab-eventos": "eventos",
    "tab-deportes": "deportes",
    "tab-cultura": "cultura"
  };
  const cat = card.getAttribute("data-cat");
  return map[tab] ? cat === map[tab] : true;
}
function passesSearch(card, query){
  if (!query) return true;
  const q = query.toLowerCase();
  const text = card.textContent.toLowerCase();
  const cat  = (card.getAttribute("data-cat") || "").toLowerCase();
  return text.includes(q) || cat.includes(q);
}
function applyFilters(){
  const query = (searchInput?.value || "").trim();
  let visible = 0;

  // Recolectar cartas actuales (incluye sugerencias nuevas)
  const currentCards = $$(".card", newsGrid);

  currentCards.forEach(card => {
    const show = passesTabFilter(card) && passesSearch(card, query);
    card.dataset.hide = show ? "false" : "true";
    if (show) visible += 1;
  });

  if (resultsCount) resultsCount.textContent = `${visible} resultado${visible===1?"":"s"}`;
  if (emptyState) emptyState.classList.toggle("hidden", visible !== 0);
}

// Eventos de búsqueda y pestañas
searchInput?.addEventListener("input", applyFilters);
clearBtn?.addEventListener("click", () => {
  searchInput.value = "";
  applyFilters();
  searchInput.focus();
});
$$('input[name="tab"]').forEach(r => r.addEventListener("change", applyFilters));

// ================== Suscripción (simulada) ==================
subscribeForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("#email")?.value?.trim();
  if(!email || !/^\S+@\S+\.\S+$/.test(email)){
    subscribeMsg.textContent = "Ingresa un correo válido.";
    subscribeMsg.style.color = "var(--danger)";
    return;
  }
  subscribeMsg.textContent = "¡Gracias! Te llegarán novedades pronto.";
  subscribeMsg.style.color = "green";
  subscribeForm.reset();
});

// ================== Modal Sugerencias ==================
const suggestModal     = $("#suggestModal");
const openSuggestBtn   = $("#openSuggestBtn");
const closeSuggestBtn  = $("#closeSuggestBtn");
const cancelSuggestBtn = $("#cancelSuggestBtn");
const sugBackdrop      = suggestModal?.querySelector(".modal-backdrop");

function openModal(){
  suggestModal?.classList.remove("hidden");
  suggestModal?.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeModal(){
  suggestModal?.classList.add("hidden");
  suggestModal?.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
  // limpiar mensajes/preview y formulario
  if (sugMsg) { sugMsg.textContent = ""; sugMsg.style.color = ""; }
  if (sugPreview){ sugPreview.src = ""; sugPreview.classList.add("hidden"); }
  if (suggestForm) suggestForm.reset();
}

openSuggestBtn?.addEventListener("click", openModal);
closeSuggestBtn?.addEventListener("click", closeModal);
cancelSuggestBtn?.addEve
