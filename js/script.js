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

/* ========== POP-UP DE AVISO (reutilizável) ==========
   Um único pop-up (.modal-aviso) por página, usado pelo
   Fale conosco, Cadastro e Login. Cada página só chama:

     abrirModalAviso({
         etiqueta: "...", titulo: "...", texto: "...",
         textoBotao: "...",         // opcional
         aoFechar: function () {},   // opcional: o que fazer depois
         linkSecundario: { texto: "...", href: "..." },  // opcional: 2º botão ao lado
         itens: [{ texto: "...", ok: true }],            // opcional: lista abaixo do texto
         detalhe: "...", nota: "..."                     // opcional: linha em negrito e observação pequena
     });                                                 // (ok: true = ✓, false = ✗, ausente = ponto)

   Fecha pelo botão, pela tecla Esc ou clicando no fundo.
   ===================================================== */

const modalAviso = document.querySelector(".modal-aviso");
let elementoQueAbriuModal = null;
let acaoAoFecharModal = null;

function abrirModalAviso(opcoes) {
    if (!modalAviso) {
        return;
    }

    modalAviso.querySelector(".modal-aviso-etiqueta").textContent = opcoes.etiqueta;
    modalAviso.querySelector("h2").textContent = opcoes.titulo;
    // textContent: o texto nunca é interpretado como HTML (seguro com dados digitados)
    modalAviso.querySelector(".modal-aviso-texto").textContent = opcoes.texto;

    const botao = modalAviso.querySelector(".btn-fechar-modal");
    botao.textContent = opcoes.textoBotao || "Voltar ao formulário";

    // Linhas opcionais (ex.: "Duração: 40h • Iniciante" e a observação da prévia do curso)
    [["detalhe", "modal-aviso-detalhe"], ["nota", "modal-aviso-nota"]].forEach(function (par) {
        let linha = modalAviso.querySelector("." + par[1]);
        if (opcoes[par[0]] && !linha) {
            linha = document.createElement("p");
            linha.className = par[1];
            modalAviso.querySelector(".btn-fechar-modal, .modal-aviso-acoes").before(linha);
        }
        if (linha) {
            linha.hidden = !opcoes[par[0]];
            linha.textContent = opcoes[par[0]] || "";
        }
    });

    // Lista opcional (ex.: requisitos da vaga). Criada uma vez, reaproveitada depois.
    let lista = modalAviso.querySelector(".modal-aviso-lista");
    if (opcoes.itens && !lista) {
        lista = document.createElement("ul");
        lista.className = "modal-aviso-lista";
        modalAviso.querySelector(".modal-aviso-texto").after(lista);
    }
    if (lista) {
        lista.replaceChildren();
        lista.hidden = !opcoes.itens;
        (opcoes.itens || []).forEach(function (item) {
            const li = document.createElement("li");
            li.textContent = item.texto;
            if (item.ok === true || item.ok === false) {
                li.className = item.ok ? "item-ok" : "item-falta";
                const marca = document.createElement("span");
                marca.className = "somente-leitor";
                marca.textContent = item.ok ? " (você tem)" : " (ainda não tem)";
                li.appendChild(marca);
            }
            lista.appendChild(li);
        });
    }

    // 2º botão (link): criado só na primeira vez que alguma página pedir
    let secundario = modalAviso.querySelector(".btn-secundario-modal");
    if (opcoes.linkSecundario && !secundario) {
        const linha = document.createElement("div");
        linha.className = "modal-aviso-acoes";
        botao.before(linha);
        linha.appendChild(botao);

        secundario = document.createElement("a");
        secundario.className = "btn-secundario-modal";
        linha.appendChild(secundario);
    }
    if (secundario) {
        secundario.hidden = !opcoes.linkSecundario;
        if (opcoes.linkSecundario) {
            secundario.textContent = opcoes.linkSecundario.texto;
            secundario.href = opcoes.linkSecundario.href;
        }
    }

    acaoAoFecharModal = opcoes.aoFechar || null;
    elementoQueAbriuModal = document.activeElement;

    modalAviso.hidden = false;
    botao.focus();
}

function fecharModalAviso() {
    modalAviso.hidden = true;

    // devolve o foco para quem abriu (acessibilidade de teclado)
    if (elementoQueAbriuModal) {
        elementoQueAbriuModal.focus();
    }

    if (acaoAoFecharModal) {
        const acao = acaoAoFecharModal;
        acaoAoFecharModal = null;
        acao();
    }
}

if (modalAviso) {
    modalAviso.querySelector(".btn-fechar-modal").addEventListener("click", fecharModalAviso);

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && !modalAviso.hidden) {
            fecharModalAviso();
        }
    });

    modalAviso.addEventListener("click", function (evento) {
        // só fecha se o clique foi no fundo escuro, não dentro da caixa
        if (evento.target === modalAviso) {
            fecharModalAviso();
        }
    });
}


/* ========== LISTAS DE SELEÇÃO PERSONALIZADAS ==========
   A lista nativa do <select> é desenhada pelo navegador/sistema:
   ela pode abrir para cima e não aceita estilo. Aqui cada <select>
   ganha um botão + uma lista (role="listbox") que sempre abrem
   para baixo, com o visual do site.

   O <select> original continua na página (escondido): é ele que o
   formulário envia, valida (required) e salva. O componente só
   espelha o valor dele.

   Teclado: ↓ ↑ Home End para andar, Enter/Espaço para escolher,
   Esc para fechar, letras para pular ("I" vai para "Inglês").
   ====================================================== */

let contadorListas = 0;

function melhorarSelect(select) {
    if (select.dataset.personalizado === "sim") {
        return;
    }
    select.dataset.personalizado = "sim";
    contadorListas++;

    // reaproveita o invólucro quando o select veio de um grupo clonado
    let caixa = select.parentElement;
    if (!caixa.classList.contains("lista-personalizada")) {
        caixa = document.createElement("div");
        caixa.className = "lista-personalizada";
        select.before(caixa);
        caixa.appendChild(select);
    }
    caixa.querySelectorAll(".lp-botao, .lp-opcoes").forEach(function (velho) {
        velho.remove();
    });

    const base = select.id || "lista-" + contadorListas;
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "lp-botao";
    botao.id = base + "-botao";
    botao.setAttribute("role", "combobox");
    botao.setAttribute("aria-haspopup", "listbox");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", base + "-opcoes");

    const lista = document.createElement("ul");
    lista.className = "lp-opcoes";
    lista.id = base + "-opcoes";
    lista.setAttribute("role", "listbox");
    lista.hidden = true;

    // nome acessível: o <label> do select + o valor escolhido
    const rotulo = select.id ? document.querySelector('label[for="' + select.id + '"]') : null;
    if (rotulo) {
        rotulo.id = rotulo.id || base + "-rotulo";
        botao.setAttribute("aria-labelledby", rotulo.id + " " + botao.id);
        lista.setAttribute("aria-labelledby", rotulo.id);
        rotulo.addEventListener("click", function (evento) {
            evento.preventDefault();       // o clique no texto vai para o botão, não para o select escondido
            botao.focus();
        });
    }

    select.tabIndex = -1;                  // Tab passa pelo botão, não pelo select escondido
    select.setAttribute("aria-hidden", "true");
    caixa.appendChild(botao);
    caixa.appendChild(lista);

    let ativa = -1;                         // opção realçada (teclado/mouse)

    function opcoes() {
        return Array.from(lista.children);
    }

    function montarOpcoes() {
        lista.replaceChildren();
        Array.from(select.options).forEach(function (opcao, indice) {
            const item = document.createElement("li");
            item.className = "lp-opcao";
            item.id = base + "-opcao-" + indice;
            item.setAttribute("role", "option");
            item.textContent = opcao.textContent;
            item.dataset.indice = indice;
            lista.appendChild(item);
        });
    }

    function atualizarBotao() {
        const escolhida = select.options[select.selectedIndex];
        botao.textContent = escolhida ? escolhida.textContent : "";
        botao.classList.toggle("vazio", !select.value);
        botao.disabled = select.disabled;
        opcoes().forEach(function (item, indice) {
            item.setAttribute("aria-selected", indice === select.selectedIndex ? "true" : "false");
        });
    }

    function realcar(indice) {
        const itens = opcoes();
        if (!itens.length) {
            return;
        }
        ativa = Math.max(0, Math.min(indice, itens.length - 1));
        itens.forEach(function (item, i) {
            item.classList.toggle("ativa", i === ativa);
        });
        botao.setAttribute("aria-activedescendant", itens[ativa].id);
        itens[ativa].scrollIntoView({ block: "nearest" });
    }

    function abrir() {
        if (botao.disabled) {
            return;
        }
        lista.hidden = false;
        botao.setAttribute("aria-expanded", "true");
        realcar(Math.max(select.selectedIndex, 0));
        // se a lista passar do fim da tela, rola a página só o necessário
        lista.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    function fechar() {
        lista.hidden = true;
        botao.setAttribute("aria-expanded", "false");
        botao.removeAttribute("aria-activedescendant");
    }

    function escolher(indice) {
        if (indice !== select.selectedIndex) {
            select.selectedIndex = indice;
            // avisa o resto do código (filtros, salvamento) como se fosse o select nativo
            select.dispatchEvent(new Event("input", { bubbles: true }));
            select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        atualizarBotao();
        fechar();
    }

    botao.addEventListener("click", function () {
        if (lista.hidden) {
            abrir();
        } else {
            fechar();
        }
    });

    botao.addEventListener("keydown", function (evento) {
        const aberta = !lista.hidden;
        const total = opcoes().length;

        switch (evento.key) {
            case "ArrowDown":
            case "ArrowUp":
                evento.preventDefault();
                if (!aberta) {
                    abrir();
                } else {
                    realcar(ativa + (evento.key === "ArrowDown" ? 1 : -1));
                }
                return;
            case "Home":
            case "End":
                if (aberta) {
                    evento.preventDefault();
                    realcar(evento.key === "Home" ? 0 : total - 1);
                }
                return;
            case "Enter":
            case " ":
                evento.preventDefault();
                if (aberta) {
                    escolher(ativa);
                } else {
                    abrir();
                }
                return;
            case "Escape":
                if (aberta) {
                    evento.preventDefault();
                    evento.stopPropagation();   // não fecha o pop-up onde a lista estiver
                    fechar();
                }
                return;
            case "Tab":
                fechar();
                return;
        }

        // letra: vai para a próxima opção que começa com ela
        if (evento.key.length === 1 && /\S/.test(evento.key)) {
            const letra = normalizarTexto(evento.key);
            const itens = opcoes();
            for (let passo = 1; passo <= total; passo++) {
                const i = (Math.max(ativa, select.selectedIndex) + passo) % total;
                if (normalizarTexto(itens[i].textContent).startsWith(letra)) {
                    if (aberta) {
                        realcar(i);
                    } else {
                        escolher(i);
                    }
                    break;
                }
            }
        }
    });

    // mousedown + preventDefault: o foco fica no botão enquanto escolhe
    lista.addEventListener("mousedown", function (evento) {
        evento.preventDefault();
    });

    lista.addEventListener("click", function (evento) {
        const item = evento.target.closest(".lp-opcao");
        if (item) {
            escolher(Number(item.dataset.indice));
        }
    });

    lista.addEventListener("mousemove", function (evento) {
        const item = evento.target.closest(".lp-opcao");
        if (item && Number(item.dataset.indice) !== ativa) {
            realcar(Number(item.dataset.indice));
        }
    });

    botao.addEventListener("blur", fechar);

    // o código da página mudou o select (ex.: restaurar dados, limpar busca)
    select.addEventListener("change", atualizarBotao);
    select.atualizarLista = atualizarBotao;
    if (select.form) {
        select.form.addEventListener("reset", function () {
            setTimeout(atualizarBotao);      // depois que o navegador limpar os campos
        });
    }

    // select desativado/ativado pelo JS (ex.: "Ainda não tenho experiência")
    new MutationObserver(atualizarBotao).observe(select, { attributes: true, attributeFilter: ["disabled"] });

    montarOpcoes();
    atualizarBotao();
}

// Atualiza o botão de todos os selects (depois de mudar .value pelo código)
function atualizarListasPersonalizadas(raiz) {
    (raiz || document).querySelectorAll("select").forEach(function (select) {
        if (select.atualizarLista) {
            select.atualizarLista();
        }
    });
}

document.querySelectorAll("select").forEach(melhorarSelect);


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

if (formContato && modalAviso) {

    const botaoEnviar = formContato.querySelector(".btn-enviar-mensagem");

    // Intervalo mínimo entre dois envios (evita cliques repetidos e abuso)
    const INTERVALO_MINIMO_MS = 60 * 1000;
    let ultimoEnvio = 0;

    // Só tenta enviar se as 3 chaves estiverem preenchidas
    function emailConfigurado() {
        return typeof CONFIG_EMAIL !== "undefined"
            && CONFIG_EMAIL.publicKey !== ""
            && CONFIG_EMAIL.serviceId !== ""
            && CONFIG_EMAIL.templateId !== "";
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
            abrirModalAviso({
                etiqueta: "Demonstração do protótipo",
                titulo: "Botão de envio acionado",
                texto: "No site, este botão enviará sua mensagem para a equipe. Aqui você está navegando por uma demonstração: nenhuma mensagem foi enviada."
            });
            return;
        }

        if (Date.now() - ultimoEnvio < INTERVALO_MINIMO_MS) {
            abrirModalAviso({
                etiqueta: "Aguarde um pouco",
                titulo: "Mensagem já enviada",
                texto: "Você acabou de enviar uma mensagem. Espere um minuto antes de enviar outra."
            });
            return;
        }

        if (typeof emailjs === "undefined") {
            abrirModalAviso({
                etiqueta: "Algo deu errado",
                titulo: "Não conseguimos enviar",
                texto: "O serviço de envio não carregou. Verifique sua conexão com a internet e tente novamente."
            });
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
                abrirModalAviso({
                    etiqueta: "Mensagem enviada",
                    titulo: "Recebemos sua mensagem!",
                    texto: "Protocolo " + protocolo + ". Enviamos uma confirmação para " + emailDigitado + ". Nossa equipe retornará em breve."
                });
            })
            .catch(function (erro) {
                // Mostra o detalhe no console (F12) para investigar
                console.error("Erro no EmailJS:", erro);
                abrirModalAviso({
                    etiqueta: "Algo deu errado",
                    titulo: "Não conseguimos enviar",
                    texto: "Sua mensagem não foi enviada. Seus dados continuam no formulário: tente novamente em instantes."
                });
            })
            .finally(restaurarBotao);
    });
}


