export type CompanionArticle = {
  status: 'published' | 'planned';
  title: string;
  summary: string;
  href: string;
  readTime: string;
  category: string;
};

export type CourseLesson = {
  id: string;
  slug: string;
  moduleId: string;
  moduleCode: string;
  moduleTitle: string;
  order: number;
  title: string;
  duration: string;
  youtubeId: string;
  prototypeSourceTitle: string;
  objective: string;
  realProblem: string;
  takeaways: string[];
  auditChecklist: string[];
  promptTemplate: string;
  practiceTask: string;
  article: CompanionArticle;
};

export type CourseModule = {
  id: string;
  code: string;
  title: string;
  goal: string;
  lessons: CourseLesson[];
};

export type AnalystLoopStep = {
  step: string;
  title: string;
  description: string;
};

export const analystLoopSteps: AnalystLoopStep[] = [
  {
    step: '01 · Enquadrar o negócio',
    title: 'Pergunta, KPI e granularidade',
    description:
      'Definir qual decisão precisa ser tomada, qual o indicador exato, o que representa cada linha e qual o critério de aceite antes de abrir qualquer prompt.',
  },
  {
    step: '02 · Contexto seguro',
    title: 'Schema e amostra sintética',
    description:
      'Extrair apenas nomes de colunas, tipos, chaves e regras de negócio — preservando sigilo e LGPD sem subir dados reais da empresa em chats públicos.',
  },
  {
    step: '03 · Prompt técnico',
    title: 'Geração guiada e modular',
    description:
      'Pedir código comentado por etapa, com tratamento explícito de nulos, divisão por zero e casos de borda em vez de um pedido genérico.',
  },
  {
    step: '04 · Leitura e auditoria',
    title: 'Revisão como analista sênior',
    description:
      'Ler o código gerado conferindo filtros, condições de JOIN, agregações, tipos de data e premissas assumidas pela IA antes de confiar na saída.',
  },
  {
    step: '05 · Prova real e decisão',
    title: 'Sanidade contra a fonte',
    description:
      'Confrontar contagem de linhas e soma de controle contra a tabela original, testar extremos e traduzir o número em recomendação prática.',
  },
];

type RawLesson = Omit<CourseLesson, 'order' | 'moduleId' | 'moduleCode' | 'moduleTitle'>;

type RawModule = {
  id: string;
  code: string;
  title: string;
  goal: string;
  lessons: RawLesson[];
};

