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
export const whatsapp = (message: string) => `https://wa.me/5531992218398?text=${encodeURIComponent(message)}`;

export const services = [
  { title: 'Dashboards e análise', description: 'Acompanhe vendas, custos e operação em painéis com indicadores definidos para as suas decisões.', examples: 'Power BI · SQL · painéis web' },
  { title: 'Automações', description: 'Integre fontes, atualize relatórios e automatize tarefas que tomam tempo toda semana.', examples: 'Planilhas · APIs · rotinas de dados' },
  { title: 'Sistemas internos', description: 'Organize a entrada de dados e o trabalho da equipe em ferramentas feitas para o seu processo.', examples: 'Estoque · frotas · fluxos operacionais' },
  { title: 'Machine learning', description: 'Investigue se seus dados permitem prever demanda ou priorizar decisões com um modelo que possa ser avaliado.', examples: 'Previsão · classificação · validação' },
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
