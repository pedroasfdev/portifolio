import { useState } from 'react';
import { ChartNoAxesCombined, FileSpreadsheet, Workflow } from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';
import { PriceChart } from '../components/PriceChart';
import { fullMonthLabel, price } from '../lib/format';
import preview from '../data/anp-preview.json';
import { githubUrl, projects, services } from '../data/catalog';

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

const featuredProjects = projects.filter(({ id }) => flows.some(({ project }) => project === id));

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const flow = flows[activeIndex];
  const steps = [
    { label: 'Entrada', icon: FileSpreadsheet, content: flow.input },
    { label: 'Processo', icon: Workflow, content: flow.process },
    { label: 'Entrega', icon: ChartNoAxesCombined, content: flow.output },
  ];
  const current = preview[preview.length - 1];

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
      <div className="workshop-actions"><a className="button" href="#contato">Falar sobre meu projeto</a><a className="text-link" href={`/projetos/#${flow.project}`}>Ver projeto relacionado</a><span className="mono">Consultoria por Pedro Figueiredo</span></div>
    </section>

    <section id="servicos" className="shell section workshop-services">
      <div className="section-heading"><div><p className="eyebrow">Serviços</p><h2>O que posso construir</h2></div></div>
      <ul className="service-grid">{services.map(({ title, description, examples }) => <li key={title}>
        <h3>{title}</h3><p>{description}</p><p className="mono">{examples}</p>
      </li>)}</ul>
    </section>

    <section id="trabalhos" className="shell section workshop-projects" aria-labelledby="workshop-projects-title">
      <div><p className="eyebrow">Portfólio</p><h2 id="workshop-projects-title">Trabalhos realizados</h2><a className="text-link" href="/projetos/">Ver todos os projetos</a></div>
      <ul>{featuredProjects.map(({ id, title, kind }) => <li key={id}><a href={`/projetos/#${id}`}>{title}</a><span className="mono">{kind}</span></li>)}</ul>
    </section>

    <section className="section" aria-labelledby="data-demo-title">
      <div className="shell data-demo">
        <div className="data-demo-copy"><p className="eyebrow">Dados públicos · ANP</p><h2 id="data-demo-title">Quanto custa abastecer?</h2><p>Compare preços de gasolina, etanol e diesel por estado e período no painel interativo.</p><a className="button" href="/dashboard/">Explorar o dashboard</a></div>
        <figure className="data-demo-chart">
          <figcaption className="mono">Gasolina comum · Minas Gerais</figcaption>
          <p className="data-demo-value"><strong>{price(current.average)}</strong><span>por litro em {fullMonthLabel(current.month)}</span></p>
          <PriceChart points={preview} compact />
        </figure>
      </div>
    </section>

    <section id="sobre" className="shell section about-layout">
      <div><p className="eyebrow">Quem faz</p><h2>Pedro Figueiredo</h2><a className="text-link" href={githubUrl}>Ver meu GitHub</a></div>
      <div><p>Sou o consultor por trás do Ofício de Dados. Desenvolvo painéis, automações e sistemas internos para organizar informações e simplificar o trabalho da equipe.</p><p className="mono">SQL · Power BI · Python · TypeScript</p></div>
    </section>

    <section className="section" aria-label="Formação, artigos e ofertas">
      <div className="shell resource-grid">
        <article><p className="eyebrow">Formação</p><h3><a href="/curso/">Curso de Analista de Dados</a></h3><p>SQL, visualização e um projeto para o portfólio.</p></article>
        <article><p className="eyebrow">Blog</p><h3><a href="/blog/">Dados no trabalho</a></h3><p>Indicadores, automação e análise aplicada.</p></article>
        <article><p className="eyebrow">Ofertas</p><h3><a href="/promocoes/">Ferramentas e recursos</a></h3><p>Produtos e materiais para estudar e trabalhar com dados.</p></article>
      </div>
    </section>

    <section id="contato" className="section contact-section"><div className="shell contact-layout">
      <div><p className="eyebrow">Contato</p><h2>Vamos falar do seu projeto?</h2><p>Conte como sua equipe trabalha hoje e o que você gostaria de melhorar.</p></div>
      <InquiryForm />
    </div></section>
  </>;
}
