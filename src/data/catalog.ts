import almoxarifeImg from '../assets/almoxarife.png';
import biGestaoFrotasImg from '../assets/bi_gestao_frotas.png';
import gestaoFrotasImg from '../assets/gestao_frotas.png';
import lojinhaImg from '../assets/lojinha.png';
import pontoImg from '../assets/ponto.png';
import systemMonitorImg from '../assets/system_monitor.png';

export const siteUrl = 'https://gpysolucoes.com.br';
export const siteName = 'Ofício de Dados';
export const siteEmail = 'gpysolucoes@gmail.com';
export const githubUrl = 'https://github.com/pedroasfdev';
export const linkedinUrl = 'https://www.linkedin.com/in/pedro-augusto-sf/';
export const whatsapp = (message: string) => `https://wa.me/5531992218398?text=${encodeURIComponent(message)}`;

export const services = [
  {
    number: '01',
    title: 'Dashboards e análise',
    problem: 'Números espalhados em planilhas que demoram dias para virar decisão.',
    description: 'Acompanhe vendas, custos e operação em painéis claros com KPIs definidos para a sua rotina.',
    deliverables: [
      'Modelagem e limpeza dos dados de origem',
      'Painéis interativos por período, setor ou unidade',
      'Indicadores alinhados com o que a gestão acompanha',
    ],
    examples: 'Power BI · DAX · SQL · painéis web',
    prefill: 'Olá, Pedro! Tenho interesse em um dashboard / painel de indicadores para acompanhar os dados da minha operação.',
  },
  {
    number: '02',
    title: 'Automações',
    problem: 'Horas perdidas toda semana copiando planilhas, conferindo registros ou migrando bases.',
    description: 'Integre fontes, trate e valide dados entre sistemas ou ERPs e elimine rotinas manuais repetitivas.',
    deliverables: [
      'Rotinas em Python e SQL para consolidar planilhas e APIs',
      'Extração, transformação, validação e migração de dados (ERP)',
      'Relatórios atualizados automaticamente sem retrabalho',
    ],
    examples: 'Python · Pandas · SQL · APIs · ERP',
    prefill: 'Olá, Pedro! Preciso automatizar planilhas, relatórios ou integração/migração de dados na minha empresa.',
  },
  {
    number: '03',
    title: 'Sistemas internos',
    problem: 'Processos críticos controlados em abas improvisadas, sem histórico nem regra de negócio.',
    description: 'Organize a entrada de dados e o trabalho da equipe em aplicações web feitas para o seu processo.',
    deliverables: [
      'Cadastros, filtros e fluxo sob medida para a equipe',
      'Banco de dados relacional com histórico confiável',
      'Exportação de relatórios e controle por setor',
    ],
    examples: 'React · TypeScript · Node.js · PostgreSQL',
    prefill: 'Olá, Pedro! Gostaria de conversar sobre um sistema interno sob medida para organizar o processo da equipe.',
  },
  {
    number: '04',
    title: 'Machine learning',
    problem: 'Dúvida se o histórico acumulado permite antecipar demanda, gargalos ou prioridades.',
    description: 'Explore padrões nos seus dados e avalie modelos preditivos ou de classificação com critério prático.',
    deliverables: [
      'Análise exploratória (EDA) e checagem da qualidade da base',
      'Teste comparativo contra regras simples de negócio',
      'Critério claro de erro e viabilidade antes de colocar em uso',
    ],
    examples: 'Python · EDA · previsão · classificação',
    prefill: 'Olá, Pedro! Quero avaliar se faz sentido aplicar análise preditiva ou machine learning nos dados do meu negócio.',
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Diagnóstico remoto',
    description: 'Conversamos sobre sua rotina, mapeamos as fontes de dados e definimos escopo e prazo claros.',
  },
  {
    step: '02',
    title: 'Construção iterativa',
    description: 'Desenvolvo com validações frequentes em cima de dados reais para você acompanhar a evolução.',
  },
  {
    step: '03',
    title: 'Entrega e autonomia',
    description: 'Solução no ar, documentada e pronta para a equipe usar sem depender de controles manuais.',
  },
];

export const experienceHighlights = [
  {
    period: 'Mar 2026 – Atual',
    role: 'Analista de Banco de Dados',
    place: 'Avanço Informática',
    summary: 'Migrações de dados entre diferentes sistemas ERP, tratamento e validação de bases legadas e desenvolvimento de aplicação Full Stack interna para automatizar etapas de migração.',
  },
  {
    period: 'Jul 2023 – Dez 2025',
    role: 'Analista de Dados & Dev Full Stack',
    place: 'Hiper Comercial Monlevade',
    summary: 'Dashboards comerciais e operacionais em Power BI e Excel, automações em Python e Pandas para consolidar fontes e ferramentas internas em Python, Node.js e React.',
  },
  {
    period: 'Mai 2022 – Dez 2023',
    role: 'Desenvolvedor Web & Assessor de Projetos',
    place: 'Visão Júnior · UFOP',
    summary: 'Aplicações web em TypeScript e React, levantamento de requisitos, análise de problemas e planejamento técnico com metodologias ágeis.',
  },
];

