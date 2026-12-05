import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  Check,
  Cpu,
  Expand,
  FileSpreadsheet,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MessageCircle,
  PanelsTopLeft,
  Workflow,
  Wrench,
  X,
} from 'lucide-react';
import { InquiryForm, type InquiryPrefill } from '../components/InquiryForm';
import { PriceChart } from '../components/PriceChart';
import { fullMonthLabel, price } from '../lib/format';
import preview from '../data/anp-preview.json';
import {
  experienceHighlights,
  githubUrl,
  linkedinUrl,
  processSteps,
  profileStack,
  projects,
  quickInquiryTopics,
  services,
  siteEmail,
  whatsapp,
} from '../data/catalog';

const flows = [
  {
    name: 'Relatórios', project: 'bi-logistica',
    input: ['Planilhas das filiais', 'Exportações de vendas que chegam em arquivos separados.'],
    process: ['Validar e consolidar vendas', 'Padronizar colunas, encontrar duplicatas e combinar as fontes.'],
    output: ['Resumo diário atualizado', 'Um painel com os mesmos indicadores para todas as filiais.'],
  },
  {
    name: 'Frotas', project: 'gestao-de-frotas',
    input: ['Abastecimentos e manutenção', 'Registros de quilometragem, gastos e veículos.'],
    process: ['Cruzar registros por veículo', 'Juntar os custos por período e calcular o gasto por quilômetro.'],
    output: ['Painel de custo por quilômetro', 'Uma visão para investigar variações por veículo e período.'],
  },
  {
    name: 'Estoque', project: 'controle-de-almoxarifado',
    input: ['Histórico de vendas e saldos', 'Saídas por produto e quantidades disponíveis em estoque.'],
    process: ['Comparar demanda e disponibilidade', 'Identificar itens com maior risco de faltar.'],
    output: ['Proposta de reposição', 'Uma lista de compras priorizada para revisão da equipe.'],
  },
];

const serviceIcons = [ChartNoAxesCombined, Workflow, PanelsTopLeft, Cpu];

const resourceItems = [
  {
    eyebrow: 'Curso gratuito',
    title: 'Análise de Dados com IA',
    href: '/curso/',
    icon: GraduationCap,
    description: 'Trilha gratuita com videoaulas práticas conectadas a artigos de problemas reais do blog.',
    cta: 'Acessar trilha gratuita',
  },
  {
    eyebrow: 'Blog',
    title: 'Dados no trabalho',
    href: '/blog/',
    icon: BookOpen,
    description: 'Artigos sobre indicadores, automação de planilhas, sistemas internos e organização de dados.',
    cta: 'Ler os artigos',
  },
  {
    eyebrow: 'Ofertas',
    title: 'Ferramentas e recursos',
    href: '/promocoes/',
    icon: Wrench,
    description: 'Seleção de livros, equipamentos e materiais recomendados para estudar e trabalhar com dados.',
    cta: 'Ver recomendações',
  },
];

