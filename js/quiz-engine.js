(function () {
  function normalizar(texto) {
    return String(texto || "")
      .normalize("NFC")
      .trim()
      .toLowerCase();
  }

  function respondeuCerto(respostaUsuario, valorEsperado) {
    const opcoes = Array.isArray(valorEsperado)
      ? valorEsperado
      : String(valorEsperado).split(",");

    const opcoesNormalizadas = opcoes.map(normalizar);
    return opcoesNormalizadas.includes(normalizar(respostaUsuario));
  }

  function iniciarQuiz(cfg) {
    let atual = null;

    function sortear() {
      const indice = Math.floor(Math.random() * cfg.dados.length);
      atual = cfg.dados[indice];

      cfg.elExibicao.textContent = atual[cfg.campoExibido];

      cfg.campos.forEach((c) => {
        c.el.value = "";
      });

      cfg.elResultado.style.display = "none";
      cfg.elResultado.innerHTML = "";
      cfg.elResultado.className = "text-center mt-5";

      if (cfg.campos[0]) {
        cfg.campos[0].el.focus();
      }
    }

    function conferir() {
      if (!atual) {
        sortear();
        return;
      }

      let acertouTudo = true;
      cfg.campos.forEach((c) => {
        const ok = respondeuCerto(c.el.value, atual[c.campo]);
        if (!ok) acertouTudo = false;
      });

      cfg.elResultado.style.display = "block";
      const info = cfg.montarInfo(atual);

      if (acertouTudo) {
        cfg.elResultado.innerHTML =
          '<div class="resultado-caixa"><div class="hanko hanko-ok">合格</div>' + 
          '<div class="fw-bold fs-3">Correto!</div>' +
          '<p class="quiz-info">' + info + "</p></div>";
        cfg.elResultado.className = "text-center mt-5 alert alert-success";
      } else {
        cfg.elResultado.innerHTML =
          '<div class="resultado-caixa"><div class="hanko hanko-erro">✕</div>' +
          '<p class="quiz-info">' + info + "</p></div>";
        cfg.elResultado.className = "text-center mt-5 alert alert-danger";
      }
    }

    cfg.elGerar.addEventListener("click", sortear);
    cfg.elConferir.addEventListener("click", conferir);

    
    cfg.campos.forEach((c) => {
      c.el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          conferir();
        }
      });
    });

    sortear();
    return { sortear, conferir };
  }

  window.QuizEngine = { iniciarQuiz, respondeuCerto, normalizar };
})();
