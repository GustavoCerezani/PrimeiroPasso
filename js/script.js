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
        // Se a busca já está aberta e tem texto, a lupa funciona como "buscar"
        const buscaAberta = acoes.classList.contains("busca-aberta");
        if (buscaAberta && campoBusca.value.trim() !== "") {
            irParaLogin();
            return;
        }

        // toggle: adiciona a classe se não tiver, remove se tiver
        acoes.classList.toggle("busca-aberta");

        // se abriu, já coloca o cursor dentro do campo
        if (acoes.classList.contains("busca-aberta")) {
            campoBusca.focus();
        }
    });

    // Endereço do login: reaproveita o link "Entrar" do próprio cabeçalho,
    // assim o caminho fica certo em qualquer página (index ou pages/)
    const botaoEntrar = document.querySelector(".btn-entrar");

    function irParaLogin() {
        if (botaoEntrar) {
            window.location.href = botaoEntrar.href;
        }
    }

    // Esc fecha a busca; Enter "busca" (por enquanto, leva para o login)
    campoBusca.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            acoes.classList.remove("busca-aberta");
            botaoLupa.focus();
        }

        if (evento.key === "Enter" && campoBusca.value.trim() !== "") {
            irParaLogin();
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


/* ========== ESCALA PARA NOTEBOOK E TABLET ==========
   Entre 768px e 1279px a página é reduzida proporcionalmente
   (o CSS usa a variável --escala no zoom do body).
   Ex.: tela de 1024px -> escala 1024 / 1280 = 0.8
   ==================================================== */

function atualizarEscala() {
    // clientWidth = largura útil da tela, sem a barra de rolagem
    const largura = document.documentElement.clientWidth;
    let escala = 1;

    if (largura >= 768 && largura < 1280) {
        escala = largura / 1280;
    }

    document.documentElement.style.setProperty("--escala", escala);
}

atualizarEscala();
window.addEventListener("resize", atualizarEscala);


/* ========== MENU DO CELULAR (hambúrguer) ==========
   Mesma ideia da busca: o JS só coloca/tira a classe
   "menu-aberto" no header, e o CSS mostra ou esconde o menu.
   ================================================== */

const botaoMenu = document.querySelector(".btn-menu");
const cabecalho = document.querySelector("header");

if (botaoMenu && cabecalho) {

    botaoMenu.addEventListener("click", function () {
        const aberto = cabecalho.classList.toggle("menu-aberto");

        // avisa leitores de tela se o menu está aberto ou fechado
        botaoMenu.setAttribute("aria-expanded", aberto);
        botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
}


/* ========== FILTRO DE CURSOS ==========
   Cada botão tem data-filtro="tecnologia" (por exemplo)
   e cada card tem data-categoria="tecnologia".
   Ao clicar num botão:
   1. ele vira o botão ativo (amarelo);
   2. os cards de outra categoria são escondidos;
   3. se nenhum card sobrar, aparece uma mensagem.
   ====================================== */

const botoesFiltro = document.querySelectorAll(".btn-filtro");
const cardsCursos = document.querySelectorAll(".card-curso");
const avisoSemCursos = document.querySelector(".sem-cursos");

// Só roda na página de cursos
if (botoesFiltro.length > 0 && cardsCursos.length > 0) {

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {
            // dataset.filtro lê o atributo data-filtro do botão
            const filtro = botao.dataset.filtro;

            // 1. troca o botão ativo
            botoesFiltro.forEach(function (outroBotao) {
                outroBotao.classList.remove("ativo");
                outroBotao.setAttribute("aria-pressed", "false");
            });
            botao.classList.add("ativo");
            botao.setAttribute("aria-pressed", "true");

            // 2. mostra só os cards da categoria escolhida
            let quantidadeVisivel = 0;

            cardsCursos.forEach(function (card) {
                const mostrar = filtro === "todos" || card.dataset.categoria === filtro;

                card.hidden = !mostrar;
                card.classList.remove("aparecendo");

                if (mostrar) {
                    quantidadeVisivel++;
                    // void card.offsetWidth "reinicia" a animação do CSS
                    void card.offsetWidth;
                    card.classList.add("aparecendo");
                }
            });

            // 3. mensagem quando não há cursos na área
            if (avisoSemCursos) {
                avisoSemCursos.hidden = quantidadeVisivel > 0;
            }
        });
    });
}

/* ========== ATALHO PARA A PESQUISA DE VAGAS ==========
   Os botões "Buscar Vagas" (topo) e "Buscar vagas" (banner)
   rolam até o formulário. Aqui só colocamos o cursor no
   campo "cargo", para a pessoa já sair digitando.
   preventScroll: true = o foco não dá um pulo seco,
   deixa a rolagem suave trabalhar.
   ===================================================== */

const campoCargo = document.getElementById("cargo");
const atalhosPesquisa = document.querySelectorAll('a[href="#pesquisar-vagas"]');

if (campoCargo) {
    atalhosPesquisa.forEach(function (atalho) {
        atalho.addEventListener("click", function (evento) {
            // Cancelamos o pulo padrão do link (ele tiraria o foco do campo)
            // e fazemos a rolagem nós mesmos. Sem "behavior", o navegador
            // segue o CSS: suave, ou instantâneo para quem reduz animações.
            evento.preventDefault();
            campoCargo.form.scrollIntoView();
            campoCargo.focus({ preventScroll: true });
        });
    });
}