const rawModules: RawModule[] = [
  {
    id: 'modulo-0',
    code: 'Módulo 0',
    title: 'Nova Forma de Trabalhar com Dados, Segurança e Setup',
    goal: 'Substituir a ilusão do "prompt mágico" por um fluxo local seguro e auditável.',
    lessons: [
      {
        id: 'm0-a1',
        slug: 'por-que-nao-decorar-sintaxe',
        title: 'Por que não começar em Dados decorando sintaxe na era da IA',
        duration: '12 min',
        youtubeId: 'jQMbuK6URws',
        prototypeSourceTitle: 'Curso Grátis de Inteligência Artificial — Curso em Vídeo',
        objective:
          'Entender por que o mercado paga para você definir problemas e auditar resultados, usando a IA como acelerador de escrita.',
        realProblem:
          'Quem passa meses decorando sintaxe trava antes de analisar a primeira base real — e quem só copia prompt entrega números errados sem perceber.',
        takeaways: [
          'Diferenciar as três competências humanas insubstituíveis: enquadramento de negócio, auditoria técnica e prova real.',
          'Posicionar a IA no fluxo certo: gerar rascunhos de SQL, Python, M e DAX a partir de regras claras.',
          'Parar de confundir "código que roda sem erro vermelho" com "análise correta e defendível".',
        ],
        auditChecklist: [
          'A pergunta de negócio está escrita em uma frase objetiva antes do primeiro prompt?',
          'Você sabe explicar em português o que cada etapa do código gerado pela IA está fazendo?',
          'Existe um número de controle (soma ou contagem conhecida) para validar o resultado?',
          'O resultado final responde à decisão do gestor, e não apenas exibe uma tabela solta?',
        ],
        promptTemplate: `Atue como analista de dados sênior.
Antes de escrever qualquer código, liste:
1. Qual a granularidade necessária para responder à pergunta abaixo.
2. Quais premissas de negócio precisam ser confirmadas (status válidos, nulos, janela de datas).
3. Só depois proponha a estratégia de consulta e um checklist de conferência.

Pergunta de negócio: [DESCREVA A DECISÃO DA EQUIPE]
Schema disponível: [COLE APENAS COLUNAS E TIPOS]`,
        practiceTask:
          'Pegue uma dúvida real do seu trabalho (ex.: "por que o custo subiu?") e reescreva em 3 métricas objetivas com regra de corte antes de pedir código à IA.',
        article: {
          status: 'planned',
          title: 'Não comece em Dados decorando Python e SQL: o novo caminho com IA',
          summary:
            'Artigo de abertura da trilha explicando o método "IA escreve, analista audita" com exemplos comparando código tradicional vs. fluxo guiado.',
          href: '/blog/',
          readTime: '6 min',
          category: 'Carreira e Método',
        },
      },
      {
        id: 'm0-a2',
        slug: 'erro-numero-um-ia-planilhas',
        title: 'O erro nº 1 com IA e planilhas: sigilo, LGPD e contexto seguro',
        duration: '14 min',
        youtubeId: 'WrJBJsb5IDc',
        prototypeSourceTitle: 'Rode modelos de IA direto no seu PC — Curso em Vídeo',
        objective:
          'Aprender a usar IA para gerar análises sem jamais enviar dados sensíveis de clientes, folha ou faturamento para chats públicos.',
        realProblem:
          'Colar CSVs reais da empresa em ferramentas públicas cria risco jurídico de LGPD, vazamento de dados estratégicos e até demissão.',
        takeaways: [
          'Separar estrutura (schema, tipos, relacionamentos) dos dados reais confidenciais.',
          'Gerar amostras sintéticas com 5 a 10 linhas fictícias para validar lógica com a IA.',
          'Rodar o código auditado localmente no seu computador ou banco interno da empresa.',
        ],
        auditChecklist: [
          'Nenhum CPF, e-mail, telefone, nome de cliente ou valor real foi colado no prompt?',
          'A amostra sintética preserva exatamente os mesmos tipos de dado e casos de borda (nulos, acentos, datas)?',
          'As chaves primárias e estrangeiras do schema foram informadas corretamente para evitar joins errados?',
          'O script gerado foi executado localmente na base real, sem subir o arquivo original para a nuvem pública?',
        ],
        promptTemplate: `Vou executar sua solução localmente no meu computador. NÃO preciso enviar dados reais.
Abaixo está apenas o schema da tabela e 5 linhas sintéticas fictícias:

Tabela: pedidos_vendas
Colunas:
- pedido_id (string, PK)
- data_emissao (date, formato YYYY-MM-DD)
- status (string: 'faturado' | 'cancelado' | 'pendente')
- valor_liquido (decimal)

Gere o script comentado por etapa e inclua um bloco final de validação de contagem e soma.`,
        practiceTask:
          'Extraia apenas o cabeçalho e os tipos de uma planilha do seu trabalho e crie 5 linhas fictícias para testar um prompt seguro.',
        article: {
          status: 'planned',
          title: 'Como usar IA para analisar dados da empresa sem vazar informações (guia LGPD)',
          summary:
            'Guia prático de anonimização de amostras, extração automática de schema e opções de execução local.',
          href: '/blog/',
          readTime: '7 min',
          category: 'Segurança e Dados',
        },
      },
    ],
  },
  {
    id: 'modulo-1',
    code: 'Módulo 1',
    title: 'Negócio, KPIs e Planilhas Turbinadas com IA',
    goal: 'Traduzir pedidos vagos em indicadores claros e estruturar planilhas para a IA acertar de primeira.',
    lessons: [
      {
        id: 'm1-a1',
        slug: 'pergunta-vaga-em-kpis',
        title: 'Transformando perguntas vagas em indicadores objetivos com IA',
        duration: '15 min',
        youtubeId: 'X4RLqvl0Ch8',
        prototypeSourceTitle: 'Curso Excel #03 - Primeiros Passos no Excel — Curso em Vídeo',
        objective:
          'Sair de pedidos genéricos ("como está a operação?") para uma árvore de KPIs com fórmula, denominador e regra de corte.',
        realProblem:
          'Quando a equipe pede "um painel de frota" ou "um resumo de vendas" sem definir regras, cada setor calcula o indicador de um jeito diferente.',
        takeaways: [
          'Quebrar uma pergunta ampla em 3 a 5 indicadores comparáveis (consumo, custo por km, disponibilidade).',
          'Documentar numerador, denominador e exceções antes de escrever fórmulas ou SQL.',
          'Identificar quando uma média esconde operações distintas (ex.: rota urbana vs. rodovia).',
        ],
        auditChecklist: [
          'Cada indicador possui fórmula explícita (numerador ÷ denominador) e unidade clara?',
          'Está definido o que entra e o que fica fora (ex.: abastecimento parcial, pedido cancelado)?',
          'Os grupos comparados têm condições equivalentes antes de gerar o ranking?',
          'O indicador aponta qual ação investigar caso suba ou caia?',
        ],
        promptTemplate: `Ajude a estruturar um dicionário de KPIs para a área abaixo antes de criar gráficos.
Área / Contexto: [EX: GESTÃO DE FROTAS / COMERCIAL]
Pergunta vaga recebida: "[EX: POR QUE O GASTO COM COMBUSTÍVEL SUBIU?]"

Devolva uma tabela Markdown com:
| Indicador | Fórmula exata | Regra de corte / Exceções | Decisão que sustenta |`,
        practiceTask:
          'Leia o artigo de gestão de frotas no blog e monte a tabela de 5 KPIs para uma área da sua empresa ou projeto fictício.',
        article: {
          status: 'published',
          title: 'Quais indicadores acompanhar na gestão de frotas?',
          summary:
            'Artigo real no blog mostrando os 5 KPIs essenciais (consumo médio, custo/km, disponibilidade, manutenção no prazo e utilização) e como evitar comparações distorcidas.',
          href: '/blog/indicadores-gestao-de-frotas/',
          readTime: '4 min',
          category: 'Dashboards e BI',
        },
      },
      {
        id: 'm1-a2',
        slug: 'planilha-relatorio-vs-tabular',
        title: 'Planilha formato relatório vs. formato tabular (e fórmulas com IA)',
        duration: '16 min',
        youtubeId: '_-2deLFAJeM',
        prototypeSourceTitle: 'Curso Excel #09 - Fórmulas Básicas — Curso em Vídeo',
        objective:
          'Entender por que a IA erra fórmulas quando a planilha tem células mescladas e subtotais no meio — e como padronizar em tabela limpa.',
        realProblem:
          'Planilhas feitas para impressão misturam cabeçalhos visuais, meses em colunas e subtotais misturados, quebrando automações, SOMASES e importações.',
        takeaways: [
          'Reconhecer os sinais de uma planilha em "formato relatório" que trava o crescimento da operação.',
          'Converter abas visuais em base tabular (1 linha = 1 registro, 1 coluna = 1 atributo).',
          'Descrever regras de negócio em português para a IA gerar PROCX, SOMASES e validações sem decorar sintaxe.',
        ],
        auditChecklist: [
          'Existe apenas uma linha de cabeçalho sem células mescladas ou colunas em branco?',
          'Subtotais e linhas de "Total Geral" foram removidos da base bruta antes de somar?',
          'Datas, códigos e valores numéricos estão consistentes na coluna inteira?',
          'A soma total após a limpeza bate exatamente com a soma do relatório original?',
        ],
        promptTemplate: `Tenho uma planilha com colunas: [LISTA DE COLUNAS].
Regra de negócio em português:
"Quero somar a coluna F (valor_liquido) apenas quando a coluna C (status) for 'faturado' e a data da coluna B estiver dentro do mês indicado na célula H1."

1. Gere a fórmula compatível com Excel em português (pt-BR) e Google Sheets.
2. Explique cada argumento e diga qual erro pode acontecer se houver texto disfarçado de número.`,
        practiceTask:
          'Abra uma planilha do seu dia a dia, identifique 3 falhas de formato tabular e veja no artigo do blog quando faz sentido sair das planilhas.',
        article: {
          status: 'published',
          title: 'Sistema personalizado ou planilhas: quando vale a pena mudar?',
          summary:
            'Entenda os gargalos reais das planilhas compartilhadas (duplicidade, falta de auditoria, erros manuais) e quando evoluir para base estruturada.',
          href: '/blog/sistema-personalizado-ou-planilhas/',
          readTime: '6 min',
          category: 'Arquitetura de software',
        },
      },
    ],
  },
  {
    id: 'modulo-2',
    code: 'Módulo 2',
    title: 'SQL com IA: Especificar, Ler e Auditar',
    goal: 'Gerar consultas SQL confiáveis, ler cada cláusula sem decorar e caçar erros silenciosos.',
    lessons: [
      {
        id: 'm2-a1',
        slug: 'ler-query-sql-com-ia',
        title: 'Como passar o schema para a IA e ler uma query SQL sem decorar comandos',
        duration: '18 min',
        youtubeId: 'GaOlyL3Uv9M',
        prototypeSourceTitle: 'Curso MySQL #11 - SELECT (Parte 1) — Curso em Vídeo',
        objective:
          'Aprender a ler uma consulta SQL em blocos (CTE, filtro, agrupamento, proteção contra divisão por zero) e conferir se ela responde à pergunta.',
        realProblem:
          'Ao analisar pedidos de venda, usar COUNT(*) em vez de COUNT(DISTINCT pedido_id) ou esquecer o filtro de status infla o faturamento e distorce o ticket médio.',
        takeaways: [
          'Ler uma CTE (WITH) de cima para baixo como um passo a passo lógico em português.',
          'Conferir onde está o filtro de status válidos (WHERE) antes de qualquer agregação.',
          'Validar proteções obrigatórias como NULLIF(..., 0) no ticket médio e COUNT(DISTINCT ...).',
        ],
        auditChecklist: [
          'A CTE inicial filtra apenas pedidos com status válido e período correto?',
          'Se a tabela tem 1 linha por item de pedido, a contagem usa COUNT(DISTINCT pedido_id)?',
          'Divisões como ticket médio usam NULLIF(denominador, 0) para não quebrar em dias zerados?',
          'O total de faturamento da query bate com um fechamento simples de controle na mesma tabela?',
        ],
        promptTemplate: `Dialeto SQL: PostgreSQL.
Tabela: vendas.pedidos (1 linha por item do pedido; pedido_id pode repetir).
Colunas: pedido_id, item_id, data_pedido (timestamp), filial, cliente_id, status, valor_liquido.

Escreva uma query usando CTE (WITH) para calcular por mês e filial:
- total_pedidos (pedidos distintos)
- clientes_ativos
- faturamento (soma de valor_liquido)
- ticket_medio (protegido contra divisão por zero)
Considere apenas status = 'faturado' a partir de 2026-01-01 e comente cada bloco.`,
        practiceTask:
          'Leia o artigo completo de análise de vendas no blog, copie a query SQL e explique em voz alta o papel de cada uma das 6 linhas do SELECT.',
        article: {
          status: 'published',
          title: 'Como estruturar uma análise de vendas com SQL e Python do zero',
          summary:
            'Roteiro prático completo já publicado no blog com tabela de regras, CTE em PostgreSQL, validação MoM em Python e leitura executiva.',
          href: '/blog/como-analisar-vendas-com-sql-e-python/',
          readTime: '5 min',
          category: 'Análise de dados',
        },
      },
      {
        id: 'm2-a2',
        slug: 'inner-join-vs-left-join-auditoria',
        title: 'INNER JOIN vs. LEFT JOIN e os 5 erros silenciosos da IA em SQL',
        duration: '19 min',
        youtubeId: 'ocyVJ9gRUaE',
        prototypeSourceTitle: 'Curso MySQL #13 - SELECT (Parte 3) — Curso em Vídeo',
        objective:
          'Detectar antes do gestor quando um JOIN gerado pela IA multiplica valores (fan-out) ou derruba registros válidos por causa de NULL.',
        realProblem:
          'Um LEFT JOIN ligado em uma coluna com múltiplos registros no lado direito multiplica o faturamento silenciosamente — o SQL não dá erro, mas o número vem dobrado.',
        takeaways: [
          'Identificar a diferença visual entre INNER JOIN e LEFT JOIN e o impacto no total de linhas.',
          'Pegar o erro de fan-out comparando a contagem de linhas antes e depois do JOIN.',
          'Evitar armadilhas clássicas com NULL em filtros WHERE e NOT IN.',
        ],
        auditChecklist: [
          'A contagem de linhas (COUNT(*)) após o LEFT JOIN continua igual à tabela principal à esquerda?',
          'Quando existe 1:N do lado direito, a tabela secundária foi agregada em uma CTE antes do JOIN?',
          'Filtros sobre a tabela da direita foram colocados no ON (e não no WHERE) para não transformar LEFT em INNER?',
          'Nenhum filtro usa NOT IN em coluna que pode conter NULL (preferindo NOT EXISTS)?',
        ],
        promptTemplate: `Revise a query SQL abaixo como auditor técnico procurando erros silenciosos:
1. Risco de fan-out (duplicação de valores no JOIN).
2. LEFT JOIN convertido acidentalmente em INNER JOIN pelo WHERE.
3. Armadilhas com NULL ou filtro de data final cortando o último dia.

Query para auditar:
[COLE AQUI A QUERY GERADA ANTERIORMENTE]`,
        practiceTask:
          'Simule mentalmente ou no SQLite/DuckDB duas tabelas (pedidos e pagamentos parcelados) e teste a diferença entre somar antes ou depois do JOIN.',
        article: {
          status: 'planned',
          title: '5 erros silenciosos que a IA comete em SQL (e como pegar antes do seu chefe ver)',
          summary:
            'Catálogo comentado de fan-out, NULL em NOT IN, granularidade misturada, regra inventada e corte de fuso horário em datas.',
          href: '/blog/',
          readTime: '8 min',
          category: 'SQL e Auditoria',
        },
      },
    ],
  },
  {
    id: 'modulo-3',
    code: 'Módulo 3',
    title: 'Modelagem de Dados e Arquitetura Analítica',
    goal: 'Separar fato e dimensão para que IA e dashboards não distorçam seus totais.',
    lessons: [
      {
        id: 'm3-a1',
        slug: 'tabela-fato-vs-dimensao',
        title: 'Por que um tabelão único destrói seus números: Tabela Fato vs. Dimensão',
        duration: '15 min',
        youtubeId: 'Ofktsne-utM',
        prototypeSourceTitle: 'Curso MySQL #01 - O que é um Banco de Dados? — Curso em Vídeo',
        objective:
          'Descobrir o que cada linha representa (granularidade) e separar eventos mensuráveis (Fato) de cadastros descritivos (Dimensão).',
        realProblem:
          'Misturar pedido, item e tentativa de entrega na mesma planilha muda o denominador dos percentuais e faz qualquer painel gerado com IA errar a conta.',
        takeaways: [
          'Responder à pergunta de ouro antes de modelar: "uma linha desta tabela representa exatamente o quê?".',
          'Separar colunas numéricas de evento (Fato) de atributos de cliente, produto e calendário (Dimensões).',
          'Fazer checagens pequenas e rastreáveis comparando um recorte curto contra o relatório conhecido.',
        ],
        auditChecklist: [
          'A granularidade de cada tabela está documentada em uma linha (ex.: 1 linha = 1 item faturado)?',
          'As chaves de ligação entre Fato e Dimensão são únicas no lado da Dimensão (relação 1:N)?',
          'As regras do que fica fora do cálculo estão registradas ao lado dos indicadores?',
          'Um mês pequeno de teste foi conferido linha a linha contra a fonte original?',
        ],
        promptTemplate: `Tenho as seguintes entidades do negócio: [EX: PEDIDOS, ITENS, CLIENTES, PRODUTOS, METAS].
1. Proponha um modelo Star Schema separando Tabelas Fato e Dimensões.
2. Indique a granularidade exata de cada Tabela Fato e sua chave primária.
3. Aponte quais relacionamentos poderiam gerar filtro ambíguo (N:N) no Power BI.`,
        practiceTask:
          'Leia o artigo "Como organizar os dados antes de criar um dashboard" e compare o exemplo da média de preços da ANP com algum indicador seu.',
        article: {
          status: 'published',
          title: 'Como organizar os dados antes de criar um dashboard',
          summary:
            'Artigo do blog detalhando granularidade, checagem pequena rastreável e o risco de calcular "média de médias" sem definir o peso de cada linha.',
          href: '/blog/organizar-dados-antes-dashboard/',
          readTime: '3 min',
          category: 'Análise de dados',
        },
      },
      {
        id: 'm3-a2',
        slug: 'oltp-vs-olap-na-pratica',
        title: 'Banco de sistema (OLTP) vs. camada analítica (OLAP) na prática',
        duration: '14 min',
        youtubeId: 'm9YPlX0fcJk',
        prototypeSourceTitle: 'Curso MySQL #03 - Criando o primeiro Banco de Dados — Curso em Vídeo',
        objective:
          'Entender por que não se deve plugar dashboards pesados direto no banco transacional do ERP e como criar uma camada analítica leve.',
        realProblem:
          'Consultas analíticas pesadas rodando direto no banco de produção deixam o sistema da equipe lento ou fora do ar no horário comercial.',
        takeaways: [
          'Diferenciar tabelas normalizadas para cadastro rápido (OLTP) de tabelas preparadas para leitura (OLAP).',
          'Usar extrações agendadas, views materializadas ou DuckDB/PostgreSQL analítico para proteger o ERP.',
          'Definir janela de atualização clara para que ninguém tome decisão com dado parcial sem saber.',
        ],
        auditChecklist: [
          'A fonte do painel lê uma réplica, view tratada ou exportação em vez do banco crítico de vendas?',
          'O horário da última atualização está visível para quem consome o painel?',
          'As colunas de texto livre do ERP foram padronizadas na camada de tratamento antes do BI?',
          'Existe log simples avisando se a carga diária falhou ou trouxe zero linhas?',
        ],
        promptTemplate: `Atue como arquiteto de dados.
Minha empresa usa um sistema operacional (OLTP) em [BANCO/ERP] com cerca de [N] registros/mês.
Proponha uma camada analítica enxuta (baixo custo) separando extração, tratamento e consumo em BI, incluindo os riscos se eu conectar o Power BI direto na produção.`,
        practiceTask:
          'Desenhe em 3 caixas (Fonte OLTP -> Camada Tratada -> Painel) por onde o dado da sua empresa ou estudo passa hoje.',
        article: {
          status: 'planned',
          title: 'Por que não conectar o dashboard direto no banco do ERP',
          summary:
            'Guia prático mostrando impacto em performance, regras espalhadas e como montar uma camada intermediária simples.',
          href: '/blog/',
          readTime: '5 min',
          category: 'Arquitetura Analítica',
        },
      },
    ],
  },
  {
    id: 'modulo-4',
    code: 'Módulo 4',
    title: 'Python e Automação Sem Decorar Sintaxe',
    goal: 'Usar Python gerado por IA para consolidar planilhas, validar anomalias e automatizar rotinas.',
    lessons: [
      {
        id: 'm4-a1',
        slug: 'juntar-planilhas-python-ia',
        title: 'Juntando 10 planilhas em 30 segundos com Python gerado por IA',
        duration: '17 min',
        youtubeId: 'S9uPNppGsGo',
        prototypeSourceTitle: 'Curso Python #01 - Seja um Programador — Curso em Vídeo',
        objective:
          'Identificar rotinas manuais repetitivas e usar IA para gerar um script Python que consolida vários arquivos com conferência de totais.',
        realProblem:
          'Baixar a mesma exportação todo dia, corrigir datas e juntar planilhas de filiais à mão consome horas e sempre deixa margem para erro de copiar/colar.',
        takeaways: [
          'Fazer o inventário da rotina: frequência, tempo gasto e exceções (arquivo atrasado ou coluna renomeada).',
          'Pedir à IA um script com validação de colunas obrigatórias e remoção explícita de duplicidades.',
          'Rodar a automação em paralelo por alguns ciclos conferindo linhas lidas, linhas rejeitadas e soma total.',
        ],
        auditChecklist: [
          'O script valida se todas as colunas obrigatórias existem antes de processar o arquivo?',
          'A coluna de origem (nome do arquivo/filial) é preservada para rastrear erros?',
          'O script imprime a soma de controle antes e depois da consolidação?',
          'Se o mesmo arquivo rodar duas vezes, existe chave única evitando duplicação?',
        ],
        promptTemplate: `Escreva um script Python usando pathlib e pandas para ler todos os arquivos .xlsx da pasta "./entradas".
Requisitos obrigatórios:
1. Conferir se cada arquivo tem as colunas: [data, filial, pedido_id, valor_liquido]. Se faltar, registrar erro claro com o nome do arquivo.
2. Adicionar coluna "arquivo_origem".
3. Remover duplicatas pela chave pedido_id mantendo registro em um log de contagem.
4. Imprimir no terminal: arquivos lidos, total de linhas brutas, duplicatas removidas e soma final de valor_liquido.`,
        practiceTask:
          'Leia o artigo "Quando vale a pena automatizar uma planilha?" no blog e anote uma rotina repetitiva aplicando os 4 passos de conferência.',
        article: {
          status: 'published',
          title: 'Quando vale a pena automatizar uma planilha?',
          summary:
            'Artigo no blog ensinando a fazer o inventário da rotina, identificar exceções e começar com uma saída fácil de auditar.',
          href: '/blog/quando-automatizar-uma-planilha/',
          readTime: '3 min',
          category: 'Automação',
        },
      },
      {
        id: 'm4-a2',
        slug: 'ler-script-pandas-e-erros',
        title: 'Como ler um script Pandas em 5 passos e resolver erros com contexto',
        duration: '16 min',
        youtubeId: '31llNGKWDdo',
        prototypeSourceTitle: 'Curso Python #04 - Primeiros comandos em Python3 — Curso em Vídeo',
        objective:
          'Perder o medo de código Python e de mensagens de erro vermelhas (stack trace), sabendo exatamente o que enviar para a IA corrigir.',
        realProblem:
          'Copiar só a última linha do erro no chat faz a IA chutar soluções aleatórias — e não ler as 5 etapas do script esconde conversões silenciosas de tipos.',
        takeaways: [
          'Ler qualquer script Pandas em 5 blocos: entrada, tipagem/limpeza, filtro, agrupamento e saída.',
          'Enviar para a IA o traceback completo + as 10 linhas do trecho + `df.dtypes` (sem dados sensíveis).',
          'Usar `pct_change()`, `sort_values()` e filtros de alerta para detectar anomalias mensais rapidamente.',
        ],
        auditChecklist: [
          'Datas foram convertidas com parse_dates ou pd.to_datetime antes de ordenar ou agrupar?',
          'O DataFrame foi ordenado por grupo e data antes de calcular variação percentual (MoM)?',
          'O shape (linhas, colunas) antes e depois do merge/limpeza foi conferido?',
          'Valores em string com vírgula decimal brasileira ("1.250,40") foram convertidos antes de somar?',
        ],
        promptTemplate: `Meu script Python deu erro ao rodar localmente. NÃO estou enviando dados reais.
Trecho do código:
[COLE AS LINHAS RELEVANTES]

Tipos das colunas (df.dtypes):
[COLE APENAS NOMES E TIPOS]

Traceback completo:
[COLE O ERRO COMPLETO]

Explique a causa raiz em 2 frases, corrija o trecho e sugira uma checagem preventiva.`,
        practiceTask:
          'Analise o bloco Python do artigo de vendas no blog (`variacao_mom`) e identifique o que aconteceria se faltasse `sort_values(["filial", "mes"])`.',
        article: {
          status: 'planned',
          title: 'Como ler um script Pandas gerado por IA em 5 passos',
          summary:
            'Guia visual para destrinchar scripts gerados por IA e montar prompts de depuração sem vazar dados.',
          href: '/blog/',
          readTime: '6 min',
          category: 'Python e Automação',
        },
      },
    ],
  },
  {
    id: 'modulo-5',
    code: 'Módulo 5',
    title: 'Estatística Aplicada e Senso Crítico',
    goal: 'Impedir que gráficos bonitos e médias geradas por IA escondam conclusões falsas.',
    lessons: [
      {
        id: 'm5-a1',
        slug: 'armadilha-da-media-com-ia',
        title: 'Por que a IA adora calcular média — e quando isso engana sua análise',
        duration: '13 min',
        youtubeId: '0mtXae5HhTE',
        prototypeSourceTitle: 'Você sabe o que é Machine Learning? — Curso em Vídeo',
        objective:
          'Saber quando trocar ou acompanhar a média aritmética por mediana, percentis e recortes de grupo para não tomar decisões distorcidas.',
        realProblem:
          'Em prazos de entrega, salários ou ticket de clientes, poucos valores extremos (outliers) puxam a média para cima e escondem a realidade da maioria.',
        takeaways: [
          'Comparar média, mediana (P50) e P90 sempre que a distribuição for assimétrica.',
          'Detectar o erro clássico de "média das médias" (não ponderar pelo volume real).',
          'Exigir que a IA entregue resumo de dispersão junto com qualquer tendência central.',
        ],
        auditChecklist: [
          'Ao apresentar uma média de prazo, ticket ou preço, a mediana e os extremos foram checados?',
          'Médias de grupos diferentes não foram simplesmente somadas e divididas sem ponderar pelo volume?',
          'Outliers extremos (ex.: devolução, erro de digitação, pedido atacado) foram separados na análise?',
          'O gráfico escolhido mostra distribuição ou faixas quando necessário?',
        ],
        promptTemplate: `Para o indicador [EX: PRAZO DE ENTREGA EM DIAS], não quero apenas a média.
Gere um resumo estatístico em Python com:
- contagem de registros válidos e nulos
- média, mediana (P50), P75, P90 e máximo
- comparação lado a lado entre grupos (ex.: região/canal)
Explique como interpretar caso a média esteja muito acima da mediana.`,
        practiceTask:
          'Liste 3 métricas da sua empresa ou projeto (ex.: tempo de atendimento, ticket, consumo) e identifique onde a média pode estar mascarando outliers.',
        article: {
          status: 'planned',
          title: 'Média vs. mediana: o erro estatístico que a IA repete sem avisar',
          summary:
            'Exemplos reais de como médias simples distorcem decisões operacionais e um template rápido de diagnóstico.',
          href: '/blog/',
          readTime: '5 min',
          category: 'Estatística Aplicada',
        },
      },
      {
        id: 'm5-a2',
        slug: 'correlacao-vs-causalidade',
        title: 'Correlação vs. causalidade: evitando falsas descobertas da IA',
        duration: '14 min',
        youtubeId: 'YY3MmQltQbk',
        prototypeSourceTitle: 'Desafios das Inteligências Artificiais — Curso em Vídeo',
        objective:
          'Usar senso crítico para questionar correlações automáticas, efeitos de sazonalidade e variáveis ocultas antes de recomendar ações.',
        realProblem:
          'Ao pedir "ache insights nesta base", a IA frequentemente aponta correlações espúrias (como duas métricas subindo juntas só pelo Natal) como causa e efeito.',
        takeaways: [
          'Separar associação estatística (caminham juntas) de causalidade real (uma provoca a outra).',
          'Controlar sazonalidade, tamanho de base e fatores externos antes de validar uma hipótese.',
          'Comparar modelos ou previsões da IA contra um baseline simples (média histórica) antes de adotar.',
        ],
        auditChecklist: [
          'A relação encontrada continua valendo quando comparamos o mesmo mês do ano anterior (sazonalidade)?',
          'Existe uma terceira variável oculta explicando os dois movimentos (ex.: campanha, preço, clima)?',
          'O tamanho da amostra do recorte é grande o bastante para sustentar a afirmação?',
          'A conclusão foi traduzida como hipótese a testar, não como verdade absoluta sem experimento?',
        ],
        promptTemplate: `Analisei estes dois indicadores e parece haver correlação entre [VARIÁVEL A] e [VARIÁVEL B].
Atue como revisor cético:
1. Liste 4 explicações alternativas ou variáveis de confusão (sazonalidade, mix, volume).
2. Sugira um corte simples nos dados para testar se a relação se mantém dentro de cada segmento.`,
        practiceTask:
          'Crie um exercício mental de falsa correlação no seu setor e liste 3 variáveis ocultas que poderiam explicar o padrão.',
        article: {
          status: 'planned',
          title: 'Como não cair em falsas descobertas geradas automaticamente por IA',
          summary:
            'Checklist de ceticismo analítico para revisar insights automáticos antes de apresentar para a diretoria.',
          href: '/blog/',
          readTime: '6 min',
          category: 'Estatística Aplicada',
        },
      },
    ],
  },
  {
    id: 'modulo-6',
    code: 'Módulo 6',
    title: 'Power BI, DAX com IA e Miniprojeto Gratuito',
    goal: 'Sair de dados validados para um painel claro e fechar o miniprojeto gratuito de ponta a ponta.',
    lessons: [
      {
        id: 'm6-a1',
        slug: 'roteiro-kpis-e-medidas-dax',
        title: 'Roteiro de KPIs, escolha de gráficos e medidas DAX simples com IA',
        duration: '17 min',
        youtubeId: 'boUzkJJNOPI',
        prototypeSourceTitle: 'Curso Excel #10 - Funções do Excel (Parte 1) — Curso em Vídeo',
        objective:
          'Pedir medidas DAX simples à IA informando o modelo de tabelas e conferir se o cálculo respeita os filtros do relatório.',
        realProblem:
          'Copiar medidas DAX complexas sem informar os relacionamentos do modelo faz o total da tabela não bater com a soma das linhas no Power BI.',
        takeaways: [
          'Escolher o gráfico certo para cada pergunta (série temporal = linha, ranking = barra horizontal, composição simples = barra).',
          'Passar para a IA as tabelas envolvidas e o relacionamento (Fato -> dCalendario) antes de pedir DAX.',
          'Conferir uma medida DAX criando uma tabela de validação simples por mês/categoria.',
        ],
        auditChecklist: [
          'Cada gráfico do painel responde a uma pergunta clara e evita pizza com mais de 4 fatias?',
          'A medida DAX usa DIVIDE(..., 0) para não exibir erro ou "Infinity" em cartões?',
          'O cartão de total geral bate com a soma das linhas da matriz no mesmo filtro?',
          'Os filtros de página e segmentadores afetam todas as medidas na direção esperada?',
        ],
        promptTemplate: `Modelo no Power BI:
- fVendas (data_pedido, pedido_id, filial_id, valor_liquido, status)
- dCalendario (data, ano, mes_ano) ligada 1:N em fVendas[data_pedido]

Gere as medidas DAX abaixo com comentários curtos:
1. Faturamento Válido (apenas status = "faturado")
2. Pedidos Únicos (DISTINCTCOUNT)
3. Ticket Médio (usando DIVIDE)
Explique como validar as 3 medidas em uma matriz simples por mes_ano.`,
        practiceTask:
          'Explore o dashboard público de combustíveis (`/dashboard/`) e observe como filtro de estado, série temporal e ranking de municípios trabalham juntos.',
        article: {
          status: 'published',
          title: 'Como organizar os dados antes de criar um dashboard',
          summary:
            'Relembre os princípios de granularidade, regras de cálculo visíveis e escolha de gráficos guiada pelas comparações que o usuário precisa fazer.',
          href: '/blog/organizar-dados-antes-dashboard/',
          readTime: '3 min',
          category: 'Análise de dados',
        },
      },
      {
        id: 'm6-a2',
        slug: 'miniprojeto-diagnostico-vendas',
        title: 'Miniprojeto Gratuito: Diagnóstico de Vendas sem decorar código',
        duration: '22 min',
        youtubeId: 'q4hPo83-Buo',
        prototypeSourceTitle: 'Curso MySQL #12 - SELECT (Parte 2) — Curso em Vídeo',
        objective:
          'Aplicar as 5 etapas do Loop do Analista com IA em um cenário completo de vendas: regra de KPI, SQL, checagem em Python e resumo executivo.',
        realProblem:
          'A gestão pergunta por que o faturamento caiu em uma filial específica — você precisa separar queda de volume, queda de ticket médio e entregas para recomendar o próximo passo.',
        takeaways: [
          'Executar o fluxo completo: Regra de KPI -> SQL auditado -> Alerta MoM em Python -> Resumo em 3 blocos.',
          'Provar com números que o diagnóstico fecha contra a base bruta antes de apresentar.',
          'Documentar o estudo como seu primeiro caso técnico explicado de forma clara e defendível.',
        ],
        auditChecklist: [
          'Os 4 indicadores (faturamento líquido, pedidos válidos, ticket médio e recorrência) têm regra documentada?',
          'A soma do SQL e do script Python fecha centavo por centavo para o mesmo recorte?',
          'Os alertas de queda acima de 15% foram conferidos para descartar falta de carga ou mês incompleto?',
          'A entrega final fecha com resumo executivo, causa provável e próximo passo prático?',
        ],
        promptTemplate: `Vou fechar um miniprojeto de diagnóstico de vendas usando os números já validados abaixo:
[COLE APENAS TABELA AGREGADA POR FILIAL E MÊS — SEM DADOS DE CLIENTES]

Organize a entrega executiva em 3 blocos curtos:
1. Resumo executivo (o que subiu, o que caiu e qual filial explicou a maior parte da variação).
2. Causas prováveis (volume de pedidos vs. ticket médio).
3. Próximo passo concreto para investigação da equipe comercial esta semana.`,
        practiceTask:
          'Siga o roteiro completo no artigo do blog, reproduza a análise com dados fictícios e use o checklist desta aula para validar cada número.',
        article: {
          status: 'published',
          title: 'Como estruturar uma análise de vendas com SQL e Python do zero',
          summary:
            'Acompanhe o artigo completo que serve de guia escrito para este miniprojeto: da tabela de regras ao SQL, Python e recomendação final.',
          href: '/blog/como-analisar-vendas-com-sql-e-python/',
          readTime: '5 min',
          category: 'Análise de dados',
        },
      },
    ],
  },
];

let orderCounter = 0;

export const courseModules: CourseModule[] = rawModules.map((mod) => ({
  id: mod.id,
  code: mod.code,
  title: mod.title,
  goal: mod.goal,
  lessons: mod.lessons.map((lesson) => {
    orderCounter += 1;
    return {
      ...lesson,
      order: orderCounter,
      moduleId: mod.id,
      moduleCode: mod.code,
      moduleTitle: mod.title,
    };
  }),
}));

export const allFreeLessons: CourseLesson[] = courseModules.flatMap((mod) => mod.lessons);

export function findLessonBySlug(slug: string | null): CourseLesson {
  if (!slug) return allFreeLessons[0];
  return allFreeLessons.find((lesson) => lesson.slug === slug) ?? allFreeLessons[0];
}