/* ========== CONTAS (localStorage) ==========
   Projeto acadêmico sem servidor: as contas ficam salvas
   no próprio navegador (localStorage). Consequências:
   - a conta só existe neste navegador, neste computador;
   - limpar os dados do navegador apaga as contas.

   Duas listas separadas:
   - localStorage["pp_usuarios"]: jovens
   - localStorage["pp_empresas"]: empresas

   Segurança: a senha NUNCA é salva como foi digitada.
   Guardamos um "hash" (impressão digital da senha) feito
   com PBKDF2 + um "sal" aleatório por conta. No login,
   fazemos o hash da senha digitada e comparamos os hashes.
   ============================================ */

const CHAVE_USUARIOS = "pp_usuarios";
const CHAVE_EMPRESAS = "pp_empresas";
const CHAVE_SESSAO = "pp_sessao";
const CHAVE_EMAIL_LOGIN = "pp_email_login";     // preenche o login depois do cadastro

// chave = qual lista ler (CHAVE_USUARIOS ou CHAVE_EMPRESAS)
function lerContas(chave) {
    try {
        return JSON.parse(localStorage.getItem(chave)) || [];
    } catch (erro) {
        // dado corrompido ou localStorage bloqueado: começa do zero
        console.error("Não foi possível ler as contas:", erro);
        return [];
    }
}

function salvarContas(chave, contas) {
    localStorage.setItem(chave, JSON.stringify(contas));
}

function buscarContaPorEmail(chave, email) {
    return lerContas(chave).find(function (conta) {
        return conta.email === email;
    });
}

// Sessão: quem está logado (nunca guardamos a senha aqui)
function iniciarSessao(tipo, conta) {
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify({
        tipo: tipo,                         // "usuario" ou "empresa"
        nome: conta.nome,
        email: conta.email,
        entrouEm: new Date().toISOString()
    }));
}

// Bytes -> texto hexadecimal (ex.: [255, 1] -> "ff01")
function paraHex(bytes) {
    return Array.from(new Uint8Array(bytes))
        .map(function (byte) { return byte.toString(16).padStart(2, "0"); })
        .join("");
}

function gerarSal() {
    return paraHex(crypto.getRandomValues(new Uint8Array(16)));
}

// PBKDF2: repete o hash 100 mil vezes, o que torna lento
// tentar adivinhar senhas por força bruta
async function gerarHashSenha(senha, sal) {
    const codificador = new TextEncoder();

    const chave = await crypto.subtle.importKey(
        "raw", codificador.encode(senha), "PBKDF2", false, ["deriveBits"]
    );

    const bits = await crypto.subtle.deriveBits(
        { name: "PBKDF2", salt: codificador.encode(sal), iterations: 100000, hash: "SHA-256" },
        chave,
        256
    );

    return paraHex(bits);
}

// crypto.subtle só existe em "contexto seguro" (https, localhost, Live Server)
function criptografiaDisponivel() {
    return window.crypto && window.crypto.subtle;
}

function avisoSemCriptografia() {
    abrirModalAviso({
        etiqueta: "Algo deu errado",
        titulo: "Navegador sem suporte",
        texto: "Abra o site pelo Live Server (endereço começando com http://127.0.0.1) ou por https para criar a conta com segurança."
    });
}


/* ========== "REPITA SUA SENHA" (reutilizável) ==========
   setCustomValidity: se tiver texto, o navegador considera o
   campo inválido e BLOQUEIA o envio do formulário (igual ao
   "required"). Devolve a função de conferir, para ser chamada
   de novo depois de limpar o formulário.
   ====================================================== */

function ligarConfirmacaoSenha(campoSenha, campoConfirmar, mensagemErro) {

    function conferirSenhas() {
        const iguais = campoConfirmar.value === campoSenha.value;

        campoConfirmar.setCustomValidity(iguais ? "" : "As senhas não são iguais.");

        // só mostra o erro depois que a pessoa começou a repetir a senha
        const mostrarErro = campoConfirmar.value !== "" && !iguais;
        campoConfirmar.classList.toggle("campo-invalido", mostrarErro);
        mensagemErro.hidden = !mostrarErro;
    }

    // confere a cada tecla, nos dois campos (a pessoa pode corrigir qualquer um)
    campoSenha.addEventListener("input", conferirSenhas);
    campoConfirmar.addEventListener("input", conferirSenhas);

    return conferirSenhas;
}


/* ========== ENTRAR COM O GOOGLE ==========
   Usa o "Google Identity Services" (script do Google carregado
   na página) no modelo de token:
   1. initTokenClient prepara a janela de login do Google;
   2. requestAccessToken abre a janela (precisa de um clique);
   3. o Google devolve um token de acesso;
   4. com o token, pedimos nome e e-mail em /userinfo.

   Sem o Client ID em config-google.js, mostra o aviso de
   demonstração do protótipo.

   Limite (sem servidor): o site confia no que o Google
   devolveu ao navegador. Num sistema real, um back-end
   conferiria o token antes de criar a conta.
   ========================================= */

function googleConfigurado() {
    return typeof CONFIG_GOOGLE !== "undefined" && CONFIG_GOOGLE.clientId !== "";
}

function avisoErroGoogle() {
    abrirModalAviso({
        etiqueta: "Algo deu errado",
        titulo: "Não foi possível entrar com o Google",
        texto: "Tente novamente. Se o problema continuar, use o formulário com e-mail e senha."
    });
}

// aoReceberPerfil(perfil): perfil = { name, email, sub (id no Google), ... }
function entrarComGoogle(aoReceberPerfil) {
    if (typeof google === "undefined" || !google.accounts || !google.accounts.oauth2) {
        console.error("Script do Google não carregou.");
        avisoErroGoogle();
        return;
    }

    const clienteGoogle = google.accounts.oauth2.initTokenClient({
        client_id: CONFIG_GOOGLE.clientId,
        scope: "openid email profile",

        callback: async function (resposta) {
            if (resposta.error) {
                console.error("Google recusou:", resposta);
                avisoErroGoogle();
                return;
            }

            try {
                const retorno = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                    headers: { Authorization: "Bearer " + resposta.access_token }
                });

                if (!retorno.ok) {
                    throw new Error("userinfo respondeu " + retorno.status);
                }

                const perfil = await retorno.json();
                aoReceberPerfil(perfil);
            } catch (erro) {
                console.error("Erro ao buscar o perfil do Google:", erro);
                avisoErroGoogle();
            }
        },

        // janela fechada pela pessoa ou bloqueada pelo navegador
        error_callback: function (erro) {
            console.warn("Login com Google interrompido:", erro);
        }
    });

    clienteGoogle.requestAccessToken();
}

// Cria a conta (se não existir) e entra. Usado no cadastro e no login de usuário.
function entrarOuCadastrarComGoogle(perfil) {
    const email = String(perfil.email || "").toLowerCase();

    if (!email) {
        avisoErroGoogle();
        return;
    }

    let conta = buscarContaPorEmail(CHAVE_USUARIOS, email);

    // Já existe conta com senha para este e-mail: não misturamos as duas
    if (conta && conta.provedor !== "google") {
        abrirModalAviso({
            etiqueta: "Conta já existente",
            titulo: "E-mail já cadastrado",
            texto: "Já existe uma conta com este e-mail criada com senha. Entre pelo formulário de login usando e-mail e senha.",
            textoBotao: "Ir para o login",
            aoFechar: function () {
                sessionStorage.setItem(CHAVE_EMAIL_LOGIN, email);
                window.location.href = "login-usuario.html";
            }
        });
        return;
    }

    const contaNova = !conta;

    if (contaNova) {
        conta = {
            nome: perfil.name || email,
            email: email,
            cidade: "",
            provedor: "google",             // sem senha: entra sempre pelo Google
            googleId: perfil.sub,
            criadoEm: new Date().toISOString()
        };

        const usuarios = lerContas(CHAVE_USUARIOS);
        usuarios.push(conta);
        salvarContas(CHAVE_USUARIOS, usuarios);
    }

    iniciarSessao("usuario", conta);

    abrirModalAviso({
        etiqueta: contaNova ? "Cadastro realizado" : "Login realizado",
        titulo: (contaNova ? "Conta criada, " : "Bem-vindo de volta, ") + conta.nome.split(" ")[0] + "!",
        texto: contaNova
            ? "Sua conta foi criada com o Google. Da próxima vez, é só clicar em entrar com o Google."
            : "Você entrou com sua conta do Google.",
        textoBotao: "Continuar",
        aoFechar: function () {
            window.location.href = destinoDepoisDoLogin("usuario", "portal-de-vagas.html");
        }
    });
}

function ligarBotaoGoogle(botao, tituloDemo) {
    if (!botao) {
        return;
    }

    botao.addEventListener("click", function () {
        if (!googleConfigurado()) {
            abrirModalAviso({
                etiqueta: "Demonstração do protótipo",
                titulo: tituloDemo,
                texto: "No site, este botão abrirá a autenticação do Google. Nesta demonstração, não há conexão com a sua conta e nem coleta de dados."
            });
            return;
        }

        entrarComGoogle(entrarOuCadastrarComGoogle);
    });
}


/* ========== FORMULÁRIO DE CADASTRO (usuário) ========== */

const formCadastro = document.querySelector(".formulario-cadastro form");

