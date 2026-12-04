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
         linkSecundario: { texto: "...", href: "..." }  // opcional: 2º botão ao lado
     });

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
            window.location.href = "portal-de-vagas.html";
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
        window.location.href = destino;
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

    // ----- Pop-up de detalhes -----
    const modalVaga = document.querySelector(".modal-vaga");
    const botaoVoltarVagas = modalVaga.querySelector(".btn-modal-vaga-voltar");
    let botaoQueAbriu = null;

    function fecharModalVaga() {
        modalVaga.hidden = true;
        if (botaoQueAbriu) {
            botaoQueAbriu.focus();
        }
    }

    gradeVagas.addEventListener("click", function (evento) {
        // delegação: um único "ouvinte" na grade serve para os 12 botões
        const botao = evento.target.closest(".btn-ver-detalhes");
        if (!botao) {
            return;
        }

        const card = botao.closest(".card-vaga-portal");
        // innerText respeita o <br>: "Jovem Aprendiz (Administrativo)"
        modalVaga.querySelector("h2").textContent = card.querySelector("h3").innerText.replace(/\n/g, " ");
        modalVaga.querySelector(".modal-vaga-cidade").textContent = card.querySelector(".cidade-vaga").textContent;
        modalVaga.querySelector(".modal-vaga-horas").textContent = "Carga horária: " + card.querySelector(".horas-vaga").textContent.trim();

        botaoQueAbriu = botao;
        modalVaga.hidden = false;
        botaoVoltarVagas.focus();
    });

    botaoVoltarVagas.addEventListener("click", fecharModalVaga);

    modalVaga.addEventListener("click", function (evento) {
        if (evento.target === modalVaga) {
            fecharModalVaga();
        }
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && !modalVaga.hidden) {
            fecharModalVaga();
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
    const CHAVE_CURRICULO = "pp_curriculo";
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

    function lerCurriculo() {
        try {
            return JSON.parse(localStorage.getItem(CHAVE_CURRICULO)) || null;
        } catch (erro) {
            return null;
        }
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
            periodo: valor("cv-periodo"),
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
            localStorage.setItem(CHAVE_CURRICULO, JSON.stringify(coletarDados()));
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
    function aplicarSemExperiencia() {
        ["cv-empresa", "cv-cargo", "cv-periodo", "cv-atividades"].forEach(function (id) {
            const campo = document.getElementById(id);
            campo.disabled = checkSemExperiencia.checked;
        });
    }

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

    function carregarFoto(arquivo) {
        if (!arquivo || !arquivo.type.startsWith("image/")) {
            return;
        }

        const leitor = new FileReader();
        leitor.onload = function () {
            const imagem = new Image();
            imagem.onload = function () {
                // reduz para no máximo 300px: foto de celular tem vários MB
                const lado = 300;
                const escala = Math.min(1, lado / Math.max(imagem.width, imagem.height));
                const tela = document.createElement("canvas");
                tela.width = Math.round(imagem.width * escala);
                tela.height = Math.round(imagem.height * escala);
                tela.getContext("2d").drawImage(imagem, 0, 0, tela.width, tela.height);
                mostrarFoto(tela.toDataURL("image/jpeg", 0.85));
                salvarCurriculo();
            };
            imagem.src = leitor.result;
        };
        leitor.readAsDataURL(arquivo);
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

    /* ----- Troca de etapa ----- */

    const DICAS = {
        1: ["Sem experiência?", "Não se preocupe! Preencha mesmo assim, destacando seus cursos e habilidades"]
    };
    const DICA_PADRAO = ["Dica!", "Seja claro e direto sobre seus objetivos na carreira"];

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
        if (invalido) {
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

    telaPronto.querySelector(".btn-compartilhar").addEventListener("click", function () {
        const d = coletarDados();
        const resumo = "Currículo de " + d.nome + " - " + d.email + (d.telefone ? " - " + d.telefone : "");

        // celular: abre o menu nativo de compartilhar
        if (navigator.share) {
            navigator.share({ title: "Meu currículo - Primeiro Passo", text: resumo })
                .catch(function () { /* pessoa cancelou: nada a fazer */ });
            return;
        }

        // computador: copia o resumo e avisa
        const avisar = function (titulo, texto) {
            abrirModalAviso({
                etiqueta: "Compartilhar currículo",
                titulo: titulo,
                texto: texto,
                textoBotao: "Voltar ao currículo"
            });
        };

        if (navigator.clipboard) {
            navigator.clipboard.writeText(resumo)
                .then(function () {
                    avisar("Resumo copiado", "Copiamos seus dados de contato. Para enviar o currículo completo, use \"Baixar currículo (PDF)\" e anexe o arquivo.");
                })
                .catch(function () {
                    avisar("Use o PDF para compartilhar", "Não foi possível copiar automaticamente. Use \"Baixar currículo (PDF)\" e envie o arquivo.");
                });
        } else {
            avisar("Use o PDF para compartilhar", "Use \"Baixar currículo (PDF)\" e envie o arquivo.");
        }
    });

    /* ----- Ao abrir a página: devolve o que estava salvo ----- */

    function restaurar(d) {
        const simples = {
            "cv-nome": d.nome, "cv-email": d.email, "cv-telefone": d.telefone,
            "cv-cidade": d.cidade, "cv-idade": d.idade, "cv-objetivo": d.objetivo,
            "cv-instituicao": d.instituicao, "cv-curso": d.curso,
            "cv-escolaridade": d.escolaridade, "cv-situacao": d.situacao,
            "cv-ano-inicio": d.anoInicio, "cv-ano-conclusao": d.anoConclusao,
            "cv-empresa": d.empresa, "cv-cargo": d.cargo, "cv-periodo": d.periodo,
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

        mostrarFoto(d.foto || "");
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

    aplicarSemExperiencia();
    aplicarOutraHabilidade();
    mostrarEtapa(etapaAtual, false);

    if (salvo && salvo.concluido) {
        mostrarPronto(false);
    }
}
