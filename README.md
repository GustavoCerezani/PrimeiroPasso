<p align="center">
  <img src="img/logo.png" alt="Logo do Primeiro Passo" width="260">
</p>

<h1 align="center">Primeiro Passo</h1>

<p align="center">
  Portal de primeiro emprego para jovens: vagas, cursos gratuitos, currículo online e tradução em Libras.
  <br>
  <strong><a href="https://primeiropasso-proa.github.io">primeiropasso-proa.github.io</a></strong>
</p>

---

## Sobre o projeto

O **Primeiro Passo** nasceu de uma pergunta simples: como ajudar quem ainda não tem experiência a conseguir a primeira oportunidade?

O portal reúne em um só lugar tudo que um jovem precisa para começar: encontrar vagas sem exigência de experiência, se capacitar com cursos gratuitos e montar um currículo profissional em poucos passos. Para as empresas, é um canal para encontrar novos talentos.

Projeto front-end desenvolvido no curso **PROA**, a partir de um protótipo criado pela equipe no Figma.

> **Projeto acadêmico.** Não há servidor nem banco de dados: contas, candidaturas e currículos ficam salvos apenas no navegador de quem usa (localStorage). As vagas e os cursos são fictícios.

## Funcionalidades

### Área pública
- **Home** com destaques e benefícios do portal
- **Vagas** com busca por cargo, cidade e área
- **Cursos** com filtro por categoria e prévia de cada curso
- **Para empresas**, com cadastro e login próprios
- **Fale conosco** com envio real de mensagem por e-mail (EmailJS) e confirmação automática para quem escreveu
- **Cadastro e login** de usuário e de empresa, com validação de campos e opção de **entrar com o Google**
- **Termos de Uso e Política de Privacidade**

### Área do usuário (após o login)
- **Portal de vagas** com detalhes de cada vaga e candidatura com **currículo em PDF** (arrastar e soltar) ou com o currículo montado no site
- **Currículo** em 7 etapas, com prévia ao vivo, e versão final pronta para **baixar em PDF (A4)**
- **Perfil** com foto, contadores e acompanhamento das candidaturas, incluindo a adequação ao perfil de cada vaga
- Páginas internas protegidas: quem não está logado é levado ao login e volta para onde estava

### Acessibilidade
- **Tradução para Libras** com o [VLibras](https://vlibras.gov.br), do governo federal, carregado só quando a pessoa clica no ícone
- Navegação completa pelo **teclado**, com foco visível
- Textos alternativos, `aria-label` e listas de seleção acessíveis
- Respeito à preferência do sistema por **menos animação**
- Layout **responsivo**: celular, tablet e computador

## Tecnologias

| Área | Tecnologia |
|---|---|
| Estrutura | HTML5 semântico |
| Estilo | CSS3 (Flexbox, Grid, media queries, View Transitions) |
| Comportamento | JavaScript puro, sem frameworks |
| Dados | `localStorage` e `sessionStorage` |
| E-mail | [EmailJS](https://www.emailjs.com) |
| Login social | [Google Identity Services](https://developers.google.com/identity/gsi/web) |
| Libras | [VLibras](https://vlibras.gov.br) |
| Ícones | SVG exportados do Figma e [Font Awesome](https://fontawesome.com) |
| Fontes | [Poppins](https://fonts.google.com/specimen/Poppins) e [Protest Riot](https://fonts.google.com/specimen/Protest+Riot) |
| Design | Figma |
| Hospedagem | GitHub Pages |

## Estrutura de pastas

```
├── index.html            # Home
├── pages/                # Demais páginas (públicas e internas)
├── css/
│   └── style.css         # Estilos de todo o site
├── js/
│   ├── script.js         # Comportamento das páginas
│   ├── dados-vagas.js    # Vagas fictícias do portal
│   ├── protecao.js       # Redireciona para o login nas páginas internas
│   ├── libras.js         # Integração com o VLibras
│   ├── config-email.js   # Chave e IDs públicos do EmailJS
│   └── config-google.js  # Client ID público do Google
├── emails/               # Modelos HTML dos e-mails do Fale conosco
└── img/                  # Fotos, ícones e mascote
```

## Como rodar no seu computador

1. Clone o repositório:
   ```bash
   git clone https://github.com/primeiropasso-proa/primeiropasso-proa.github.io.git
   ```
2. Abra a pasta no **VS Code**.
3. Instale a extensão **Live Server** e clique em **Go Live**.

Use o Live Server em vez de abrir o `index.html` direto no navegador. Pelo endereço `file://`, as animações entre páginas, o login com o Google e o VLibras não funcionam.

### Configurações externas (opcional)
- **EmailJS:** em `js/config-email.js` ficam a *Public Key*, o *Service ID* e o *Template ID*. Todos são públicos por natureza. Sem eles, o Fale conosco funciona em modo demonstração.
- **Google:** em `js/config-google.js` fica o *Client ID*. O endereço em que o site roda precisa estar cadastrado nas *Authorized JavaScript origins* do Google Cloud.

> Nunca coloque no código a **Private Key** do EmailJS nem o **Client Secret** do Google.

## Equipe

| Nome | Função |
|---|---|
| Gustavo Gomes Cerezani | Tech lead |
| _Nome_ | _Função_ |
| _Nome_ | _Função_ |

## Créditos

- Tradução em Libras: [VLibras](https://vlibras.gov.br), do Governo Federal
- Fotos dos cursos de Logística, Educação Financeira e Entrevista: [Pexels](https://www.pexels.com)
- Projeto desenvolvido no curso **PROA**

---

<p align="center">Feito com dedicação para quem está dando o primeiro passo.</p>