if (formCadastro && modalAviso) {

    const botaoCadastrar = formCadastro.querySelector(".btn-cadastrar");

    const conferirSenhasCadastro = ligarConfirmacaoSenha(
        formCadastro.senha,
        formCadastro.confirmar_senha,
        document.getElementById("erro-confirmar-senha")
    );

    formCadastro.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        if (!criptografiaDisponivel()) {
            avisoSemCriptografia();
            return;
        }

        // trim() tira espaços das pontas; e-mail sempre em minúsculas
        const nome = formCadastro.nome.value.trim();
        const email = formCadastro.email.value.trim().toLowerCase();
        const cidade = formCadastro.cidade.value.trim();
        const senha = formCadastro.senha.value;

        if (buscarContaPorEmail(CHAVE_USUARIOS, email)) {
            abrirModalAviso({
                etiqueta: "Cadastro não realizado",
                titulo: "E-mail já cadastrado",
                texto: "Já existe uma conta com este e-mail. Faça login ou use outro e-mail."
            });
            return;
        }

        botaoCadastrar.disabled = true;

        try {
            const sal = gerarSal();
            const senhaHash = await gerarHashSenha(senha, sal);

            const usuarios = lerContas(CHAVE_USUARIOS);
            usuarios.push({
                nome: nome,
                email: email,
                cidade: cidade,
                provedor: "senha",
                sal: sal,
                senhaHash: senhaHash,
                criadoEm: new Date().toISOString()
            });
            salvarContas(CHAVE_USUARIOS, usuarios);

            // sessionStorage: some ao fechar a aba (só serve para preencher o login)
            sessionStorage.setItem(CHAVE_EMAIL_LOGIN, email);
            formCadastro.reset();
            conferirSenhasCadastro();       // limpa o estado de erro depois do reset

            abrirModalAviso({
                etiqueta: "Cadastro realizado",
                titulo: "Conta criada, " + nome.split(" ")[0] + "!",
                texto: "Agora é só entrar com seu e-mail e a senha que você acabou de criar.",
                textoBotao: "Ir para o login",
                aoFechar: function () {
                    window.location.href = "login-usuario.html";
                }
            });
        } catch (erro) {
            console.error("Erro ao cadastrar:", erro);
            abrirModalAviso({
                etiqueta: "Algo deu errado",
                titulo: "Não conseguimos criar sua conta",
                texto: "Tente novamente. Se o problema continuar, verifique se o navegador permite salvar dados do site."
            });
        } finally {
            botaoCadastrar.disabled = false;
        }
    });

    ligarBotaoGoogle(document.querySelector(".btn-google-cadastro"), "Cadastro com o Google");
}


/* ========== LOGIN (usuário e empresa) ==========
   A mesma função serve para os dois logins; muda só a
   lista de contas e para onde ir depois de entrar.
   =============================================== */

// Se a pessoa tentou abrir uma página interna sem login, o protecao.js
// guardou qual era (pp_destino). Depois de entrar, ela volta para lá.
function destinoDepoisDoLogin(tipo, destinoPadrao) {
    let pedido = null;
    try {
        pedido = sessionStorage.getItem("pp_destino");
        sessionStorage.removeItem("pp_destino");
    } catch (erro) {
        pedido = null;
    }

    // só aceita nomes de página simples (ex.: "curriculo.html#x"): nada de outro site
    const paginaValida = /^[a-z0-9-]+\.html(#[a-z0-9-]*)?$/.test(pedido || "");
    return tipo === "usuario" && paginaValida ? pedido : destinoPadrao;
}

function configurarLogin(form, chaveContas, tipo, destino) {

    const campoEmail = form.querySelector("#usuario");
    const campoSenha = form.querySelector("#senha");

    // Veio do cadastro? Já deixa o e-mail preenchido
    const emailRecemCadastrado = sessionStorage.getItem(CHAVE_EMAIL_LOGIN);
    if (emailRecemCadastrado) {
        campoEmail.value = emailRecemCadastrado;
        sessionStorage.removeItem(CHAVE_EMAIL_LOGIN);
        campoSenha.focus();
    }

    form.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        if (!criptografiaDisponivel()) {
            avisoSemCriptografia();
            return;
        }

        const email = campoEmail.value.trim().toLowerCase();
        const conta = buscarContaPorEmail(chaveContas, email);

        // Conta criada pelo Google não tem senha
        if (conta && conta.provedor === "google") {
            abrirModalAviso({
                etiqueta: "Login não realizado",
                titulo: "Use o login com Google",
                texto: "Esta conta foi criada com o Google. Clique em \"Continuar com o Google\" para entrar."
            });
            return;
        }

        // Mesma mensagem para "e-mail não existe" e "senha errada":
        // assim ninguém descobre quais e-mails têm conta
        let senhaCorreta = false;
        if (conta) {
            const hashDigitado = await gerarHashSenha(campoSenha.value, conta.sal);
            senhaCorreta = hashDigitado === conta.senhaHash;
        }

        if (!senhaCorreta) {
            campoSenha.value = "";
            abrirModalAviso({
                etiqueta: "Login não realizado",
                titulo: "E-mail ou senha incorretos",
                texto: "Confira os dados e tente novamente. Ainda não tem conta? Faça seu cadastro.",
                textoBotao: "Tente novamente",
                linkSecundario: {
                    texto: "Cadastre-se",
                    href: tipo === "empresa" ? "cadastro-empresas.html" : "cadastro-usuario.html"
                },
                aoFechar: function () {
                    campoSenha.focus();   // volta direto para digitar a senha de novo
                }
            });
            return;
        }

        iniciarSessao(tipo, conta);
        window.location.href = destinoDepoisDoLogin(tipo, destino);
    });

    // Botão do olho: mostra/esconde a senha e troca o ícone
    // (os caminhos dos 2 ícones ficam nos atributos data-* do botão)
    const botaoOlho = form.querySelector(".btn-olho");
    if (botaoOlho) {
        const iconeOlho = botaoOlho.querySelector("img");

        botaoOlho.addEventListener("click", function () {
            const vaiMostrar = campoSenha.type === "password";

            campoSenha.type = vaiMostrar ? "text" : "password";
            iconeOlho.src = vaiMostrar ? botaoOlho.dataset.iconeEsconder : botaoOlho.dataset.iconeMostrar;
            botaoOlho.setAttribute("aria-label", vaiMostrar ? "Esconder senha" : "Mostrar senha");
        });
    }
}

const formLogin = document.querySelector(".form-login-jovem");

// Chegou aqui porque tentou abrir uma página interna sem estar logado
if (formLogin && modalAviso && sessionStorage.getItem("pp_destino")) {
    abrirModalAviso({
        etiqueta: "Área exclusiva",
        titulo: "Entre para continuar",
        texto: "Essa página é só para quem tem conta no Primeiro Passo. Entre com seu e-mail e senha ou faça seu cadastro.",
        textoBotao: "Entrar",
        linkSecundario: { texto: "Cadastre-se", href: "cadastro-usuario.html" },
        aoFechar: function () {
            formLogin.querySelector("#usuario").focus();
        }
    });
}

if (formLogin && modalAviso) {
    configurarLogin(formLogin, CHAVE_USUARIOS, "usuario", "portal-de-vagas.html");
    ligarBotaoGoogle(formLogin.querySelector("[data-card='login-google']"), "Login com o Google");
}

const formLoginEmpresa = document.querySelector(".form-login-corporativo");

if (formLoginEmpresa && modalAviso) {
    configurarLogin(formLoginEmpresa, CHAVE_EMPRESAS, "empresa", "para-empresas.html");

    // Google para empresas: continua como demonstração
    const botaoGoogleEmpresa = formLoginEmpresa.querySelector("[data-card='login-google']");
    if (botaoGoogleEmpresa) {
        botaoGoogleEmpresa.addEventListener("click", function () {
            abrirModalAviso({
                etiqueta: "Demonstração do protótipo",
                titulo: "Login com o Google",
                texto: "No site, este botão abrirá a autenticação do Google. Nesta demonstração, não há conexão com a sua conta e nem coleta de dados."
            });
        });
    }
}


/* ========== CADASTRO DE EMPRESA ==========
   1. Máscara do CNPJ: enquanto a pessoa digita só números,
      o campo vai ganhando os pontos, a barra e o traço.
      O atributo "pattern" do HTML confere o formato final.
   2. "Repita sua senha", igual ao cadastro de usuário.
   3. Salva em localStorage["pp_empresas"] e vai para o login.
   ========================================= */

const formCadastroEmpresa = document.querySelector(".formulario-cadastro-empresa form");

if (formCadastroEmpresa && modalAviso) {

    const campoCnpj = formCadastroEmpresa.querySelector("#cnpj");
    const botaoCadastrarEmpresa = formCadastroEmpresa.querySelector(".btn-cadastrar-empresa-form");

    // "12345678000190" -> "12.345.678/0001-90"
    function formatarCnpj(valor) {
        const numeros = valor.replace(/\D/g, "").slice(0, 14);   // \D = tudo que não é número

        return numeros
            .replace(/^(\d{2})(\d)/, "$1.$2")
            .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
            .replace(/\.(\d{3})(\d)/, ".$1/$2")
            .replace(/(\d{4})(\d)/, "$1-$2");
    }

    campoCnpj.addEventListener("input", function () {
        campoCnpj.value = formatarCnpj(campoCnpj.value);
    });

    const conferirSenhasEmpresa = ligarConfirmacaoSenha(
        formCadastroEmpresa.senha,
        formCadastroEmpresa.confirmar_senha,
        document.getElementById("erro-confirmar-senha-empresa")
    );

    formCadastroEmpresa.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        if (!criptografiaDisponivel()) {
            avisoSemCriptografia();
            return;
        }

        const nomeEmpresa = formCadastroEmpresa.nome_empresa.value.trim();
        const cnpj = campoCnpj.value;
        const responsavel = formCadastroEmpresa.responsavel.value.trim();
        const email = formCadastroEmpresa.email.value.trim().toLowerCase();
        const cidade = formCadastroEmpresa.cidade.value.trim();
        const senha = formCadastroEmpresa.senha.value;

        const empresas = lerContas(CHAVE_EMPRESAS);

        // Não pode repetir e-mail nem CNPJ
        const emailRepetido = empresas.some(function (empresa) { return empresa.email === email; });
        const cnpjRepetido = empresas.some(function (empresa) { return empresa.cnpj === cnpj; });

        if (emailRepetido || cnpjRepetido) {
            abrirModalAviso({
                etiqueta: "Cadastro não realizado",
                titulo: cnpjRepetido ? "CNPJ já cadastrado" : "E-mail já cadastrado",
                texto: "Já existe uma empresa com " + (cnpjRepetido ? "este CNPJ" : "este e-mail") + ". Faça login ou confira os dados."
            });
            return;
        }

        botaoCadastrarEmpresa.disabled = true;

        try {
            const sal = gerarSal();
            const senhaHash = await gerarHashSenha(senha, sal);

            empresas.push({
                nome: nomeEmpresa,
                cnpj: cnpj,
                responsavel: responsavel,
                email: email,
                cidade: cidade,
                provedor: "senha",
                sal: sal,
                senhaHash: senhaHash,
                criadoEm: new Date().toISOString()
            });
            salvarContas(CHAVE_EMPRESAS, empresas);

            sessionStorage.setItem(CHAVE_EMAIL_LOGIN, email);
            formCadastroEmpresa.reset();
            conferirSenhasEmpresa();

            abrirModalAviso({
                etiqueta: "Cadastro realizado",
                titulo: nomeEmpresa + " cadastrada!",
                texto: "Agora é só entrar com o e-mail corporativo e a senha que você acabou de criar.",
                textoBotao: "Ir para o login",
                aoFechar: function () {
                    window.location.href = "login-empresa.html";
                }
            });
        } catch (erro) {
            console.error("Erro ao cadastrar empresa:", erro);
            abrirModalAviso({
                etiqueta: "Algo deu errado",
                titulo: "Não conseguimos cadastrar a empresa",
                texto: "Tente novamente. Se o problema continuar, verifique se o navegador permite salvar dados do site."
            });
        } finally {
            botaoCadastrarEmpresa.disabled = false;
        }
    });
}


/* ========== DADOS DE QUEM ESTÁ LOGADO ==========
   Elementos com data-sessao="nome" ou data-sessao="email"
   recebem os dados da sessão (salva no login).
   Sem ninguém logado, fica o texto de exemplo do HTML.
   =============================================== */

function lerSessao() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_SESSAO));
    } catch (erro) {
        return null;
    }
}

const sessaoAtual = lerSessao();

if (sessaoAtual) {
    document.querySelectorAll("[data-sessao]").forEach(function (elemento) {
        const campo = elemento.dataset.sessao;      // "nome" ou "email"
        if (sessaoAtual[campo]) {
            elemento.textContent = sessaoAtual[campo];
        }
    });
}


// Fale conosco interno: já preenche nome e e-mail de quem está logado
const ehContatoInterno = document.body.classList.contains("pagina-contato") && document.querySelector(".cabecalho-interno");

if (sessaoAtual && ehContatoInterno) {
    const campoNomeContato = document.getElementById("nome");
    const campoEmailContato = document.getElementById("email");
    if (campoNomeContato && !campoNomeContato.value) {
        campoNomeContato.value = sessaoAtual.nome || "";
    }
    if (campoEmailContato && !campoEmailContato.value) {
        campoEmailContato.value = sessaoAtual.email || "";
    }
}


