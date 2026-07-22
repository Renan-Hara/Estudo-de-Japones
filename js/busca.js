/* =========================================================
   Busca funcional da navbar.
   Antes o botão de lupa não fazia nada — agora leva o
   usuário até a trilha correspondente ao termo digitado.
   ========================================================= */
(function () {
  const paginas = [
    { termos: ["kanji", "kanji n5"], url: "index.html" },
    { termos: ["verbo", "verbos"], url: "verbos.html" },
    { termos: ["cumprimento", "cumprimentos", "saudacao", "saudacoes"], url: "cumprimentos.html" },
    { termos: ["numero", "numeros"], url: "numeros.html" },
    { termos: ["modo", "modos", "pedido", "pedidos"], url: "modos.html" },
    { termos: ["particula", "particulas"], url: "particulas.html" },
    { termos: ["trilha", "inicio", "home"], url: "trilha.html" },
  ];

  function semAcento(texto) {
    return texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function buscar(termo) {
    const alvo = semAcento(termo);
    if (!alvo) return;

    const encontrada = paginas.find((p) =>
      p.termos.some((t) => semAcento(t).includes(alvo) || alvo.includes(semAcento(t)))
    );

    if (encontrada) {
      window.location.href = encontrada.url;
    } else {
      alert(
        'Não encontrei nada para "' + termo + '". Tente: kanji, verbos, cumprimentos, números, modos ou partículas.'
      );
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const forms = document.querySelectorAll(".form-busca");
    forms.forEach((form) => {
      form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const campo = form.querySelector("input[type='text']");
        buscar(campo.value);
      });
    });
  });
})();
