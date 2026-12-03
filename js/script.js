/* =====================================================
   Primeiro Passo - script principal
   Carregado em todas as páginas.
   ===================================================== */


/* ========== BUSCA DO CABEÇALHO ==========
   O campo de busca começa escondido (CSS: display none).
   Ao clicar na lupa, adicionamos a classe "busca-aberta"
   na div .acoes, e o CSS mostra o campo.
   ======================================== */

const botaoLupa = document.querySelector(".btn-lupa");
const acoes = document.querySelector(".acoes");
const campoBusca = document.querySelector(".barra-busca");

// Só roda se a página tiver a lupa (as páginas logadas não têm)
if (botaoLupa && acoes && campoBusca) {

    botaoLupa.addEventListener("click", function () {
        // toggle: adiciona a classe se não tiver, remove se tiver
        acoes.classList.toggle("busca-aberta");

        // se abriu, já coloca o cursor dentro do campo
        if (acoes.classList.contains("busca-aberta")) {
            campoBusca.focus();
        }
    });

    // Fecha a busca com a tecla Esc
    campoBusca.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            acoes.classList.remove("busca-aberta");
            botaoLupa.focus();
        }
    });

    // Fecha a busca ao clicar em qualquer lugar fora dela
    document.addEventListener("click", function (evento) {
        // contains() responde se o clique foi dentro da área de ações
        if (!acoes.contains(evento.target)) {
            acoes.classList.remove("busca-aberta");
        }
    });
}


/* ========== BOTÃO VOLTAR AO TOPO ==========
   1. O botão começa escondido (CSS).
   2. A cada rolagem, olhamos onde está a seção Destaques.
      Se o topo dela já chegou na metade da tela, mostramos o botão.
   3. Ao clicar, a página rola suavemente até o topo.
   ========================================== */

const botaoTopo = document.querySelector(".btn-topo");
const secaoDestaques = document.querySelector(".destaques");

// Só roda se a página tiver o botão e a seção (hoje: só a home)
if (botaoTopo && secaoDestaques) {

    function atualizarBotaoTopo() {
        // getBoundingClientRect().top = distância do topo da seção
        // até o topo da TELA (fica negativo quando já passou)
        const topoDaSecao = secaoDestaques.getBoundingClientRect().top;
        const metadeDaTela = window.innerHeight / 2;

        if (topoDaSecao <= metadeDaTela) {
            botaoTopo.classList.add("visivel");
        } else {
            botaoTopo.classList.remove("visivel");
        }
    }

    // roda sempre que a página rolar...
    window.addEventListener("scroll", atualizarBotaoTopo);
    // ...e uma vez ao carregar (caso a página abra já rolada)
    atualizarBotaoTopo();

    botaoTopo.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