/* ========== CURSOS: "Acessar curso" e "Explorar todos" ==========
   "Acessar curso" abre a prévia do Figma (655:1707) com os dados
   do próprio card: título, descrição, horas e nível.
   ================================================================= */

const gradeCursos = document.querySelector(".pagina-cursos .cards-cursos");

if (gradeCursos && modalAviso) {
    gradeCursos.addEventListener("click", function (evento) {
        const botao = evento.target.closest(".acessar-curso");
        if (!botao) {
            return;
        }
        // Página pública (sem login): o curso é só para quem tem conta.
        // Guarda o destino para, depois do login, abrir os cursos da área logada.
        if (!document.querySelector(".cabecalho-interno")) {
            try {
                sessionStorage.setItem("pp_destino", "curso-interno.html");
            } catch (erro) {
                // sem sessionStorage: depois do login vai para o portal
            }
            window.location.href = "login-usuario.html";
            return;
        }

        const card = botao.closest(".card-curso");
        // ".detalhes" tem o texto "40h | Iniciante"
        const partes = card.querySelector(".detalhes").textContent.split("|").map(function (texto) {
            return texto.trim();
        });

        abrirModalAviso({
            etiqueta: "Prévia do curso",
            titulo: card.querySelector("h2").textContent,
            texto: card.querySelector("h2 + p").textContent,
            detalhe: "Duração: " + partes[0] + "  •  " + partes[1],
            nota: "Prévia de navegação. O conteúdo das aulas não está disponível neste protótipo.",
            textoBotao: "Voltar aos cursos"
        });
    });

    // Banner "Explorar todos os cursos": volta o filtro para "Todos" e sobe até a lista
    const botaoExplorar = document.querySelector(".banner-explorar");
    const filtroTodos = document.querySelector('.btn-filtro[data-filtro="todos"]');
    if (botaoExplorar && filtroTodos) {
        botaoExplorar.addEventListener("click", function () {
            filtroTodos.click();
            document.querySelector(".menu-cursos").scrollIntoView({ behavior: "smooth", block: "start" });
            filtroTodos.focus({ preventScroll: true });
        });
    }
}


/* ========== MENU DA CONTA (avatar do cabeçalho interno) ==========
   Clique no avatar: abre/fecha a lista (Meu perfil, Meu currículo, Sair).
   Fecha com Esc, clicando fora ou ao sair do menu com o Tab.
   "Sair" apaga a sessão e volta para a página inicial pública.
   ================================================================= */

const menuConta = document.querySelector(".menu-conta");

if (menuConta) {
    const botaoAvatar = menuConta.querySelector(".btn-avatar");
    const listaConta = menuConta.querySelector(".menu-conta-lista");

    function abrirMenuConta(abrir) {
        listaConta.hidden = !abrir;
        botaoAvatar.setAttribute("aria-expanded", abrir);
    }

    botaoAvatar.addEventListener("click", function () {
        abrirMenuConta(listaConta.hidden);
    });

    document.addEventListener("click", function (evento) {
        if (!menuConta.contains(evento.target)) {
            abrirMenuConta(false);
        }
    });

    menuConta.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && !listaConta.hidden) {
            abrirMenuConta(false);
            botaoAvatar.focus();
        }
    });

    menuConta.addEventListener("focusout", function (evento) {
        // o foco saiu do menu inteiro (ex.: Tab depois do "Sair")
        if (!menuConta.contains(evento.relatedTarget)) {
            abrirMenuConta(false);
        }
    });

    menuConta.querySelector(".btn-sair").addEventListener("click", function () {
        localStorage.removeItem(CHAVE_SESSAO);
        window.location.href = "../index.html";
    });
}


/* ========== PORTAL DE VAGAS: busca e detalhes ==========
   1. Busca: esconde os cards que não combinam com cargo,
      cidade e área. Ignora maiúsculas e acentos
      ("logistica" encontra "Logístico").
   2. "Ver detalhes": abre o pop-up com os dados do card.
   3. "Ver todas as vagas": limpa a busca e mostra tudo.
   ======================================================== */

const formPortal = document.querySelector(".pesquisa-portal");
const gradeVagas = document.querySelector(".cards-vagas-portal");

// "São Paulo" -> "sao paulo" (sem acento e em minúsculas)
function normalizarTexto(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")     // remove os acentos separados pelo NFD
        .toLowerCase()
        .trim();
}

if (formPortal && gradeVagas) {

    const cardsVagas = gradeVagas.querySelectorAll(".card-vaga-portal");
    const avisoSemVagas = document.querySelector(".sem-vagas");
    const resultadoBusca = document.querySelector(".resultado-busca");
    const seletorArea = formPortal.querySelector("#busca-area");

    function filtrarVagas() {
        const cargo = normalizarTexto(formPortal.cargo.value);
        const cidade = normalizarTexto(formPortal.cidade.value);
        const area = formPortal.area.value;

        let visiveis = 0;

        cardsVagas.forEach(function (card) {
            const titulo = normalizarTexto(card.querySelector("h3").textContent);
            const cidadeCard = normalizarTexto(card.querySelector(".cidade-vaga").textContent);
            const areaCard = card.dataset.area;
            // nome da área (ex.: "Logística") para quem digita a área no campo de cargo
            const nomeArea = normalizarTexto(seletorArea.querySelector("option[value='" + areaCard + "']").textContent);

            const combinaCargo = cargo === "" || titulo.includes(cargo) || nomeArea.includes(cargo);
            const combinaCidade = cidade === "" || cidadeCard.includes(cidade);
            const combinaArea = area === "todas" || areaCard === area;

            const mostrar = combinaCargo && combinaCidade && combinaArea;
            card.hidden = !mostrar;
            if (mostrar) {
                visiveis++;
            }
        });

        const filtroLigado = cargo !== "" || cidade !== "" || area !== "todas";
        gradeVagas.classList.toggle("filtrada", filtroLigado);
        avisoSemVagas.hidden = visiveis > 0;
        resultadoBusca.textContent = filtroLigado
            ? visiveis + (visiveis === 1 ? " vaga encontrada" : " vagas encontradas")
            : "";
    }

    formPortal.addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrarVagas();
        gradeVagas.scrollIntoView({ block: "start" });
    });

    // trocar a área já filtra (não precisa clicar em Buscar)
    seletorArea.addEventListener("change", filtrarVagas);

    document.querySelectorAll(".link-todas-vagas").forEach(function (link) {
        link.addEventListener("click", function () {
            formPortal.reset();
            filtrarVagas();
        });
    });

    // O pop-up da vaga (detalhes -> candidatura -> confirmação)
    // é ligado mais abaixo, em configurarModalVaga().
}


/* ========== DADOS POR CONTA: currículo e foto ==========
   Tudo que é da pessoa fica separado pelo e-mail da conta:
   - "pp_curriculo" = { "email@x.com": { ...dados do currículo } }
   - "pp_fotos"     = { "email@x.com": "data:image/jpeg;base64,..." }
   Assim, duas contas no mesmo navegador não veem os dados uma da outra.
   ======================================================== */

const CHAVE_CURRICULOS = "pp_curriculo";
const CHAVE_FOTOS = "pp_fotos";

function lerMapaDaConta(chave) {
    try {
        return JSON.parse(localStorage.getItem(chave)) || {};
    } catch (erro) {
        return {};
    }
}

function gravarNaConta(chave, email, valor) {
    const mapa = lerMapaDaConta(chave);
    if (valor) {
        mapa[email] = valor;
    } else {
        delete mapa[email];
    }
    localStorage.setItem(chave, JSON.stringify(mapa));
}

function lerCurriculoDaConta(email) {
    const mapa = lerMapaDaConta(CHAVE_CURRICULOS);

    // Versão antiga (antes da etapa 4): um currículo só, sem e-mail.
    // Na primeira leitura ele passa a ser da conta que está logada.
    if ("etapa" in mapa || "concluido" in mapa) {
        const antigo = mapa;
        delete antigo.foto;
        localStorage.setItem(CHAVE_CURRICULOS, JSON.stringify({ [email]: antigo }));
        return antigo;
    }
    return mapa[email] || null;
}

function salvarCurriculoDaConta(email, dados) {
    gravarNaConta(CHAVE_CURRICULOS, email, dados);
}

function lerFotoDaConta(email) {
    return lerMapaDaConta(CHAVE_FOTOS)[email] || "";
}

function salvarFotoDaConta(email, foto) {
    gravarNaConta(CHAVE_FOTOS, email, foto);   // foto vazia = remove
}

// Lê uma imagem escolhida pela pessoa, corta no centro (quadrado) e reduz
// para 300x300 em JPEG: foto de celular tem vários MB e não caberia no localStorage.
function prepararFoto(arquivo, aoTerminar) {
    if (!arquivo || !arquivo.type.startsWith("image/")) {
        return;
    }
    const leitor = new FileReader();
    leitor.onload = function () {
        const imagem = new Image();
        imagem.onload = function () {
            const lado = Math.min(imagem.width, imagem.height);
            const tela = document.createElement("canvas");
            tela.width = 300;
            tela.height = 300;
            tela.getContext("2d").drawImage(
                imagem,
                (imagem.width - lado) / 2, (imagem.height - lado) / 2, lado, lado,   // recorte do centro
                0, 0, 300, 300                                                       // desenho reduzido
            );
            aoTerminar(tela.toDataURL("image/jpeg", 0.85));
        };
        imagem.src = leitor.result;
    };
    leitor.readAsDataURL(arquivo);
}

// Avatar do cabeçalho interno: mostra a foto da conta, se houver
function aplicarFotoNoCabecalho() {
    const avatar = document.querySelector(".avatar-cabecalho");
    if (!avatar || !sessaoAtual) {
        return;
    }
    const foto = lerFotoDaConta(sessaoAtual.email);
    if (!avatar.dataset.iconePadrao) {
        avatar.dataset.iconePadrao = avatar.getAttribute("src");
    }
    avatar.src = foto || avatar.dataset.iconePadrao;
    avatar.classList.toggle("com-foto", Boolean(foto));
}

aplicarFotoNoCabecalho();


/* ========== CANDIDATURAS (salvas por conta) ==========
   localStorage "pp_candidaturas" = { "email@x.com": [ candidatura, ... ] }
   Cada candidatura: { vaga: "id-da-vaga", data: "2026-12-04T...",
                       origem: "pdf" | "site", arquivo: { nome, tamanho } | null,
                       status: "enviada" }
   Separado por e-mail: duas contas no mesmo navegador não se misturam.
   ===================================================== */

const CHAVE_CANDIDATURAS = "pp_candidaturas";

function lerTodasCandidaturas() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_CANDIDATURAS)) || {};
    } catch (erro) {
        return {};
    }
}

function lerCandidaturas(email) {
    return lerTodasCandidaturas()[email] || [];
}

function salvarCandidatura(email, candidatura) {
    const todas = lerTodasCandidaturas();
    todas[email] = (todas[email] || []).concat(candidatura);
    localStorage.setItem(CHAVE_CANDIDATURAS, JSON.stringify(todas));
}

function buscarCandidatura(email, idVaga) {
    return lerCandidaturas(email).find(function (item) {
        return item.vaga === idVaga;
    });
}

// "2026-12-04T15:00:00Z" -> "04/12/2026"
function formatarData(dataIso) {
    return new Date(dataIso).toLocaleDateString("pt-BR");
}

// 1536000 -> "1,5 MB"
function formatarTamanho(bytes) {
    if (bytes < 1024 * 1024) {
        return Math.max(1, Math.round(bytes / 1024)) + " KB";
    }
    return (bytes / (1024 * 1024)).toFixed(1).replace(".", ",") + " MB";
}

// Marca nos cards as vagas em que a pessoa já se candidatou
function marcarCardsCandidatados() {
    if (!sessaoAtual) {
        return;
    }
    document.querySelectorAll(".card-vaga-portal[data-vaga]").forEach(function (card) {
        const jaFoi = Boolean(buscarCandidatura(sessaoAtual.email, card.dataset.vaga));
        card.classList.toggle("ja-candidatado", jaFoi);

        let selo = card.querySelector(".selo-candidatado");
        if (jaFoi && !selo) {
            selo = document.createElement("span");
            selo.className = "selo-candidatado";
            selo.textContent = "Candidatura enviada";
            card.appendChild(selo);
        }
    });
}


