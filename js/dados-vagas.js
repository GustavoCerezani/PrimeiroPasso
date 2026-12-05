/* ========== DADOS DAS VAGAS (protótipo) ==========
   Fonte única das 12 vagas do portal. O portal (pop-up de detalhes)
   e o perfil (candidaturas) leem daqui.

   ATENÇÃO: empresas, salários e textos são FICTÍCIOS, criados para a
   demonstração do projeto. Revise antes de apresentar.

   Cada vaga:
   - id: igual ao data-vaga do card em portal-de-vagas.html
   - habilidades: nomes iguais aos da etapa "Habilidades" do currículo
     (usados para calcular "Sua adequação" no perfil)
   - endereco: usado no link do Google Maps
   ================================================== */

const VAGAS_PORTAL = [
    {
        id: "auxiliar-de-loja",
        titulo: "Auxiliar de Loja",
        empresa: "Casa Bem Viver Utilidades",
        cidade: "São Paulo - SP",
        endereco: "Rua Vergueiro, Vila Mariana, São Paulo - SP",
        horas: "20h/semanal",
        contrato: "Meio período",
        salario: "R$ 900,00/mês",
        modelo: "Presencial",
        descricao: "Loja de utilidades domésticas procura auxiliar para apoiar a equipe de vendas no atendimento e na organização do salão. Ótima vaga para quem está buscando o primeiro emprego.",
        atividades: [
            "Repor e organizar produtos nas prateleiras",
            "Ajudar clientes a encontrar o que procuram",
            "Conferir preços e etiquetas",
            "Apoiar a equipe na abertura e no fechamento da loja"
        ],
        requisitos: [
            "Ensino médio completo ou cursando",
            "Gostar de lidar com pessoas",
            "Disponibilidade aos sábados"
        ],
        habilidades: ["Atendimento ao cliente", "Organização", "Proatividade", "Trabalho em equipe"],
        beneficios: ["Vale-transporte", "Vale-refeição", "Desconto em produtos da loja"]
    },
    {
        id: "jovem-aprendiz-administrativo",
        titulo: "Jovem Aprendiz (Administrativo)",
        empresa: "Grupo Horizonte Serviços",
        cidade: "Cotia - SP",
        endereco: "Granja Viana, Cotia - SP",
        horas: "30h/semanal",
        contrato: "Jovem Aprendiz",
        salario: "R$ 1.050,00/mês",
        modelo: "Presencial",
        descricao: "Programa de aprendizagem para quem quer começar na área administrativa. Você vai aprender na prática as rotinas de um escritório e fazer o curso teórico em uma instituição parceira.",
        atividades: [
            "Organizar e arquivar documentos",
            "Atualizar planilhas de controle",
            "Atender ligações e e-mails da equipe",
            "Apoiar o setor financeiro em tarefas simples"
        ],
        requisitos: [
            "Ter entre 14 e 22 anos",
            "Estar cursando ou ter concluído o ensino médio",
            "Conhecimento básico de computador"
        ],
        habilidades: ["Organização", "Informática", "Comunicação"],
        beneficios: ["Vale-transporte", "Vale-alimentação", "Curso de aprendizagem pago pela empresa"]
    },
    {
        id: "atendente",
        titulo: "Atendente",
        empresa: "Padaria Pão Dourado",
        cidade: "Osasco - SP",
        endereco: "Centro, Osasco - SP",
        horas: "24h/semanal",
        contrato: "Meio período",
        salario: "R$ 1.000,00/mês",
        modelo: "Presencial",
        descricao: "Padaria de bairro procura atendente simpático para o balcão. Turnos de 6 horas, 4 dias por semana, com escala combinada com a equipe.",
        atividades: [
            "Atender clientes no balcão",
            "Embalar produtos e organizar a vitrine",
            "Manter o espaço limpo e organizado"
        ],
        requisitos: [
            "Ensino fundamental completo",
            "Simpatia e boa comunicação",
            "Disponibilidade para escala aos fins de semana"
        ],
        habilidades: ["Atendimento ao cliente", "Comunicação", "Trabalho em equipe"],
        beneficios: ["Vale-transporte", "Café da manhã no local"]
    },
    {
        id: "auxiliar-logistico",
        titulo: "Auxiliar Logístico",
        empresa: "TransRota Distribuição",
        cidade: "Osasco - SP",
        endereco: "Jardim Piratininga, Osasco - SP",
        horas: "40h/semanal",
        contrato: "Efetivo (CLT)",
        salario: "R$ 1.750,00/mês",
        modelo: "Presencial",
        descricao: "Centro de distribuição contrata auxiliar para a separação e a conferência de pedidos. Não precisa de experiência: a empresa oferece treinamento.",
        atividades: [
            "Separar e conferir pedidos",
            "Embalar e etiquetar mercadorias",
            "Apoiar o carregamento dos caminhões",
            "Registrar entradas e saídas no sistema"
        ],
        requisitos: [
            "Ensino médio completo",
            "Atenção aos detalhes",
            "Disponibilidade para trabalhar em pé"
        ],
        habilidades: ["Organização", "Trabalho em equipe", "Proatividade", "Informática"],
        beneficios: ["Vale-transporte", "Refeição no local", "Plano de saúde", "Seguro de vida"]
    },
    {
        id: "operador-de-caixa",
        titulo: "Operador de caixa",
        empresa: "Supermercado Bairro Feliz",
        cidade: "São Paulo - SP",
        endereco: "Itaquera, São Paulo - SP",
        horas: "30h/semanal",
        contrato: "Meio período",
        salario: "R$ 1.300,00/mês",
        modelo: "Presencial",
        descricao: "Supermercado procura operador de caixa para turnos de 6 horas. Treinamento completo no sistema de caixa no primeiro mês.",
        atividades: [
            "Registrar compras e receber pagamentos",
            "Fechar o caixa no fim do turno",
            "Atender clientes com cordialidade"
        ],
        requisitos: [
            "Ensino médio completo ou cursando",
            "Facilidade com números",
            "Responsabilidade com valores"
        ],
        habilidades: ["Atendimento ao cliente", "Organização", "Resolução de problemas"],
        beneficios: ["Vale-transporte", "Vale-alimentação", "Cesta básica"]
    },
    {
        id: "auxiliar-administrativo",
        titulo: "Auxiliar Administrativo",
        empresa: "Contábil Nova Era",
        cidade: "Cotia - SP",
        endereco: "Centro, Cotia - SP",
        horas: "30h/semanal",
        contrato: "Estágio",
        salario: "R$ 1.200,00/mês (bolsa)",
        modelo: "Híbrido",
        descricao: "Escritório de contabilidade oferece estágio para estudantes de Administração ou Contabilidade. Dois dias por semana em casa.",
        atividades: [
            "Lançar notas fiscais no sistema",
            "Organizar documentos dos clientes",
            "Apoiar a equipe em relatórios mensais"
        ],
        requisitos: [
            "Estar cursando Administração, Contabilidade ou técnico na área",
            "Excel básico",
            "Organização com prazos"
        ],
        habilidades: ["Organização", "Informática", "Proatividade", "Resolução de problemas"],
        beneficios: ["Auxílio-transporte", "Recesso remunerado", "Horário flexível"]
    },
    {
        id: "assistente-de-marketing",
        titulo: "Assistente de Marketing",
        empresa: "Agência Ponto Criativo",
        cidade: "Barueri - SP",
        endereco: "Alphaville, Barueri - SP",
        horas: "40h/semanal",
        contrato: "Efetivo (CLT)",
        salario: "R$ 2.000,00/mês",
        modelo: "Híbrido",
        descricao: "Agência de marketing digital procura assistente para apoiar a criação de conteúdo e o acompanhamento das redes sociais dos clientes.",
        atividades: [
            "Ajudar a planejar posts para redes sociais",
            "Acompanhar comentários e mensagens",
            "Montar relatórios simples de resultados"
        ],
        requisitos: [
            "Ensino médio completo",
            "Familiaridade com redes sociais",
            "Boa escrita em português"
        ],
        habilidades: ["Criatividade", "Comunicação", "Informática", "Trabalho em equipe"],
        beneficios: ["Vale-transporte", "Vale-refeição", "Day off no aniversário"]
    },
    {
        id: "operador-de-telemarketing",
        titulo: "Operador de Telemarketing",
        empresa: "Conecta Contact Center",
        cidade: "Taboão da Serra - SP",
        endereco: "Centro, Taboão da Serra - SP",
        horas: "30h/semanal",
        contrato: "Efetivo (CLT)",
        salario: "R$ 1.450,00/mês",
        modelo: "Presencial",
        descricao: "Central de atendimento contrata operadores para atendimento receptivo (a pessoa liga para a gente). Primeira experiência é bem-vinda.",
        atividades: [
            "Atender ligações de clientes",
            "Registrar solicitações no sistema",
            "Encaminhar casos para outras equipes"
        ],
        requisitos: [
            "Ensino médio completo",
            "Boa dicção e paciência",
            "Conhecimento básico de computador"
        ],
        habilidades: ["Comunicação", "Atendimento ao cliente", "Resolução de problemas", "Informática"],
        beneficios: ["Vale-transporte", "Vale-refeição", "Plano odontológico"]
    },
    {
        id: "suporte-tecnico-junior",
        titulo: "Suporte Técnico Júnior",
        empresa: "NetPlus Soluções em TI",
        cidade: "Barueri - SP",
        endereco: "Alphaville, Barueri - SP",
        horas: "40h/semanal",
        contrato: "Efetivo (CLT)",
        salario: "R$ 2.200,00/mês",
        modelo: "Presencial",
        descricao: "Empresa de TI procura técnico júnior para atender chamados de clientes e ajudar a resolver problemas de computadores e redes.",
        atividades: [
            "Atender chamados por telefone e chat",
            "Instalar e configurar programas",
            "Registrar as soluções na base de conhecimento"
        ],
        requisitos: [
            "Curso técnico em Informática (cursando ou completo)",
            "Conhecimento de Windows e pacote Office",
            "Vontade de aprender"
        ],
        habilidades: ["Informática", "Resolução de problemas", "Comunicação", "Proatividade"],
        beneficios: ["Vale-transporte", "Vale-refeição", "Plano de saúde", "Certificações pagas"]
    },
    {
        id: "auxiliar-de-escritorio",
        titulo: "Auxiliar de Escritório",
        empresa: "Imobiliária Lar Certo",
        cidade: "São Paulo - SP",
        endereco: "Santana, São Paulo - SP",
        horas: "40h/semanal",
        contrato: "Efetivo (CLT)",
        salario: "R$ 1.700,00/mês",
        modelo: "Presencial",
        descricao: "Imobiliária procura auxiliar para a rotina do escritório: atendimento, agenda de visitas e organização de contratos.",
        atividades: [
            "Agendar visitas a imóveis",
            "Atender clientes por telefone e WhatsApp",
            "Organizar contratos e documentos"
        ],
        requisitos: [
            "Ensino médio completo",
            "Pacote Office básico",
            "Boa comunicação"
        ],
        habilidades: ["Organização", "Comunicação", "Atendimento ao cliente", "Informática"],
        beneficios: ["Vale-transporte", "Vale-refeição", "Comissão por contrato fechado"]
    },
    {
        id: "editor-de-video-junior",
        titulo: "Editor de Vídeo Júnior",
        empresa: "Estúdio Quadro a Quadro",
        cidade: "São Paulo - SP",
        endereco: "Pinheiros, São Paulo - SP",
        horas: "30h/semanal",
        contrato: "Estágio",
        salario: "R$ 1.400,00/mês (bolsa)",
        modelo: "Híbrido",
        descricao: "Produtora de conteúdo para internet procura estagiário de edição de vídeo para cortes, legendas e vinhetas de vídeos curtos.",
        atividades: [
            "Editar vídeos curtos para redes sociais",
            "Inserir legendas e trilhas",
            "Organizar os arquivos dos projetos"
        ],
        requisitos: [
            "Estar cursando ensino técnico ou superior",
            "Noções de algum editor de vídeo",
            "Portfólio (pode ser de projetos pessoais)"
        ],
        habilidades: ["Criatividade", "Informática", "Organização"],
        beneficios: ["Auxílio-transporte", "Recesso remunerado", "Equipamento fornecido"]
    },
    {
        id: "desenvolvedor-ui-ux",
        titulo: "Desenvolvedor UI/UX",
        empresa: "Pixel Norte Tecnologia",
        cidade: "Osasco - SP",
        endereco: "Presidente Altino, Osasco - SP",
        horas: "40h/semanal",
        contrato: "Efetivo (CLT)",
        salario: "R$ 2.800,00/mês",
        modelo: "Remoto",
        descricao: "Startup de tecnologia procura pessoa júnior para criar telas de aplicativos e sites, do protótipo no Figma até a entrega para o time de programação.",
        atividades: [
            "Criar protótipos de telas no Figma",
            "Participar de testes com usuários",
            "Ajustar telas a partir do feedback do time"
        ],
        requisitos: [
            "Conhecimento de Figma",
            "Noções de HTML e CSS",
            "Portfólio com pelo menos 2 projetos"
        ],
        habilidades: ["Criatividade", "Informática", "Resolução de problemas", "Trabalho em equipe", "Comunicação"],
        beneficios: ["Auxílio home office", "Vale-refeição", "Plano de saúde", "Horário flexível"]
    }
];

// Procura uma vaga pelo id (devolve undefined se não existir)
function buscarVaga(id) {
    return VAGAS_PORTAL.find(function (vaga) {
        return vaga.id === id;
    });
}