export const profileStack = [
  { group: 'Dados & BI', items: ['Power BI', 'DAX', 'SQL', 'Excel Avançado', 'KPIs e EDA'] },
  { group: 'Bancos & Migração', items: ['PostgreSQL', 'MySQL', 'Oracle', 'SQL Server', 'Migração de ERP'] },
  { group: 'Automação & Full Stack', items: ['Python', 'Pandas', 'React', 'TypeScript', 'Node.js', 'APIs REST', 'Docker'] },
];

export const quickInquiryTopics = [
  { label: 'Dashboard / Power BI', text: 'Olá, Pedro! Quero montar um dashboard para acompanhar os indicadores da operação.' },
  { label: 'Automação de planilhas', text: 'Olá, Pedro! Preciso automatizar relatórios e consolidação de planilhas que hoje fazemos no manual.' },
  { label: 'Sistema interno', text: 'Olá, Pedro! Precisamos de um sistema interno para organizar os registros e o fluxo da equipe.' },
  { label: 'Migração / Banco de dados', text: 'Olá, Pedro! Preciso de apoio com tratamento, validação ou migração de banco de dados / ERP.' },
];

export const projects = [
  {
    id: 'bi-logistica',
    title: 'BI para logística', kind: 'Dashboard',
    image: biGestaoFrotasImg,
    imageAlt: 'Painel em Power BI com indicadores de manutenção e gastos de frota por mês e fornecedor',
    description: 'Painel em Power BI para reunir indicadores operacionais e facilitar a leitura dos dados de logística.',
    tools: 'Power BI · DAX · SQL',
    details: 'A visão reúne gastos de manutenção por mês e por fornecedor, com filtros por ano e veículo para investigar o que compõe o custo da frota.',
  },
  {
    id: 'gestao-de-frotas',
    title: 'Gestão de frotas', kind: 'Sistema interno',
    image: gestaoFrotasImg,
    imageAlt: 'Tela do sistema de gestão de frotas com resumo mensal de gastos e histórico de manutenção',
    description: 'Aplicação para registrar manutenção e consumo e consultar o histórico da operação da frota.',
    tools: 'React · Node.js · PostgreSQL',
    details: 'O sistema centraliza cadastros de veículos, registros de abastecimento e manutenção. O painel resume os gastos por mês e permite filtrar o histórico por período.',
  },
  {
    id: 'folhas-de-ponto',
    title: 'Folhas de ponto', kind: 'Automação',
    image: pontoImg,
    imageAlt: 'Interface de geração e organização de folhas de ponto por departamento',
    description: 'Sistema para gerar e organizar folhas de ponto em um fluxo centralizado.',
    tools: 'TypeScript · Node.js',
    details: 'A aplicação reúne a geração de folhas e a consulta por departamento, com contadores para acompanhar o volume de documentos.',
  },
  {
    id: 'controle-de-almoxarifado',
    title: 'Controle de almoxarifado', kind: 'Sistema interno',
    image: almoxarifeImg,
    imageAlt: 'Tela de consulta de materiais e saldos do sistema de controle de almoxarifado',
    description: 'Controle de materiais por setor, com consulta de saldos e exportação de estoque.',
    tools: 'React · PostgreSQL',
    details: 'A consulta combina filtros por nome e tipo de material e permite exportar a posição do estoque como CSV.',
  },
  {
    id: 'frente-de-caixa',
    title: 'Frente de caixa digital', kind: 'Sistema interno',
    image: lojinhaImg,
    imageAlt: 'Tela do ponto de venda digital com busca de produtos, estoque disponível e carrinho',
    description: 'Aplicação para registrar vendas e organizar produtos e estoque no ponto de venda.',
    tools: 'FastAPI · React · TypeScript',
    details: 'O fluxo permite localizar produtos por código de barras ou descrição, consultar a quantidade disponível e adicionar itens ao carrinho.',
  },
  {
    id: 'monitoramento-de-sistemas',
    title: 'Monitoramento de sistemas', kind: 'Dashboard',
    image: systemMonitorImg,
    imageAlt: 'Painel de disponibilidade de aplicações e serviços monitorados em tempo real',
    description: 'Painel para acompanhar a disponibilidade de aplicações e dos serviços que elas usam.',
    tools: 'React · Node.js',
    details: 'Uma visão por aplicação indica quais componentes estão disponíveis e quais precisam ser investigados.',
  },
];

export const scenarios = [
  { title: 'Uma distribuidora quer entender os atrasos', kind: 'Dashboard de logística', metric: '18%', label: 'dos pedidos chegam fora do prazo na simulação', description: 'O painel cruza pedidos, rotas e transportadoras para mostrar onde investigar os atrasos e quais entregas precisam de atenção.' },
  { title: 'Um varejista consolida vendas toda manhã', kind: 'Automação de relatórios', metric: '10 h → 2 h', label: 'por mês no cenário ilustrativo', description: 'Uma rotina reúne planilhas de filiais, valida os registros e prepara o resumo diário. A simulação considera 20 dias úteis e a redução de 30 para 6 minutos por dia.' },
  { title: 'Uma operação precisa planejar o estoque', kind: 'Previsão de demanda', metric: '4 semanas', label: 'de horizonte na simulação', description: 'A proposta compara uma previsão com uma média histórica para medir o erro e avaliar se vale usar o modelo na reposição.' },
];