/* ========== POP-UP DA VAGA (portal) ==========
   Tela 1 (detalhes): dados vindos de js/dados-vagas.js.
   Tela 2 (candidatura): PDF arrastado/escolhido OU currículo do site.
   Tela 3 (confirmação): salva a candidatura e marca o card.
   ============================================= */

function configurarModalVaga() {
    const modal = document.querySelector(".modal-vaga");
    if (!modal || typeof VAGAS_PORTAL === "undefined") {
        return;
    }

    const caixa = modal.querySelector(".modal-vaga-caixa");
    const telas = {
        detalhes: modal.querySelector(".tela-detalhes"),
        candidatura: modal.querySelector(".tela-candidatura"),
        sucesso: modal.querySelector(".tela-sucesso")
    };
    const titulosTelas = {
        detalhes: "modal-vaga-titulo",
        candidatura: "titulo-candidatura",
        sucesso: "titulo-sucesso"
    };

    const form = modal.querySelector(".form-candidatura");
    const campoPdf = modal.querySelector("#pdf-candidatura");
    const areaSoltar = modal.querySelector(".soltar-pdf");
    const caixaArquivo = modal.querySelector(".arquivo-escolhido");
    const areaPdf = modal.querySelector(".area-pdf");
    const previaSite = modal.querySelector(".previa-cv-site");
    const erro = modal.querySelector(".erro-candidatura");
    const opcaoSite = form.querySelector('input[value="site"]');
    const statusSite = modal.querySelector(".status-cv-site");
    const botaoCandidatar = modal.querySelector(".btn-candidatar");
    const avisoJaFoi = modal.querySelector(".aviso-ja-candidatou");

    const TAMANHO_MAXIMO = 5 * 1024 * 1024;   // 5 MB

    let vagaAtual = null;
    let arquivoPdf = null;          // { nome, tamanho } do PDF validado
    let quemAbriu = null;

    function mostrarTela(nome) {
        Object.keys(telas).forEach(function (chave) {
            telas[chave].hidden = chave !== nome;
        });
        // o leitor de tela anuncia o título da tela visível
        caixa.setAttribute("aria-labelledby", titulosTelas[nome]);
        caixa.scrollTop = 0;

        const titulo = telas[nome].querySelector("h2");
        titulo.tabIndex = -1;
        titulo.focus();
    }

    function preencherLista(nome, itens) {
        const lista = modal.querySelector('[data-vaga-lista="' + nome + '"]');
        lista.replaceChildren();
        itens.forEach(function (texto) {
            const li = document.createElement("li");
            li.textContent = texto;
            lista.appendChild(li);
        });
    }

    function preencherDetalhes(vaga, card) {
        modal.querySelectorAll("[data-vaga-campo]").forEach(function (elemento) {
            elemento.textContent = vaga[elemento.dataset.vagaCampo] || "";
        });
        ["atividades", "requisitos", "beneficios"].forEach(function (nome) {
            preencherLista(nome, vaga[nome]);
        });

        // mesmo ícone do card
        modal.querySelector(".icone-modal-vaga").src = card.querySelector(".icone-vaga").getAttribute("src");

        modal.querySelector(".link-mapa").href =
            "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(vaga.endereco);

        const jaFoi = sessaoAtual ? buscarCandidatura(sessaoAtual.email, vaga.id) : null;
        avisoJaFoi.hidden = !jaFoi;
        botaoCandidatar.disabled = Boolean(jaFoi);
        botaoCandidatar.textContent = jaFoi ? "Candidatura enviada" : "Me candidatar";
        if (jaFoi) {
            avisoJaFoi.textContent = "Você se candidatou a esta vaga em " + formatarData(jaFoi.data) + ". Acompanhe pelo seu perfil.";
        }
    }

    function abrir(card, botao) {
        vagaAtual = buscarVaga(card.dataset.vaga);
        if (!vagaAtual) {
            return;
        }
        quemAbriu = botao;
        preencherDetalhes(vagaAtual, card);
        modal.hidden = false;
        document.body.classList.add("sem-rolagem");
        mostrarTela("detalhes");
    }

    function fechar() {
        modal.hidden = true;
        document.body.classList.remove("sem-rolagem");
        if (quemAbriu) {
            quemAbriu.focus();
        }
    }

    /* --- Tela 2: escolha do currículo --- */

    function lerCurriculoPronto() {
        const cv = sessaoAtual ? lerCurriculoDaConta(sessaoAtual.email) : null;
        return cv && cv.concluido ? cv : null;
    }

    function limparArquivo() {
        arquivoPdf = null;
        campoPdf.value = "";
        caixaArquivo.hidden = true;
        areaSoltar.hidden = false;
    }

    function atualizarOrigem() {
        const usaSite = form.elements.origem.value === "site";
        areaPdf.hidden = usaSite;
        previaSite.hidden = !usaSite;
        erro.textContent = "";
    }

    function prepararCandidatura() {
        form.reset();
        limparArquivo();
        erro.textContent = "";

        const cv = lerCurriculoPronto();
        opcaoSite.disabled = !cv;
        statusSite.textContent = cv ? "(pronto)" : "(você ainda não finalizou o seu)";
        atualizarOrigem();
        mostrarTela("candidatura");
    }

    // Valida tipo, tamanho e o "começo" do arquivo: todo PDF começa com "%PDF-"
    async function validarPdf(arquivo) {
        if (!arquivo) {
            return "Escolha um arquivo.";
        }
        const pareceSerPdf = arquivo.type === "application/pdf" || /\.pdf$/i.test(arquivo.name);
        if (!pareceSerPdf) {
            return "O arquivo precisa ser um PDF.";
        }
        if (arquivo.size > TAMANHO_MAXIMO) {
            return "O PDF tem " + formatarTamanho(arquivo.size) + ". O limite é 5 MB.";
        }
        const inicio = await arquivo.slice(0, 5).text();
        if (inicio !== "%PDF-") {
            return "Esse arquivo não parece ser um PDF válido. Tente exportar de novo.";
        }
        return "";
    }

    async function receberArquivo(arquivo) {
        const mensagem = await validarPdf(arquivo);
        if (mensagem) {
            limparArquivo();
            erro.textContent = mensagem;
            return;
        }
        arquivoPdf = { nome: arquivo.name, tamanho: arquivo.size };
        erro.textContent = "";
        caixaArquivo.querySelector(".nome-arquivo").textContent = arquivo.name;
        caixaArquivo.querySelector(".tamanho-arquivo").textContent = formatarTamanho(arquivo.size);
        caixaArquivo.hidden = false;
        areaSoltar.hidden = true;
        caixaArquivo.querySelector(".btn-remover-pdf").focus();
    }

    campoPdf.addEventListener("change", function () {
        receberArquivo(campoPdf.files[0]);
    });

    areaSoltar.addEventListener("dragover", function (evento) {
        evento.preventDefault();        // sem isso o navegador abre o PDF na aba
        areaSoltar.classList.add("arrastando");
    });

    areaSoltar.addEventListener("dragleave", function () {
        areaSoltar.classList.remove("arrastando");
    });

    areaSoltar.addEventListener("drop", function (evento) {
        evento.preventDefault();
        areaSoltar.classList.remove("arrastando");
        receberArquivo(evento.dataTransfer.files[0]);
    });

    caixaArquivo.querySelector(".btn-remover-pdf").addEventListener("click", function () {
        limparArquivo();
        areaSoltar.focus();
    });

    form.addEventListener("change", function (evento) {
        if (evento.target.name === "origem") {
            atualizarOrigem();
        }
    });

    form.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const origem = form.elements.origem.value;

        if (origem === "pdf" && !arquivoPdf) {
            erro.textContent = "Anexe seu currículo em PDF para continuar.";
            areaSoltar.focus();
            return;
        }
        if (origem === "site" && !lerCurriculoPronto()) {
            erro.textContent = "Finalize seu currículo na aba Currículo antes de usar esta opção.";
            return;
        }

        salvarCandidatura(sessaoAtual.email, {
            vaga: vagaAtual.id,
            data: new Date().toISOString(),
            origem: origem,
            arquivo: origem === "pdf" ? arquivoPdf : null,
            status: "enviada"
        });

        modal.querySelector(".texto-sucesso").textContent =
            "Sua candidatura para " + vagaAtual.titulo + " na empresa " + vagaAtual.empresa +
            " foi registrada. Acompanhe o andamento no seu perfil.";
        marcarCardsCandidatados();
        mostrarTela("sucesso");
    });

    /* --- Abrir, trocar de tela e fechar --- */

    document.querySelector(".cards-vagas-portal").addEventListener("click", function (evento) {
        // delegação: um único "ouvinte" na grade serve para os 12 botões
        const botao = evento.target.closest(".btn-ver-detalhes");
        if (botao) {
            abrir(botao.closest(".card-vaga-portal"), botao);
        }
    });

    botaoCandidatar.addEventListener("click", prepararCandidatura);
    modal.querySelector(".btn-voltar-detalhes").addEventListener("click", function () {
        mostrarTela("detalhes");
    });
    modal.querySelectorAll(".btn-voltar-vagas, .btn-fechar-vaga").forEach(function (botao) {
        botao.addEventListener("click", fechar);
    });

    modal.addEventListener("click", function (evento) {
        if (evento.target === modal) {
            fechar();
        }
    });

    // Esc fecha; Tab fica "preso" dentro do pop-up enquanto ele está aberto
    modal.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            fechar();
            return;
        }
        if (evento.key !== "Tab") {
            return;
        }
        const focaveis = Array.from(caixa.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), [tabindex='0']"))
            .filter(function (el) { return el.offsetParent !== null; });
        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];
        if (evento.shiftKey && document.activeElement === primeiro) {
            evento.preventDefault();
            ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
            evento.preventDefault();
            primeiro.focus();
        }
    });

    marcarCardsCandidatados();
}

configurarModalVaga();


/* ========== PERFIL: foto, resumo e candidaturas reais ==========
   - Lápis na foto: troca a foto da conta (mesma do cabeçalho e do currículo).
   - Resumo: "Enviadas" conta as candidaturas reais; as outras etapas
     dependeriam das empresas (sem back-end), então ficam em 0.
   - Lista: um card por candidatura, das mais novas para as mais antigas.
     Mostra até 4; o botão "Ver todas" mostra o resto.
   - "Requisitos" e "Sua adequação" abrem o pop-up de aviso com listas.
   =============================================================== */

const LIMITE_CANDIDATURAS_PERFIL = 4;
const MESES_CURTOS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

// "2026-12-04T..." -> "04/dez"
function formatarDiaMes(dataIso) {
    const data = new Date(dataIso);
    return String(data.getDate()).padStart(2, "0") + "/" + MESES_CURTOS[data.getMonth()];
}

// Habilidades do currículo da conta (as marcadas + a "Outra", se houver)
function habilidadesDoCurriculo(email) {
    const cv = lerCurriculoDaConta(email);
    if (!cv) {
        return null;
    }
    const lista = (cv.habilidades || []).slice();
    if (cv.outraMarcada && cv.outraHabilidade) {
        lista.push(cv.outraHabilidade);
    }
    return lista;
}

// Compara as habilidades pedidas pela vaga com as do currículo
function calcularAdequacao(vaga, habilidadesPessoa) {
    const minhas = (habilidadesPessoa || []).map(normalizarTexto);
    const itens = vaga.habilidades.map(function (habilidade) {
        return { texto: habilidade, ok: minhas.includes(normalizarTexto(habilidade)) };
    });
    const tem = itens.filter(function (item) { return item.ok; }).length;
    return { tem: tem, total: itens.length, itens: itens };
}

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) {
        elemento.className = classe;
    }
    if (texto) {
        elemento.textContent = texto;
    }
    return elemento;
}