type SelectedProject = { title: string; image: string; imageAlt: string };

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [lightboxProject, setLightboxProject] = useState<SelectedProject | null>(null);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill>(null);

  const flow = flows[activeIndex];
  const steps = [
    { label: 'Entrada', icon: FileSpreadsheet, content: flow.input },
    { label: 'Processo', icon: Workflow, content: flow.process },
    { label: 'Entrega', icon: ChartNoAxesCombined, content: flow.output },
  ];
  const current = preview[preview.length - 1];
  const activeProject = projects[activeProjectIndex];

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxProject]);

  function selectInquiryTopic(text: string, label?: string) {
    setActiveTopic(label ?? null);
    setInquiryPrefill({ text, id: Date.now() });
  }

  return <>
    <section className="shell workshop-hero" aria-labelledby="workshop-title">
      <div className="workshop-heading">
        <div><p className="eyebrow">Consultoria de dados e automação</p><h1 id="workshop-title">O que você quer tirar do manual?</h1></div>
        <p>Escolha uma situação para ver quais dados entram, o que fazemos com eles e o que a sua equipe recebe.</p>
      </div>
      <div className="workbench" aria-label="Exemplos de projeto">
        <div className="bench-switcher" role="group" aria-label="Situações de trabalho">
          {flows.map(({ name }, index) => <button type="button" key={name} aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)}>{name}</button>)}
        </div>
        <div className="bench-flow" aria-live="polite">
          {steps.map(({ label, icon: Icon, content: [title, description] }) => <div className="bench-step" key={label}>
            <div className="bench-step-top"><span className="mono">{label}</span><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></div>
            <div><h2>{title}</h2><p>{description}</p></div>
          </div>)}
        </div>
      </div>
      <div className="workshop-actions"><a className="button" href="#contato">Falar sobre meu projeto</a><a className="text-link" href={`/projetos/#${flow.project}`}>Ver projeto relacionado</a><span className="mono">Consultoria remota · Pedro Figueiredo</span></div>
    </section>

    <section id="servicos" className="section section-tint">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Serviços</p>
            <h2>O que posso construir</h2>
          </div>
          <div className="section-heading-aside">
            <p>Soluções sob medida para tirar processos do manual, consolidar bancos de dados e dar clareza aos números da operação.</p>
            <a className="button" href="#contato">Solicitar diagnóstico</a>
          </div>
        </div>
        <ul className="service-grid">
          {services.map(({ number, title, problem, description, deliverables, examples, prefill }, index) => {
            const Icon = serviceIcons[index] ?? ChartNoAxesCombined;
            return (
              <li className="service-card" key={title}>
                <div className="service-card-head">
                  <span className="service-num mono">{number}</span>
                  <span className="service-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
                </div>
                <h3>{title}</h3>
                <p className="service-problem">{problem}</p>
                <p className="service-desc">{description}</p>
                <ul className="service-deliverables">
                  {deliverables.map((item) => (
                    <li key={item}><Check size={14} aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
                <div className="service-card-foot">
                  <p className="mono">{examples}</p>
                  <a
                    className="service-cta"
                    href="#contato"
                    onClick={() => selectInquiryTopic(prefill, title)}
                  >
                    <span>Solicitar este serviço</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="process-strip" aria-label="Como funciona o projeto">
          {processSteps.map(({ step, title, description }) => (
            <div className="process-step" key={step}>
              <span className="mono">{step}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="trabalhos" className="section" aria-labelledby="workshop-projects-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Portfólio</p>
            <h2 id="workshop-projects-title">Trabalhos realizados</h2>
          </div>
          <div className="section-heading-aside">
            <p>Passe o mouse nos projetos para explorar as telas reais.</p>
            <a className="text-link" href="/projetos/">Ver todos os projetos <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="portfolio-showcase">
          <div className="showcase-list" role="group" aria-label="Lista de projetos realizados">
            {projects.map(({ id, title, kind }, index) => (
              <button
                key={id}
                type="button"
                className="showcase-item"
                aria-pressed={activeProjectIndex === index}
                onMouseEnter={() => setActiveProjectIndex(index)}
                onFocus={() => setActiveProjectIndex(index)}
                onClick={() => setActiveProjectIndex(index)}
              >
                <span className="mono showcase-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="showcase-item-meta">
                  <strong>{title}</strong>
                  <span className="mono">{kind}</span>
                </span>
                <ArrowRight size={17} className="showcase-arrow" aria-hidden="true" />
              </button>
            ))}
          </div>
          <article className="showcase-stage" aria-live="polite">
            <div className="showcase-stage-bar">
              <span className="mono">{activeProject.kind}</span>
              <span className="mono showcase-tools">{activeProject.tools}</span>
            </div>
            <button
              type="button"
              className="showcase-media"
              onClick={() => setLightboxProject({ title: activeProject.title, image: activeProject.image, imageAlt: activeProject.imageAlt })}
              aria-label={`Ampliar captura de tela do projeto ${activeProject.title}`}
            >
              <img src={activeProject.image} alt={activeProject.imageAlt} />
              <span className="project-zoom" aria-hidden="true"><Expand size={15} /> Ampliar tela</span>
            </button>
            <div className="showcase-copy">
              <div>
                <h3>{activeProject.title}</h3>
                <p>{activeProject.description}</p>
                <p className="showcase-details">{activeProject.details}</p>
              </div>
              <div className="showcase-actions">
                <a className="button" href={`/projetos/#${activeProject.id}`}>Ver caso completo</a>
                <a
                  className="text-link"
                  href="#contato"
                  onClick={() => selectInquiryTopic(`Olá, Pedro! Vi o projeto "${activeProject.title}" no seu portfólio e quero algo parecido para a minha operação.`)}
                >
                  Quero algo parecido <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>
        <div className="showcase-thumbs" role="group" aria-label="Miniaturas dos projetos">
          {projects.map(({ id, title, image, imageAlt }, index) => (
            <button
              key={id}
              type="button"
              className="showcase-thumb"
              aria-pressed={activeProjectIndex === index}
              aria-label={`Selecionar projeto ${title}`}
              onMouseEnter={() => setActiveProjectIndex(index)}
              onClick={() => setActiveProjectIndex(index)}
            >
              <img src={image} alt={imageAlt} loading="lazy" />
              <span>{title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>

    <section className="section section-tint" aria-labelledby="data-demo-title">
      <div className="shell demo-showcase">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Prova prática · Dados públicos da ANP</p>
            <h2 id="data-demo-title">Teste um painel real no navegador</h2>
          </div>
          <p>Antes de contratar, explore um dashboard interativo funcionando ao vivo sobre a série pública de combustíveis.</p>
        </div>
        <div className="data-demo">
          <div className="data-demo-copy">
            <p className="eyebrow">Painel interativo</p>
            <h3>Quanto custa abastecer?</h3>
            <p>Compare preços de gasolina, etanol e diesel por estado, município e período sem precisar baixar planilhas.</p>
            <a className="button" href="/dashboard/">Explorar o dashboard</a>
          </div>
          <figure className="data-demo-chart">
            <figcaption className="mono">Gasolina comum · Minas Gerais</figcaption>
            <p className="data-demo-value"><strong>{price(current.average)}</strong><span>por litro em {fullMonthLabel(current.month)}</span></p>
            <PriceChart points={preview} compact />
          </figure>
        </div>
        <div className="demo-highlights">
          <article className="demo-highlight">
            <span className="mono">01 · Base oficial</span>
            <h3>Dados reais da ANP</h3>
            <p>Consulta direta por estado, município e combustível em uma série tratada e pronta para leitura.</p>
          </article>
          <article className="demo-highlight">
            <span className="mono">02 · Interativo</span>
            <h3>Filtros e ranking ao vivo</h3>
            <p>Compare gasolina comum, etanol e diesel S10 com variação percentual no período e extremos por localidade.</p>
          </article>
          <article className="demo-highlight">
            <span className="mono">03 · Aplicável ao seu caso</span>
            <h3>Mesma lógica no seu negócio</h3>
            <p>O mesmo cuidado visual e analítico aplicado às suas vendas, custos operacionais, frotas ou estoque.</p>
          </article>
        </div>
      </div>
    </section>

    <section id="sobre" className="section">
      <div className="shell about-showcase">
        <div className="about-profile">
          <p className="eyebrow">Quem faz · Atendimento 100% remoto</p>
          <h2>Pedro Figueiredo</h2>
          <p className="about-role">Analista de Dados &amp; Desenvolvedor Full Stack · Sistemas de Informação (UFOP)</p>
          <p className="about-bio">
            Sou o consultor por trás do Ofício de Dados, atuando de forma remota para empresas em todo o Brasil. Trabalho na ponte entre análise de dados, engenharia de banco e desenvolvimento web para transformar operações manuais em fluxos confiáveis.
          </p>
          <p className="about-bio">
            Tenho experiência prática com migração e validação de dados entre sistemas ERP, construção de dashboards em Power BI, automações com Python e Pandas e criação de sistemas internos completos com React, Node.js e bancos SQL.
          </p>
          <div className="about-facts">
            <div>
              <strong>100% remoto</strong>
              <span>Atendimento direto para todo o Brasil</span>
            </div>
            <div>
              <strong>UFOP · 2025</strong>
              <span>Bacharel em Sistemas de Informação</span>
            </div>
            <div>
              <strong>Ponta a ponta</strong>
              <span>Do banco de dados à tela da equipe</span>
            </div>
          </div>
          <div className="about-links">
            <a
              className="button button-whatsapp"
              href={whatsapp('Olá, Pedro! Vi seu portfólio e quero conversar sobre um projeto.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" /> Falar no WhatsApp
            </a>
            <a className="text-link" href={linkedinUrl} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
            <a className="text-link" href={githubUrl} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>
            <a className="text-link" href={`mailto:${siteEmail}`}><Mail size={16} aria-hidden="true" /> E-mail</a>
          </div>
        </div>
        <div className="about-credentials">
          <div className="credential-block">
            <p className="eyebrow">Trajetória prática</p>
            <ul className="experience-list">
              {experienceHighlights.map(({ period, role, place, summary }) => (
                <li className="experience-item" key={`${role}-${period}`}>
                  <div className="experience-meta">
                    <span className="mono">{period}</span>
                    <span className="mono">{place}</span>
                  </div>
                  <h3>{role}</h3>
                  <p>{summary}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="credential-block">
            <p className="eyebrow">Principais tecnologias</p>
            <div className="stack-groups">
              {profileStack.map(({ group, items }) => (
                <div className="stack-group" key={group}>
                  <span className="mono">{group}</span>
                  <div className="stack-tags">
                    {items.map((item) => <span className="stack-tag mono" key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section section-tint" aria-label="Formação, artigos e ofertas">
      <div className="shell resource-showcase">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Conteúdo e recursos</p>
            <h2>Aprofunde em dados e ferramentas</h2>
          </div>
          <p>Além da consultoria, mantenho artigos práticos, formação em análise de dados e recomendações de materiais.</p>
        </div>
        <div className="resource-grid">
          {resourceItems.map(({ eyebrow, title, href, icon: Icon, description, cta }) => (
            <article className="resource-card" key={title}>
              <div className="resource-card-top">
                <p className="eyebrow">{eyebrow}</p>
                <span className="resource-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.8} /></span>
              </div>
              <h3><a href={href}>{title}</a></h3>
              <p>{description}</p>
              <a className="resource-cta" href={href}>
                <span>{cta}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="contato" className="section contact-section">
      <div className="shell contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">Contato · Trabalho remoto</p>
          <h2>Vamos falar do seu projeto?</h2>
          <p>Conte como sua equipe trabalha hoje, quais dados vocês usam e o que gostariam de automatizar ou visualizar.</p>
          <ul className="contact-promises">
            <li><Check size={16} aria-hidden="true" /><span>Conversa direta comigo, sem intermediários</span></li>
            <li><Check size={16} aria-hidden="true" /><span>Diagnóstico inicial sem compromisso para entender o cenário</span></li>
            <li><Check size={16} aria-hidden="true" /><span>Proposta com escopo claro, código e documentação entregues</span></li>
          </ul>
          <div className="topic-picker">
            <p className="mono">Atalhos de demanda (clique para preencher):</p>
            <div className="topic-chips" role="group" aria-label="Atalhos de assunto">
              {quickInquiryTopics.map(({ label, text }) => (
                <button
                  key={label}
                  type="button"
                  className="topic-chip"
                  aria-pressed={activeTopic === label}
                  onClick={() => selectInquiryTopic(text, label)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="contact-panel">
          <InquiryForm prefill={inquiryPrefill} />
        </div>
      </div>
    </section>

    {lightboxProject && <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightboxProject.title} onClick={() => setLightboxProject(null)}>
      <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox-bar">
          <strong>{lightboxProject.title}</strong>
          <button type="button" className="lightbox-close" onClick={() => setLightboxProject(null)} aria-label="Fechar visualização"><X size={20} /></button>
        </div>
        <img src={lightboxProject.image} alt={lightboxProject.imageAlt} />
      </div>
    </div>}
  </>;
}
