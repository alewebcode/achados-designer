(function () {
  "use strict";

  var cfg = window.SITE || {};
  var todos = (window.PRODUTOS || []).slice().sort(function (a, b) {
    return String(b.data || "").localeCompare(String(a.data || ""));
  });

  var estado = { categoria: "Todas", termo: "", visiveis: cfg.porPagina || 12 };

  var el = {
    cards: document.getElementById("cards"),
    chips: document.getElementById("chips"),
    total: document.getElementById("total-indicacoes"),
    vazio: document.getElementById("vazio"),
    mais: document.getElementById("mais"),
    maisWrap: document.getElementById("mais-wrap"),
    resultado: document.getElementById("resultado"),
    form: document.getElementById("form-busca"),
    busca: document.getElementById("busca"),
    detalhes: document.getElementById("busca-detalhes"),
    limpar: document.getElementById("limpar")
  };

  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function rotuloData(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return "";
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var dias = Math.round((hoje - d) / 864e5);
    if (dias <= 0) return "hoje";
    if (dias === 1) return "ontem";
    if (dias < 7) return "há " + dias + " dias";
    return d.toLocaleDateString("pt-BR", { day: "numeric", month: "short" }).replace(".", "");
  }

  function filtrados() {
    var t = norm(estado.termo);
    return todos.filter(function (p) {
      if (estado.categoria !== "Todas" && p.categoria !== estado.categoria) return false;
      if (!t) return true;
      return norm(p.nome + " " + p.loja + " " + p.categoria).indexOf(t) !== -1;
    });
  }

  function cardHTML(p, i) {
    var midia = p.imagem
      ? '<img src="' + esc(p.imagem) + '" alt="" width="800" height="800" loading="' + (i < 4 ? "eager" : "lazy") + '" decoding="async">'
      : '<div class="card-padrao"><img src="assets/monograma.png" alt="" width="120" height="95"></div>';
    var preco = p.preco
      ? '<p class="card-preco">' + (p.precoAntes ? "<s>" + esc(p.precoAntes) + "</s>" : "") + esc(p.preco) + "</p>"
      : "";
    var selo = p.selo ? '<span class="card-selo">' + esc(p.selo) + "</span>" : "";
    return (
      '<li><article class="card">' + selo +
      '<div class="card-midia">' + midia + "</div>" +
      '<div class="card-corpo">' +
      '<p class="card-data"><img class="card-monograma" src="assets/monograma.png" alt="" width="20" height="16">' + esc(rotuloData(p.data)) + "</p>" +
      '<p class="card-origem">' + esc(p.loja) + " • " + esc(p.categoria) + "</p>" +
      '<h3 class="card-nome"><a class="card-link" href="' + esc(p.link || "#") + '" target="_blank" rel="sponsored noopener">' + esc(p.nome) +
      '<span class="sr-only">, na ' + esc(p.loja) + " (abre em nova aba)</span></a></h3>" +
      preco +
      "</div></article></li>"
    );
  }

  function renderChips() {
    var contagem = {};
    todos.forEach(function (p) { contagem[p.categoria] = (contagem[p.categoria] || 0) + 1; });
    var cats = Object.keys(contagem).sort(function (a, b) { return contagem[b] - contagem[a] || a.localeCompare(b, "pt-BR"); });
    var html = '<li><button class="chip" type="button" data-cat="Todas" aria-pressed="true">Mais recentes</button></li>';
    cats.forEach(function (c) {
      html += '<li><button class="chip" type="button" data-cat="' + esc(c) + '" aria-pressed="false">' + esc(c) +
        '<span class="chip-total" aria-hidden="true">' + contagem[c] + "</span></button></li>";
    });
    el.chips.innerHTML = html;
  }

  function marcarChips() {
    Array.prototype.forEach.call(el.chips.querySelectorAll(".chip"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === estado.categoria));
    });
  }

  function render() {
    var lista = filtrados();
    var parte = lista.slice(0, estado.visiveis);
    el.cards.innerHTML = parte.map(cardHTML).join("");
    el.vazio.hidden = lista.length > 0;
    el.maisWrap.hidden = lista.length <= estado.visiveis;

    var filtrando = estado.termo || estado.categoria !== "Todas";
    el.resultado.hidden = !filtrando || lista.length === 0;
    if (filtrando) {
      var partes = [];
      if (estado.termo) partes.push("“" + estado.termo + "”");
      if (estado.categoria !== "Todas") partes.push(estado.categoria);
      el.resultado.textContent = lista.length + (lista.length === 1 ? " indicação" : " indicações") + " em " + partes.join(" · ");
    }
    marcarChips();
  }

  function resetarPagina() { estado.visiveis = cfg.porPagina || 12; }

  el.chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    estado.categoria = b.getAttribute("data-cat");
    resetarPagina();
    render();
  });

  el.form.addEventListener("submit", function (e) {
    e.preventDefault();
    estado.termo = el.busca.value.trim();
    resetarPagina();
    render();
    document.getElementById("feed").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  el.busca.addEventListener("input", function () {
    estado.termo = el.busca.value.trim();
    resetarPagina();
    render();
  });

  el.mais.addEventListener("click", function () {
    estado.visiveis += cfg.porPagina || 12;
    render();
  });

  el.limpar.addEventListener("click", function () {
    estado.termo = ""; estado.categoria = "Todas"; el.busca.value = "";
    resetarPagina();
    render();
  });

  // Links de contato
  ["link-whatsapp", "rodape-whatsapp"].forEach(function (id) {
    var a = document.getElementById(id); if (a && cfg.whatsapp) a.href = cfg.whatsapp;
  });
  var ig = document.getElementById("rodape-instagram"); if (ig && cfg.instagram) ig.href = cfg.instagram;

  el.total.textContent = todos.length;
  document.getElementById("ano").textContent = new Date().getFullYear();
  renderChips();
  render();
})();
