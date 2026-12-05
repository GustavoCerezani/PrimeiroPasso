/* =====================================================
   LIBRAS (VLibras, do governo federal)
   O ícone azul de Libras (#acessibilidade) abre o tradutor
   VLibras. O script do governo é pesado (avatar 3D), então
   ele só é baixado no primeiro clique.
   Documentação: https://vlibras.gov.br
   ===================================================== */

(function () {
    const ENDERECO_VLIBRAS = "https://vlibras.gov.br/app";
    const CHAVE_ESTADO_VLIBRAS = "@vlibras-widget";   // o próprio VLibras grava isso no localStorage

    const botaoLibras = document.getElementById("acessibilidade");
    if (!botaoLibras) {
        return;
    }

    let carregando = false;
    let esperandoAbrir = [];   // cliques feitos enquanto o script ainda baixa

    // Baixa o script do governo uma única vez e avisa quem estava esperando
    function carregarVLibras(depoisDeCarregar) {
        if (window.VLibrasWidget && typeof window.VLibrasWidget.open === "function") {
            depoisDeCarregar();
            return;
        }

        esperandoAbrir.push(depoisDeCarregar);
        if (carregando) {
            return;
        }
        carregando = true;
        botaoLibras.setAttribute("aria-busy", "true");

        const script = document.createElement("script");
        script.src = ENDERECO_VLIBRAS + "/vlibras-plugin.js";
        script.async = true;

        script.onload = function () {
            // O construtor monta o widget (ele usa o próprio botão, que escondemos no CSS)
            new window.VLibras.Widget(ENDERECO_VLIBRAS);
            esperarWidgetPronto(0);
        };

        script.onerror = function () {
            falhou();
        };

        document.body.appendChild(script);
    }

    // O VLibras termina de montar alguns milissegundos depois do onload
    function esperarWidgetPronto(tentativas) {
        if (window.VLibrasWidget && typeof window.VLibrasWidget.open === "function") {
            carregando = false;
            botaoLibras.removeAttribute("aria-busy");
            const fila = esperandoAbrir;
            esperandoAbrir = [];
            fila.forEach(function (acao) {
                acao();
            });
            return;
        }

        if (tentativas > 50) {   // ~5 segundos
            falhou();
            return;
        }

        setTimeout(function () {
            esperarWidgetPronto(tentativas + 1);
        }, 100);
    }

    // Sem internet ou com o serviço do governo fora do ar
    function falhou() {
        carregando = false;
        esperandoAbrir = [];
        botaoLibras.removeAttribute("aria-busy");

        const mensagem = "Não foi possível abrir o tradutor de Libras agora. "
            + "O serviço VLibras, do governo federal, pode estar fora do ar. Tente novamente em instantes.";

        // A janela de aviso do site só existe em algumas páginas
        if (typeof abrirModalAviso === "function" && document.querySelector(".modal-aviso")) {
            abrirModalAviso({
                etiqueta: "ACESSIBILIDADE",
                titulo: "VLibras indisponível",
                texto: mensagem,
                textoBotao: "Entendi"
            });
        } else {
            alert(mensagem);
        }
    }

    function abrirVLibras() {
        carregarVLibras(function () {
            window.VLibrasWidget.open();
        });
    }

    botaoLibras.addEventListener("click", abrirVLibras);

    // Se a pessoa deixou o VLibras aberto na página anterior, ele já volta aberto
    try {
        const estado = localStorage.getItem(CHAVE_ESTADO_VLIBRAS);
        if (estado && estado.includes('"isOpen":true')) {
            carregarVLibras(function () {});
        }
    } catch (erro) {
        // localStorage bloqueado: só não reabre sozinho
    }
})();