function montarCardCandidatura(candidatura, vaga, habilidadesPessoa) {
    const card = criarElemento("article", "card-candidatura-perfil");

    card.appendChild(criarElemento("h3", "", vaga.titulo));

    const empresa = criarElemento("p", "empresa-vaga", vaga.empresa + ", ");
    const mapa = criarElemento("a", "local-vaga", vaga.cidade);
    mapa.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(vaga.endereco);
    mapa.target = "_blank";
    mapa.rel = "noopener";
    mapa.appendChild(criarElemento("span", "somente-leitor", " (abre o Google Maps em nova aba)"));
    empresa.appendChild(mapa);
    card.appendChild(empresa);

    const enviado = candidatura.origem === "pdf" && candidatura.arquivo
        ? "Currículo: " + candidatura.arquivo.nome
        : "Currículo do Primeiro Passo";
    card.appendChild(criarElemento("p", "envio-candidatura", enviado));

    // Botões "Sua adequação" e "Requisitos"
    const botoes = criarElemento("div", "botoes-candidatura");
    const adequacao = habilidadesPessoa ? calcularAdequacao(vaga, habilidadesPessoa) : null;

    const botaoAdequacao = criarElemento("button", "btn-detalhe-candidatura", "Sua adequação ");
    botaoAdequacao.type = "button";
    botaoAdequacao.appendChild(criarElemento("span", "",
        adequacao ? adequacao.tem + " de " + adequacao.total + " habilidades" : "Monte seu currículo"));
    botaoAdequacao.addEventListener("click", function () {
        if (!adequacao) {
            abrirModalAviso({
                etiqueta: "Sua adequação",
                titulo: "Monte seu currículo primeiro",
                texto: "Para comparar você com a vaga, precisamos das habilidades do seu currículo.",
                textoBotao: "Voltar",
                linkSecundario: { texto: "Criar currículo", href: "curriculo.html" }
            });
            return;
        }
        abrirModalAviso({
            etiqueta: "Sua adequação · " + vaga.titulo,
            titulo: "Você tem " + adequacao.tem + " de " + adequacao.total + " habilidades",
            texto: "Comparamos as habilidades do seu currículo com as que a vaga pede:",
            itens: adequacao.itens,
            textoBotao: "Voltar",
            linkSecundario: { texto: "Editar currículo", href: "curriculo.html" }
        });
    });

    const botaoRequisitos = criarElemento("button", "btn-detalhe-candidatura", "Requisitos ");
    botaoRequisitos.type = "button";
    botaoRequisitos.appendChild(criarElemento("span", "", "Visualizar"));
    botaoRequisitos.addEventListener("click", function () {
        abrirModalAviso({
            etiqueta: "Requisitos · " + vaga.empresa,
            titulo: vaga.titulo,
            texto: vaga.horas + " · " + vaga.salario + " · " + vaga.modelo,
            itens: vaga.requisitos.map(function (texto) { return { texto: texto }; }),
            textoBotao: "Voltar"
        });
    });

    botoes.appendChild(botaoAdequacao);
    botoes.appendChild(botaoRequisitos);
    card.appendChild(botoes);

    // Etapas: só "Enviada" acontece de verdade no protótipo
    const etapas = criarElemento("ol", "etapas-candidatura");
    etapas.setAttribute("aria-label", "Andamento da candidatura");
    const enviada = criarElemento("li", "concluida", "Enviada ");
    enviada.appendChild(criarElemento("span", "", formatarDiaMes(candidatura.data)));
    etapas.appendChild(enviada);
    ["Em análise", "Selecionado", "Finalista"].forEach(function (nome) {
        etapas.appendChild(criarElemento("li", "", nome));
    });
    card.appendChild(etapas);

    return card;
}

const paginaPerfil = document.querySelector(".pagina-perfil .candidaturas-perfil");

if (paginaPerfil && sessaoAtual && typeof VAGAS_PORTAL !== "undefined") {
    const email = sessaoAtual.email;

    // ----- Foto -----
    const avatarPerfil = document.querySelector(".avatar-perfil");
    const iconePadrao = avatarPerfil.getAttribute("src");
    const campoFotoPerfil = document.getElementById("foto-perfil");
    const botaoRemoverFoto = document.querySelector(".btn-remover-foto");

    function mostrarFotoPerfil() {
        const foto = lerFotoDaConta(email);
        avatarPerfil.src = foto || iconePadrao;
        avatarPerfil.alt = foto ? "Foto de " + sessaoAtual.nome : "";
        avatarPerfil.classList.toggle("com-foto", Boolean(foto));
        botaoRemoverFoto.hidden = !foto;
        aplicarFotoNoCabecalho();
    }

    campoFotoPerfil.addEventListener("change", function () {
        prepararFoto(campoFotoPerfil.files[0], function (foto) {
            try {
                salvarFotoDaConta(email, foto);
            } catch (erro) {
                abrirModalAviso({
                    etiqueta: "Foto não salva",
                    titulo: "Não conseguimos salvar a foto",
                    texto: "O armazenamento do navegador está cheio. Tente uma imagem menor."
                });
                return;
            }
            campoFotoPerfil.value = "";
            mostrarFotoPerfil();
        });
    });

    botaoRemoverFoto.addEventListener("click", function () {
        salvarFotoDaConta(email, "");
        mostrarFotoPerfil();
        document.querySelector(".btn-editar-foto").focus();
    });

    mostrarFotoPerfil();

    // ----- Resumo e lista -----
    const candidaturas = lerCandidaturas(email)
        .filter(function (item) { return buscarVaga(item.vaga); })   // ignora vaga que não existe mais
        .sort(function (a, b) { return b.data.localeCompare(a.data); });

    document.querySelector('[data-resumo="enviada"]').textContent = candidaturas.length;

    const lista = paginaPerfil.querySelector(".lista-candidaturas-perfil");
    const botaoVerTodas = paginaPerfil.querySelector(".btn-ver-candidaturas");
    const habilidadesPessoa = habilidadesDoCurriculo(email);

    candidaturas.forEach(function (candidatura, indice) {
        const card = montarCardCandidatura(candidatura, buscarVaga(candidatura.vaga), habilidadesPessoa);
        card.hidden = indice >= LIMITE_CANDIDATURAS_PERFIL;
        lista.appendChild(card);
    });

    paginaPerfil.querySelector(".sem-candidaturas").hidden = candidaturas.length > 0;
    botaoVerTodas.hidden = candidaturas.length <= LIMITE_CANDIDATURAS_PERFIL;

    botaoVerTodas.addEventListener("click", function () {
        const escondidos = lista.querySelectorAll(".card-candidatura-perfil[hidden]");
        escondidos.forEach(function (card) {
            card.hidden = false;
        });
        botaoVerTodas.hidden = true;
        // leva o foco para o primeiro card que apareceu agora
        if (escondidos[0]) {
            const titulo = escondidos[0].querySelector("h3");
            titulo.tabIndex = -1;
            titulo.focus();
        }
    });
}


/* ========== CURRÍCULO: etapas, salvamento e currículo pronto ==========
   Página curriculo.html (body.pagina-curriculo).

   Como funciona:
   1. O formulário tem 7 etapas (<section data-etapa="1..7">).
      Só uma aparece por vez; as outras ficam com "hidden".
   2. "Próximo passo" valida SÓ os campos da etapa atual
      (checkValidity) antes de avançar.
   3. Tudo o que a pessoa digita é salvo no localStorage
      (chave "pp_curriculo") a cada alteração. Se ela sair e
      voltar, o formulário é preenchido de novo.
   4. "Finalizar currículo" monta a tela "Currículo pronto"
      com esses dados (sempre com textContent = seguro).
   ===================================================================== */

const formCurriculo = document.querySelector(".form-curriculo");