/* ========== FORMULÁRIO DO FALE CONOSCO (EmailJS) ==========
   Fluxo ao clicar em "Enviar mensagem":
   1. O navegador valida os campos (required, type="email").
      O evento "submit" só acontece se tudo estiver válido.
   2. preventDefault() impede o recarregamento da página.
   3. Sem EmailJS configurado (config-email.js vazio):
      mostra o pop-up de demonstração do protótipo.
   4. Configurado: envia pelo EmailJS. O EmailJS manda o
      chamado para a equipe e, pelo modelo ligado a ele,
      o e-mail de confirmação para quem escreveu.
   5. Mostra o pop-up de sucesso ou de erro.
   ========================================================= */

const formContato = document.querySelector(".formulario-contato form");
const modalContato = document.querySelector(".modal-contato");

if (formContato && modalContato) {

    const botaoEnviar = formContato.querySelector(".btn-enviar-mensagem");
    const botaoFecharModal = modalContato.querySelector(".btn-fechar-modal");
    const etiquetaModal = modalContato.querySelector(".modal-contato-etiqueta");
    const tituloModal = modalContato.querySelector("h2");
    const textoModal = modalContato.querySelector(".modal-contato-texto");

    // Intervalo mínimo entre dois envios (evita cliques repetidos e abuso)
    const INTERVALO_MINIMO_MS = 60 * 1000;
    let ultimoEnvio = 0;

    // Só tenta enviar se as 3 chaves estiverem preenchidas
    // e a biblioteca do EmailJS tiver carregado
    function emailConfigurado() {
        return typeof CONFIG_EMAIL !== "undefined"
            && CONFIG_EMAIL.publicKey !== ""
            && CONFIG_EMAIL.serviceId !== ""
            && CONFIG_EMAIL.templateId !== "";
    }

    function abrirModal(etiqueta, titulo, texto) {
        etiquetaModal.textContent = etiqueta;
        tituloModal.textContent = titulo;
        textoModal.textContent = texto;   // textContent: nunca interpreta HTML digitado

        modalContato.hidden = false;
        botaoFecharModal.focus();
    }

    function fecharModal() {
        modalContato.hidden = true;
        botaoEnviar.focus();              // devolve o foco para quem abriu
    }

    // Protocolo no formato PP-AAAAMMDD-XXXX (ex.: PP-20261203-K7Q2)
    // XXXX: 4 caracteres aleatórios, sem letras que confundem (O/0, I/1)
    function gerarProtocolo() {
        const agora = new Date();
        const data = agora.getFullYear()
            + String(agora.getMonth() + 1).padStart(2, "0")
            + String(agora.getDate()).padStart(2, "0");

        const caracteres = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let codigo = "";
        for (let i = 0; i < 4; i++) {
            codigo += caracteres[Math.floor(Math.random() * caracteres.length)];
        }

        return "PP-" + data + "-" + codigo;
    }

    function restaurarBotao() {
        botaoEnviar.disabled = false;
        botaoEnviar.textContent = "Enviar mensagem";
    }

    formContato.addEventListener("submit", function (evento) {
        evento.preventDefault();

        // Modo demonstração: igual ao protótipo do Figma
        if (!emailConfigurado()) {
            abrirModal(
                "Demonstração do protótipo",
                "Botão de envio acionado",
                "No site, este botão enviará sua mensagem para a equipe. Aqui você está navegando por uma demonstração: nenhuma mensagem foi enviada."
            );
            return;
        }

        const agora = Date.now();
        if (agora - ultimoEnvio < INTERVALO_MINIMO_MS) {
            abrirModal(
                "Aguarde um pouco",
                "Mensagem já enviada",
                "Você acabou de enviar uma mensagem. Espere um minuto antes de enviar outra."
            );
            return;
        }

        if (typeof emailjs === "undefined") {
            abrirModal(
                "Algo deu errado",
                "Não conseguimos enviar",
                "O serviço de envio não carregou. Verifique sua conexão com a internet e tente novamente."
            );
            return;
        }

        const emailDigitado = formContato.email.value.trim();

        // Campos escondidos que o EmailJS lê junto com o formulário
        const protocolo = gerarProtocolo();
        formContato.protocolo.value = protocolo;
        formContato.data_envio.value = new Date().toLocaleString("pt-BR", {
            dateStyle: "short",
            timeStyle: "short"
        });

        // Estado "enviando": evita clicar duas vezes
        botaoEnviar.disabled = true;
        botaoEnviar.textContent = "Enviando...";

        // sendForm usa o "name" de cada campo como variável do modelo:
        // {{nome}}, {{email}}, {{assunto}}, {{mensagem}}, {{protocolo}}, {{data_envio}}
        emailjs.sendForm(
            CONFIG_EMAIL.serviceId,
            CONFIG_EMAIL.templateId,
            formContato,
            { publicKey: CONFIG_EMAIL.publicKey }
        )
            .then(function () {
                ultimoEnvio = Date.now();
                formContato.reset();
                abrirModal(
                    "Mensagem enviada",
                    "Recebemos sua mensagem!",
                    "Protocolo " + protocolo + ". Enviamos uma confirmação para " + emailDigitado + ". Nossa equipe retornará em breve."
                );
            })
            .catch(function (erro) {
                // Mostra o detalhe no console (F12) para investigar
                console.error("Erro no EmailJS:", erro);
                abrirModal(
                    "Algo deu errado",
                    "Não conseguimos enviar",
                    "Sua mensagem não foi enviada. Seus dados continuam no formulário: tente novamente em instantes."
                );
            })
            .finally(restaurarBotao);
    });

    // Fechar: botão, tecla Esc ou clique no fundo escuro
    botaoFecharModal.addEventListener("click", fecharModal);

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && !modalContato.hidden) {
            fecharModal();
        }
    });

    modalContato.addEventListener("click", function (evento) {
        // só fecha se o clique foi no fundo, não dentro da caixa
        if (evento.target === modalContato) {
            fecharModal();
        }
    });
}
