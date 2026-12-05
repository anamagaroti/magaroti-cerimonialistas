(function () {
  "use strict";
  var config = window.MAGAROTI_CONFIG || { whatsapp: "", mensagens: {} };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Aberto direto do computador (file://): pastas não carregam o index sozinhas */
  if (location.protocol === "file:") {
    $$("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (!/^(https?:|mailto:|tel:|#)/.test(h)) a.setAttribute("href", h.replace(/\/(#|$)/, "/index.html$1"));
    });
  }

  /* Menu mobile */
  var botao = $(".menu-btn"), menu = $("#menu");
  function fecharMenu() {
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
  }
  if (botao && menu) {
    botao.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", String(aberto));
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) fecharMenu(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("aberto")) { fecharMenu(); botao.focus(); }
    });
  }

  /* Botões de WhatsApp */
  var numero = 17996700461;
  var aviso = $(".aviso"), temporizador;
  $$("[data-whatsapp]").forEach(function (a) {
    var msg = config.mensagens[a.dataset.whatsapp] || config.mensagens.geral || "";
    if (numero) {
      a.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(msg);
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        aviso.textContent = "O contato por WhatsApp ainda não foi configurado.";
        aviso.classList.add("visivel");
        clearTimeout(temporizador);
        temporizador = setTimeout(function () { aviso.classList.remove("visivel"); }, 4000);
      });
    }
  });

  /* Carrosséis: rolagem nativa (toque) + setas + indicador. Sem avanço automático. */
  $$("[data-carrossel]").forEach(function (c) {
    var trilho = $(".trilho", c), itens = $$(".trilho > *", c);
    var ant = $("[data-ant]", c), prox = $("[data-prox]", c), status = $(".posicao", c);
    function passo() { return itens.length > 1 ? itens[1].offsetLeft - itens[0].offsetLeft : trilho.clientWidth; }
    function atualizar() {
      var max = trilho.scrollWidth - trilho.clientWidth;
      var i = Math.round(trilho.scrollLeft / passo());
      var visiveis = Math.max(1, Math.round(trilho.clientWidth / passo()));
      var ultimo = Math.min(itens.length, i + visiveis);
      ant.disabled = trilho.scrollLeft <= 2;
      prox.disabled = trilho.scrollLeft >= max - 2;
      status.textContent = (visiveis > 1 ? (i + 1) + "–" + ultimo : (i + 1)) + " de " + itens.length;
    }
    function mover(d) { trilho.scrollBy({ left: d * passo(), behavior: reduzido ? "auto" : "smooth" }); }
    ant.addEventListener("click", function () { mover(-1); });
    prox.addEventListener("click", function () { mover(1); });
    trilho.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); mover(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); mover(1); }
    });
    trilho.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    atualizar();
  });

  /* Abas dos exemplos de páginas de serviço */
  $$("[data-abas]").forEach(function (grupo) {
    var abas = $$("[role=tab]", grupo);
    function ativar(aba) {
      abas.forEach(function (a) {
        var sel = a === aba;
        a.setAttribute("aria-selected", String(sel));
        a.tabIndex = sel ? 0 : -1;
        document.getElementById(a.getAttribute("aria-controls")).hidden = !sel;
      });
    }
    abas.forEach(function (a, i) {
      a.addEventListener("click", function () { ativar(a); });
      a.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var n = abas[(i + d + abas.length) % abas.length];
        ativar(n); n.focus();
      });
    });
    ativar(abas[0]);
  });

  /* Demonstração do formulário: apenas monta a mensagem na tela. Nada é enviado. */
  var form = $("#form-demo");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var data = d.get("data") ? d.get("data").split("-").reverse().join("/") : "";
      var linhas = ["Olá! Gostaria de solicitar um orçamento."];
      [["Nome", d.get("nome")], ["Tipo de evento", d.get("tipo")], ["Data prevista", data],
       ["Convidados (estimativa)", d.get("convidados")], ["Serviço desejado", d.get("servico")],
       ["Mensagem", d.get("mensagem")]].forEach(function (p) {
        if (p[1]) linhas.push(p[0] + ": " + p[1]);
      });
      var saida = $("#previa");
      $("p", saida).textContent = linhas.join("\n");
      saida.hidden = false;
      saida.scrollIntoView({ block: "nearest", behavior: reduzido ? "auto" : "smooth" });
    });
  }

  /* Imagem que não carregar vira um bloco neutro, sem ícone quebrado */
  $$("img").forEach(function (img) {
    function falhou() { img.classList.add("falhou"); }
    if (img.complete && !img.naturalWidth && img.loading !== "lazy") falhou();
    img.addEventListener("error", falhou);
  });

  /* Surgimento suave das seções */
  if (!reduzido && "IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    $$(".surgir").forEach(function (el) { el.classList.add("preparado"); obs.observe(el); });
  }
})();