if (formCurriculo) {
    const TOTAL_ETAPAS = 7;

    const telaCriar = document.querySelector(".criar-curriculo");
    const telaPronto = document.querySelector(".curriculo-pronto");
    const etapas = formCurriculo.querySelectorAll(".etapa-cv");
    const botoesMenu = document.querySelectorAll(".passo-cv");
    const botaoVoltar = formCurriculo.querySelector(".btn-voltar-cv");
    const botaoProximo = formCurriculo.querySelector(".btn-proximo-cv");
    const dicaTitulo = document.querySelector(".dica-titulo");
    const dicaTexto = document.querySelector(".dica-texto");

    const campoFoto = document.getElementById("cv-foto");
    const areaFoto = document.querySelector(".area-foto");
    const checkSemExperiencia = document.getElementById("cv-sem-experiencia");
    const checkOutra = document.getElementById("cv-outra-check");
    const campoOutra = document.getElementById("cv-outra-habilidade");

    const ICONES = "../img/icones/curriculo/";

    let etapaAtual = 1;
    let maiorEtapaLiberada = 1;   // etapa mais avançada que a pessoa já abriu
    let fotoBase64 = "";          // foto reduzida, guardada como texto

    /* ----- Ler e salvar no localStorage ----- */

    // a página é protegida (protecao.js), então sempre há sessão aqui
    const emailConta = sessaoAtual ? sessaoAtual.email : "sem-conta";

    function lerCurriculo() {
        return lerCurriculoDaConta(emailConta);
    }

    // valores de um grupo repetível (cursos ou idiomas) -> lista de objetos
    function lerGrupos(nomeGrupo) {
        const lista = [];
        formCurriculo.querySelectorAll('[data-grupo="' + nomeGrupo + '"]').forEach(function (grupo) {
            const item = {};
            grupo.querySelectorAll("input, select").forEach(function (campo) {
                item[campo.name] = campo.value.trim();
            });
            lista.push(item);
        });
        return lista;
    }

    function marcados(nome) {
        return Array.from(formCurriculo.querySelectorAll('input[name="' + nome + '"]:checked'))
            .map(function (caixa) { return caixa.value; });
    }

    function valor(id) {
        return document.getElementById(id).value.trim();
    }

    function coletarDados() {
        return {
            nome: valor("cv-nome"),
            email: valor("cv-email"),
            telefone: valor("cv-telefone"),
            cidade: valor("cv-cidade"),
            idade: valor("cv-idade"),
            foto: fotoBase64,
            objetivo: valor("cv-objetivo"),
            areas: marcados("areas"),
            instituicao: valor("cv-instituicao"),
            curso: valor("cv-curso"),
            escolaridade: valor("cv-escolaridade"),
            situacao: valor("cv-situacao"),
            anoInicio: valor("cv-ano-inicio"),
            anoConclusao: valor("cv-ano-conclusao"),
            semExperiencia: checkSemExperiencia.checked,
            empresa: valor("cv-empresa"),
            cargo: valor("cv-cargo"),
            inicioMes: camposPeriodo[0].value,
            inicioAno: camposPeriodo[1].value,
            fimMes: camposPeriodo[2].value,
            fimAno: camposPeriodo[3].value,
            trabalhoAtual: checkTrabalhoAtual.checked,
            periodo: textoPeriodo(),         // pronto para o currículo final: "Mar/2024 a Dez/2024"
            atividades: valor("cv-atividades"),
            cursos: lerGrupos("curso"),
            habilidades: marcados("habilidades"),
            outraMarcada: checkOutra.checked,
            outraHabilidade: valor("cv-outra-habilidade"),
            idiomas: lerGrupos("idioma"),
            etapa: etapaAtual,
            maiorEtapa: maiorEtapaLiberada,
            concluido: !telaPronto.hidden
        };
    }

    function salvarCurriculo() {
        try {
            const dados = coletarDados();
            delete dados.foto;          // a foto fica em "pp_fotos" (é a mesma do perfil)
            salvarCurriculoDaConta(emailConta, dados);
        } catch (erro) {
            // ex.: armazenamento cheio (foto grande). O formulário continua funcionando.
            console.warn("Não foi possível salvar o currículo:", erro);
        }
    }

    /* ----- Grupos repetíveis: "Adicionar outro curso / idioma" ----- */

    let contadorGrupos = 0;

    function adicionarGrupo(nomeGrupo) {
        const grupos = formCurriculo.querySelectorAll('[data-grupo="' + nomeGrupo + '"]');
        const modelo = grupos[0];
        const novo = modelo.cloneNode(true);
        contadorGrupos++;

        // ids precisam ser únicos: cv-idioma -> cv-idioma-2 (e o label acompanha)
        novo.querySelectorAll(".campo-cv").forEach(function (campo) {
            const entrada = campo.querySelector("input, select");
            const rotulo = campo.querySelector("label");
            const novoId = entrada.id.replace(/-\d+$/, "") + "-" + (contadorGrupos + 1);
            entrada.id = novoId;
            entrada.value = "";
            rotulo.htmlFor = novoId;
            rotulo.removeAttribute("id");
        });

        // o clone copiou o botão/lista da lista personalizada: monta de novo para o select novo
        novo.querySelectorAll("select").forEach(function (select) {
            delete select.dataset.personalizado;
            melhorarSelect(select);
        });

        const remover = document.createElement("button");
        remover.type = "button";
        remover.className = "btn-remover-grupo";
        remover.textContent = nomeGrupo === "curso" ? "Remover este curso" : "Remover este idioma";
        remover.addEventListener("click", function () {
            novo.remove();
            salvarCurriculo();
        });
        novo.appendChild(remover);

        grupos[grupos.length - 1].after(novo);
        return novo;
    }

    formCurriculo.querySelectorAll(".btn-adicionar-cv").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const novo = adicionarGrupo(botao.dataset.adicionar);
            novo.querySelector("input, select").focus();
            salvarCurriculo();
        });
    });

    /* ----- Regras entre campos ----- */

    // "Ainda não tenho experiência": desliga (e deixa de exigir) os campos da etapa 4
    const camposPeriodo = ["cv-inicio-mes", "cv-inicio-ano", "cv-fim-mes", "cv-fim-ano"].map(function (id) {
        return document.getElementById(id);
    });
    const checkTrabalhoAtual = document.getElementById("cv-trabalho-atual");

    function aplicarSemExperiencia() {
        const sem = checkSemExperiencia.checked;
        ["cv-empresa", "cv-cargo", "cv-atividades", "cv-inicio-mes", "cv-inicio-ano", "cv-trabalho-atual"].forEach(function (id) {
            document.getElementById(id).disabled = sem;
        });
        aplicarTrabalhoAtual();
    }

    // "Ainda trabalho aqui": o fim do período deixa de existir
    function aplicarTrabalhoAtual() {
        const semFim = checkSemExperiencia.checked || checkTrabalhoAtual.checked;
        camposPeriodo[2].disabled = semFim;
        camposPeriodo[3].disabled = semFim;
        validarPeriodo();
    }

    // O fim não pode ser antes do início (compara "2024-03" com "2023-12" como texto)
    function validarPeriodo() {
        const inicio = camposPeriodo[1].value + "-" + camposPeriodo[0].value;
        const fim = camposPeriodo[3].value + "-" + camposPeriodo[2].value;
        const completos = camposPeriodo.every(function (campo) { return campo.value; });
        const invertido = !camposPeriodo[3].disabled && completos && fim < inicio;
        camposPeriodo[3].setCustomValidity(invertido ? "O fim precisa ser depois do início." : "");
    }

    // "03" + "2024" -> "Mar/2024"
    function textoMesAno(mes, ano) {
        const nomes = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
        return mes && ano ? nomes[Number(mes) - 1] + "/" + ano : "";
    }

    function textoPeriodo() {
        const inicio = textoMesAno(camposPeriodo[0].value, camposPeriodo[1].value);
        if (!inicio) {
            return "";
        }
        if (checkTrabalhoAtual.checked) {
            return inicio + " até o momento";
        }
        const fim = textoMesAno(camposPeriodo[2].value, camposPeriodo[3].value);
        return fim ? inicio + " a " + fim : inicio;
    }

    camposPeriodo.forEach(function (campo) {
        campo.addEventListener("change", validarPeriodo);
    });
    checkTrabalhoAtual.addEventListener("change", aplicarTrabalhoAtual);

    // "Outra:" liga o campo de texto e passa a exigir que ele seja preenchido
    function aplicarOutraHabilidade() {
        campoOutra.disabled = !checkOutra.checked;
        campoOutra.required = checkOutra.checked;
    }

    checkSemExperiencia.addEventListener("change", aplicarSemExperiencia);
    checkOutra.addEventListener("change", function () {
        aplicarOutraHabilidade();
        if (checkOutra.checked) {
            campoOutra.focus();
        }
    });

    // Telefone: máscara (11) 98765-4321 enquanto digita
    document.getElementById("cv-telefone").addEventListener("input", function (evento) {
        const numeros = evento.target.value.replace(/\D/g, "").slice(0, 11);
        let texto = numeros;
        if (numeros.length > 2) {
            texto = "(" + numeros.slice(0, 2) + ") " + numeros.slice(2);
        }
        if (numeros.length > 7) {
            const meio = numeros.length === 11 ? 7 : 6;
            texto = "(" + numeros.slice(0, 2) + ") " + numeros.slice(2, meio) + "-" + numeros.slice(meio);
        }
        evento.target.value = texto;
    });

    /* ----- Foto: clique ou arraste, reduzida para caber no localStorage ----- */

    function mostrarFoto(base64) {
        fotoBase64 = base64;
        areaFoto.classList.toggle("com-foto", Boolean(base64));
        areaFoto.style.backgroundImage = base64 ? 'url("' + base64 + '")' : "";
    }

    // mesma foto do perfil e do cabeçalho (salva por conta)
    function carregarFoto(arquivo) {
        prepararFoto(arquivo, function (foto) {
            try {
                salvarFotoDaConta(emailConta, foto);
            } catch (erro) {
                console.warn("Não foi possível salvar a foto:", erro);
            }
            mostrarFoto(foto);
            aplicarFotoNoCabecalho();
            atualizarPrevia();
        });
    }

    campoFoto.addEventListener("change", function () {
        carregarFoto(campoFoto.files[0]);
    });

    areaFoto.addEventListener("dragover", function (evento) {
        evento.preventDefault();   // sem isso o navegador abre a imagem
        areaFoto.classList.add("arrastando");
    });

    areaFoto.addEventListener("dragleave", function () {
        areaFoto.classList.remove("arrastando");
    });

    areaFoto.addEventListener("drop", function (evento) {
        evento.preventDefault();
        areaFoto.classList.remove("arrastando");
        carregarFoto(evento.dataTransfer.files[0]);
    });

    /* ----- Prévia ao vivo (etapa 1) -----
       Mostra, enquanto a pessoa digita, como o currículo vai ficar.
       Seções ainda vazias mostram em qual etapa preencher. */

    const previa = document.querySelector(".previa-cv");

    function atualizarPrevia() {
        if (!previa) {
            return;
        }
        const d = coletarDados();

        function mostrar(chave, texto, vazio) {
            const elemento = previa.querySelector('[data-previa="' + chave + '"]');
            elemento.textContent = texto || vazio;
            elemento.classList.toggle("vazio-previa", !texto);
        }

        mostrar("nome", d.nome, "Seu nome");
        ["telefone", "email", "cidade"].forEach(function (chave) {
            mostrar(chave, d[chave], "");
            previa.querySelector('[data-previa-item="' + chave + '"]').hidden = !d[chave];
        });

        mostrar("objetivo", d.objetivo, "Preencha na etapa 2");
        mostrar("formacao", [d.escolaridade, d.situacao].filter(Boolean).join(" - "), "Preencha na etapa 3");

        const habilidades = d.habilidades.slice();
        if (d.outraMarcada && d.outraHabilidade) {
            habilidades.push(d.outraHabilidade);
        }
        mostrar("habilidades", habilidades.join(", "), "Escolha na etapa 6");

        mostrar("idiomas", d.idiomas
            .filter(function (item) { return item.idioma; })
            .map(function (item) { return item.idioma + (item.nivel ? " (" + item.nivel + ")" : ""); })
            .join(", "), "Adicione na etapa 7");

        const foto = previa.querySelector(".foto-previa-img");
        foto.src = fotoBase64 || ICONES + "icone-pessoa.svg";
        foto.classList.toggle("foto-usuario", Boolean(fotoBase64));
    }

    formCurriculo.addEventListener("input", atualizarPrevia);
    formCurriculo.addEventListener("change", atualizarPrevia);


    /* ----- Troca de etapa ----- */

    // Uma dica por etapa (as das etapas 1 e 2 são as do Figma)
    const DICAS = {
        1: ["Sem experiência?", "Não se preocupe! Preencha mesmo assim, destacando seus cursos e habilidades"],
        2: ["Dica!", "Seja claro e direto sobre seus objetivos na carreira"],
        3: ["Dica!", "Ainda está estudando? Coloque mesmo assim e marque \"Em andamento\"."],
        4: ["Dica!", "Bicos, trabalho voluntário e projetos da escola também contam como experiência."],
        5: ["Dica!", "Cursos online gratuitos valem, principalmente os que dão certificado."],
        6: ["Dica!", "Escolha as habilidades que você consegue mostrar com um exemplo na entrevista."],
        7: ["Dica!", "Seja sincero no nível: é comum a empresa testar o idioma na entrevista."]
    };
    const DICA_PADRAO = DICAS[2];

    function mostrarEtapa(numero, focar) {
        etapaAtual = numero;
        maiorEtapaLiberada = Math.max(maiorEtapaLiberada, numero);

        etapas.forEach(function (etapa) {
            etapa.hidden = Number(etapa.dataset.etapa) !== numero;
        });

        botoesMenu.forEach(function (botao) {
            const alvo = Number(botao.dataset.irEtapa);
            const ativo = alvo === numero;
            botao.classList.toggle("ativo", ativo);
            if (ativo) {
                botao.setAttribute("aria-current", "step");
                // celular: o menu vira uma faixa com rolagem lateral; centraliza a etapa ativa
                const faixa = botao.closest(".menu-etapas");
                if (faixa.scrollWidth > faixa.clientWidth) {
                    const item = botao.parentElement;
                    faixa.scrollLeft = item.offsetLeft - (faixa.clientWidth - item.offsetWidth) / 2;
                }
            } else {
                botao.removeAttribute("aria-current");
            }
        });

        const dica = DICAS[numero] || DICA_PADRAO;
        dicaTitulo.textContent = dica[0];
        dicaTexto.textContent = dica[1];

        botaoVoltar.hidden = numero === 1;

        const ultima = numero === TOTAL_ETAPAS;
        botaoProximo.classList.toggle("finalizar", ultima);
        botaoProximo.textContent = ultima ? "Finalizar currículo " : "Próximo passo ";
        const icone = document.createElement("img");
        icone.src = ICONES + (ultima ? "icone-enviar.svg" : "icone-seta.svg");
        icone.alt = "";
        botaoProximo.appendChild(icone);

        formCurriculo.dataset.etapaAtual = numero;
        formCurriculo.classList.remove("tentou-avancar");

        if (focar) {
            // leva o foco ao título da etapa (leitor de tela anuncia a mudança)
            const titulo = formCurriculo.querySelector('[data-etapa="' + numero + '"] h2');
            titulo.tabIndex = -1;
            titulo.focus({ preventScroll: true });
            telaCriar.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    // true se todos os campos obrigatórios da etapa estão ok
    function etapaValida(numero) {
        const etapa = formCurriculo.querySelector('[data-etapa="' + numero + '"]');
        return Array.from(etapa.querySelectorAll("input, select, textarea"))
            .every(function (campo) { return campo.checkValidity(); });
    }

    function avisarErro(numero) {
        formCurriculo.classList.add("tentou-avancar");
        const etapa = formCurriculo.querySelector('[data-etapa="' + numero + '"]');
        const invalido = Array.from(etapa.querySelectorAll("input, select, textarea"))
            .find(function (campo) { return !campo.checkValidity(); });
        if (!invalido) {
            return;
        }
        const listaPersonalizada = invalido.closest(".lista-personalizada");
        if (listaPersonalizada) {
            // select escondido: a mensagem aparece embaixo da lista (CSS usa data-erro)
            listaPersonalizada.dataset.erro = invalido.validity.customError
                ? invalido.validationMessage
                : "Selecione uma opção.";
            listaPersonalizada.querySelector(".lp-botao").focus();
        } else {
            invalido.reportValidity();   // balão nativo do navegador explicando o erro
        }
    }

    botoesMenu.forEach(function (botao) {
        botao.addEventListener("click", function () {
            const alvo = Number(botao.dataset.irEtapa);

            // para pular para frente pelo menu, as etapas do caminho precisam estar completas;
            // se alguma não estiver, a pessoa é levada até ela
            for (let numero = 1; numero < alvo; numero++) {
                if (!etapaValida(numero)) {
                    if (numero !== etapaAtual) {
                        mostrarEtapa(numero, true);
                    }
                    avisarErro(numero);
                    return;
                }
            }
            mostrarEtapa(alvo, true);
            salvarCurriculo();
        });
    });

    botaoVoltar.addEventListener("click", function () {
        mostrarEtapa(etapaAtual - 1, true);
        salvarCurriculo();
    });

    // "Próximo passo" é o botão submit: Enter num campo também avança
    formCurriculo.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!etapaValida(etapaAtual)) {
            avisarErro(etapaAtual);
            return;
        }

        if (etapaAtual < TOTAL_ETAPAS) {
            mostrarEtapa(etapaAtual + 1, true);
            salvarCurriculo();
            return;
        }

        // última etapa: confere todas (alguém pode ter apagado algo voltando pelo menu)
        for (let numero = 1; numero <= TOTAL_ETAPAS; numero++) {
            if (!etapaValida(numero)) {
                mostrarEtapa(numero, true);
                avisarErro(numero);
                return;
            }
        }

        mostrarPronto(true);
    });

    formCurriculo.addEventListener("input", salvarCurriculo);
    formCurriculo.addEventListener("change", salvarCurriculo);

    /* ----- Tela "Currículo pronto" ----- */

    function criarParagrafo(texto) {
        const p = document.createElement("p");
        p.textContent = texto;
        return p;
    }

    function preencherLista(nome, itens) {
        const lista = telaPronto.querySelector('[data-cv-lista="' + nome + '"]');
        lista.replaceChildren();
        itens.forEach(function (texto) {
            const li = document.createElement("li");
            li.textContent = texto;
            lista.appendChild(li);
        });
    }

    function preencherSecao(classe, paragrafos) {
        const caixa = telaPronto.querySelector("." + classe);
        caixa.replaceChildren();
        paragrafos.filter(Boolean).forEach(function (texto) {
            caixa.appendChild(criarParagrafo(texto));
        });
    }

    function montarPronto() {
        const d = coletarDados();

        telaPronto.querySelectorAll("[data-cv]").forEach(function (elemento) {
            elemento.textContent = d[elemento.dataset.cv] || "";
        });

        // contato sem telefone: esconde a linha em vez de deixar vazia
        telaPronto.querySelector('[data-cv="telefone"]').parentElement.hidden = !d.telefone;

        const foto = telaPronto.querySelector(".foto-pronto-img");
        if (d.foto) {
            foto.src = d.foto;
            foto.alt = "Foto de " + d.nome;
            foto.classList.add("foto-usuario");
        } else {
            foto.src = ICONES + "icone-pessoa.svg";
            foto.alt = "";
            foto.classList.remove("foto-usuario");
        }

        const habilidades = d.habilidades.slice();
        if (d.outraMarcada && d.outraHabilidade) {
            habilidades.push(d.outraHabilidade);
        }
        preencherLista("habilidades", habilidades);

        preencherLista("idiomas", d.idiomas
            .filter(function (item) { return item.idioma; })
            .map(function (item) { return item.idioma + (item.nivel ? " (" + item.nivel + ")" : ""); }));

        preencherSecao("conteudo-objetivo", [
            d.objetivo,
            d.areas.length ? "Áreas de interesse: " + d.areas.join(", ") : ""
        ]);

        preencherSecao("conteudo-formacao", [
            // "Ensino Médio - Etec Itaquera" (sem repetir quando curso = escolaridade)
            (d.curso.toLowerCase() === d.escolaridade.toLowerCase() ? d.curso : d.escolaridade + " - " + d.curso) + " - " + d.instituicao,
            d.situacao + " (" + d.anoInicio + " a " + d.anoConclusao + ")"
        ]);

        preencherSecao("conteudo-experiencia", d.semExperiencia
            ? ["Sem experiência"]
            : [d.cargo + " - " + d.empresa, d.periodo, d.atividades]);

        preencherSecao("conteudo-cursos", d.cursos
            .filter(function (item) { return item["curso-nome"]; })
            .map(function (item) {
                const detalhes = [item["curso-instituicao"], item["curso-carga"], item["curso-ano"]].filter(Boolean);
                return item["curso-nome"] + (detalhes.length ? " - " + detalhes.join(" - ") : "");
            }));
    }

    function mostrarPronto(focar) {
        montarPronto();
        telaCriar.hidden = true;
        telaPronto.hidden = false;
        salvarCurriculo();
        prepararPdfEmSegundoPlano();

        if (focar) {
            const titulo = telaPronto.querySelector("h1");
            titulo.tabIndex = -1;
            titulo.focus({ preventScroll: true });
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

    telaPronto.querySelector(".btn-editar").addEventListener("click", function () {
        telaPronto.hidden = true;
        telaCriar.hidden = false;
        mostrarEtapa(1, true);
        salvarCurriculo();
    });

    // PDF: a janela de impressão tem "Salvar como PDF"; o CSS (@media print) mostra só a folha
    telaPronto.querySelector(".btn-baixar").addEventListener("click", function () {
        window.print();
    });

    /* ----- PDF de verdade para compartilhar -----
       O botão "Baixar" usa a impressão do navegador. Para
       compartilhar é preciso um ARQUIVO, então montamos o PDF:
       a folha é copiada para um iframe invisível de 1280px
       (layout de computador + regras de impressão do arquivo
       curriculo-pdf.css) e a biblioteca html2pdf.js a fotografa
       em A4. O PDF fica guardado até o currículo mudar. */

    let pdfPronto = null;       // { chave, blob }
    let pdfGerando = null;      // Promise em andamento

    // a "chave" muda sempre que o conteúdo da folha muda
    function chaveDaFolha() {
        return telaPronto.querySelector(".folha-cv").innerHTML;
    }

    function nomeDoArquivoPdf() {
        const nome = (coletarDados().nome || "curriculo")
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        return "curriculo-" + (nome || "primeiro-passo") + ".pdf";
    }

    // abre a página auxiliar curriculo-pdf.html num iframe invisível de 1280px
    // (layout de computador, mesmo no celular) e pede o PDF para ela
    function gerarPdfCurriculo() {
        const chave = chaveDaFolha();
        if (pdfPronto && pdfPronto.chave === chave) {
            return Promise.resolve(pdfPronto.blob);
        }
        if (pdfGerando) {
            return pdfGerando;
        }

        const htmlDaFolha = telaPronto.querySelector(".folha-cv").outerHTML;

        pdfGerando = new Promise(function (resolver, rejeitar) {
            const iframe = document.createElement("iframe");
            iframe.setAttribute("aria-hidden", "true");
            iframe.tabIndex = -1;
            iframe.style.cssText = "position:fixed;left:-20000px;top:0;width:1280px;height:1200px;border:0;";

            const terminar = function (erro, blob) {
                clearTimeout(tempoLimite);
                iframe.remove();
                pdfGerando = null;
                if (erro) {
                    rejeitar(erro);
                    return;
                }
                pdfPronto = { chave: chave, blob: blob };
                resolver(blob);
            };

            const tempoLimite = setTimeout(function () {
                terminar(new Error("tempo esgotado ao gerar o PDF"));
            }, 30000);

            iframe.addEventListener("load", function () {
                const janela = iframe.contentWindow;
                if (!janela || typeof janela.gerarPdf !== "function") {
                    terminar(new Error("página do PDF não carregou"));
                    return;
                }
                janela.gerarPdf(htmlDaFolha)
                    .then(function (blob) { terminar(null, blob); })
                    .catch(function (erro) { terminar(erro); });
            });

            iframe.src = "curriculo-pdf.html";
            document.body.appendChild(iframe);
        });

        return pdfGerando;
    }

    // prepara o PDF em segundo plano assim que a tela "pronto" aparece:
    // no clique ele já existe, e o celular aceita abrir o menu de compartilhar
    function prepararPdfEmSegundoPlano() {
        setTimeout(function () {
            if (!telaPronto.hidden) {
                gerarPdfCurriculo().catch(function () { /* tenta de novo no clique */ });
            }
        }, 800);
    }

    function baixarArquivo(blob, nomeArquivo) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = nomeArquivo;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    }

    const botaoCompartilhar = telaPronto.querySelector(".btn-compartilhar");

    const avisarCompartilhar = function (titulo, texto) {
        abrirModalAviso({
            etiqueta: "Compartilhar currículo",
            titulo: titulo,
            texto: texto,
            textoBotao: "Voltar ao currículo"
        });
    };

    botaoCompartilhar.addEventListener("click", function () {
        const jaPronto = pdfPronto && pdfPronto.chave === chaveDaFolha();

        botaoCompartilhar.setAttribute("aria-busy", "true");
        botaoCompartilhar.disabled = true;

        gerarPdfCurriculo()
            .then(function (blob) {
                const nomeArquivo = nomeDoArquivoPdf();
                const arquivo = new File([blob], nomeArquivo, { type: "application/pdf" });
                const podeCompartilhar = navigator.canShare && navigator.canShare({ files: [arquivo] });

                if (podeCompartilhar) {
                    return navigator.share({ files: [arquivo], title: "Meu currículo" })
                        .catch(function (erro) {
                            if (erro && erro.name === "AbortError") {
                                return;   // a pessoa fechou o menu
                            }
                            if (!jaPronto) {
                                // o PDF demorou e o celular "esqueceu" o toque: agora ele está pronto
                                avisarCompartilhar("Seu PDF está pronto", "Toque em \"Compartilhar currículo\" de novo para enviar o arquivo.");
                                return;
                            }
                            baixarArquivo(blob, nomeArquivo);
                            avisarCompartilhar("PDF baixado", "Não foi possível abrir o menu de compartilhar. O arquivo " + nomeArquivo + " foi baixado: é só anexar na conversa ou no e-mail.");
                        });
                }

                // navegador sem compartilhamento de arquivos (ex.: alguns computadores)
                baixarArquivo(blob, nomeArquivo);
                avisarCompartilhar("PDF baixado", "Seu navegador não compartilha arquivos direto. O currículo foi baixado como " + nomeArquivo + ": é só anexar no WhatsApp, no e-mail ou no site da vaga.");
            })
            .catch(function () {
                avisarCompartilhar("Não foi possível gerar o PDF", "Verifique sua conexão e tente de novo. Se preferir, use \"Baixar currículo (PDF)\".");
            })
            .finally(function () {
                botaoCompartilhar.removeAttribute("aria-busy");
                botaoCompartilhar.disabled = false;
            });
    });

    /* ----- Ao abrir a página: devolve o que estava salvo ----- */

    function restaurar(d) {
        const simples = {
            "cv-nome": d.nome, "cv-email": d.email, "cv-telefone": d.telefone,
            "cv-cidade": d.cidade, "cv-idade": d.idade, "cv-objetivo": d.objetivo,
            "cv-instituicao": d.instituicao, "cv-curso": d.curso,
            "cv-escolaridade": d.escolaridade, "cv-situacao": d.situacao,
            "cv-ano-inicio": d.anoInicio, "cv-ano-conclusao": d.anoConclusao,
            "cv-empresa": d.empresa, "cv-cargo": d.cargo,
            "cv-inicio-mes": d.inicioMes, "cv-inicio-ano": d.inicioAno,
            "cv-fim-mes": d.fimMes, "cv-fim-ano": d.fimAno,
            "cv-atividades": d.atividades, "cv-outra-habilidade": d.outraHabilidade
        };
        Object.keys(simples).forEach(function (id) {
            document.getElementById(id).value = simples[id] || "";
        });

        formCurriculo.querySelectorAll('input[name="areas"], input[name="habilidades"]').forEach(function (caixa) {
            const lista = caixa.name === "areas" ? d.areas : d.habilidades;
            caixa.checked = (lista || []).includes(caixa.value);
        });

        checkSemExperiencia.checked = Boolean(d.semExperiencia);
        checkTrabalhoAtual.checked = Boolean(d.trabalhoAtual);
        checkOutra.checked = Boolean(d.outraMarcada);

        ["curso", "idioma"].forEach(function (nomeGrupo) {
            const itens = d[nomeGrupo === "curso" ? "cursos" : "idiomas"] || [];
            itens.forEach(function (item, indice) {
                const grupo = indice === 0
                    ? formCurriculo.querySelector('[data-grupo="' + nomeGrupo + '"]')
                    : adicionarGrupo(nomeGrupo);
                grupo.querySelectorAll("input, select").forEach(function (campo) {
                    campo.value = item[campo.name] || "";
                });
            });
        });

        maiorEtapaLiberada = d.maiorEtapa || 1;
        etapaAtual = d.etapa || 1;
    }

    const salvo = lerCurriculo();
    if (salvo) {
        restaurar(salvo);
    } else if (sessaoAtual) {
        // primeira vez: já preenche nome e e-mail de quem está logado
        document.getElementById("cv-nome").value = sessaoAtual.nome || "";
        document.getElementById("cv-email").value = sessaoAtual.email || "";
    }

    mostrarFoto(lerFotoDaConta(emailConta));
    aplicarSemExperiencia();
    aplicarOutraHabilidade();
    atualizarListasPersonalizadas(formCurriculo);   // os selects receberam valores pelo código
    atualizarPrevia();
    mostrarEtapa(etapaAtual, false);

    if (salvo && salvo.concluido) {
        mostrarPronto(false);
    }
}
