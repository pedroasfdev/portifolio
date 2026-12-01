import { useState } from 'react';
import { InquiryForm } from '../components/InquiryForm';
import { PriceChart, price } from '../components/PriceChart';
import preview from '../data/anp-preview.json';
import { githubUrl, projects, services, siteName } from '../data/catalog';

const featuredProjects = projects.filter((project) => project.featured);

function ProjectIndex() {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = featuredProjects[activeIndex];
  return <aside id="trabalhos" className="project-index" aria-labelledby="project-index-title">
    <h2 id="project-index-title" className="eyebrow">Do portfólio</h2>
    <div className="project-index-choices" role="group" aria-label="Projetos em destaque">
      {featuredProjects.map(({ id, title }, index) => <button key={id} type="button" aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)}>{title}</button>)}
    </div>
    <div className="project-index-note" aria-live="polite">
      <p className="mono">{project.kind} · {project.tools}</p>
      <p>{project.description}</p>
      <a className="text-link" href={`/projetos/#${project.id}`}>Ver este projeto</a>
    </div>
  </aside>;
}

export default function Home() {
  const current = preview[preview.length - 1];
  return <>
    <div className="shell front-page">
      <div className="masthead"><span>{siteName}</span><span className="mono">Consultoria de dados<br />e automação</span></div>
      <div className="front-grid">
        <section className="front-story" aria-labelledby="home-title">
          <p className="mono">Dados no trabalho</p>
          <h1 id="home-title">Toda planilha esconde <em>uma pergunta.</em></h1>
          <p className="front-deck">Dashboards, automações e sistemas para responder às perguntas que surgem na operação.</p>
          <div className="front-actions"><a className="text-link" href="/projetos/">Explorar os projetos</a><a className="text-link" href="#contato">Falar sobre meu projeto</a></div>
        </section>
        <ProjectIndex />
      </div>
      <div className="reading-line"><span className="mono">No blog</span><a href="/blog/indicadores-gestao-de-frotas/">Quais indicadores acompanhar na gestão de frotas?</a></div>
    </div>

    <section id="servicos" className="section shell editorial-columns">
      <div><p className="eyebrow">Serviços</p><h2>O que dá para resolver com dados?</h2></div>
      <ul className="service-index">{services.map(({ title, description, examples }) => <li key={title}>
        <h3>{title}</h3><div><p>{description}</p><p className="mono">{examples}</p></div>
      </li>)}</ul>
    </section>

    <section className="shell field-report" aria-labelledby="field-report-title">
      <div className="field-report-copy"><p className="eyebrow">Dados públicos · ANP</p><h2 id="field-report-title">Quanto custa abastecer?</h2><p>Compare o preço da gasolina, do etanol e do diesel entre estados e períodos em um painel interativo.</p><a className="text-link" href="/dashboard/">Explorar o dashboard</a></div>
      <figure className="field-report-chart">
        <figcaption className="mono">Gasolina comum · Minas Gerais</figcaption>
        <p className="field-report-value"><strong>{price(current.average)}</strong> <span>por litro em outubro de 2026</span></p>
        <PriceChart points={preview} compact />
      </figure>
    </section>

    <section id="sobre" className="section shell editorial-columns about-layout">
      <div><p className="eyebrow">Quem faz</p><h2>Pedro Figueiredo</h2><a className="text-link" href={githubUrl}>Ver meu GitHub</a></div>
      <div><p className="about-note">Sou o consultor por trás do Ofício de Dados. Desenvolvo painéis, automações e sistemas internos para organizar informações e simplificar o trabalho da equipe.</p><p className="mono">SQL · Power BI · Python · TypeScript</p></div>
    </section>

    <section className="shell reading-index" aria-label="Formação, artigos e ofertas">
      <article><p className="eyebrow">Formação</p><h3><a href="/curso/">Curso de Analista de Dados</a></h3><p>SQL, visualização e um projeto para o portfólio.</p></article>
      <article><p className="eyebrow">Blog</p><h3><a href="/blog/">Dados no trabalho</a></h3><p>Indicadores, automação e análise aplicada.</p></article>
      <article><p className="eyebrow">Ofertas</p><h3><a href="/promocoes/">Ferramentas e recursos</a></h3><p>Produtos e materiais para estudar e trabalhar com dados.</p></article>
    </section>

    <section id="contato" className="section contact-section"><div className="shell contact-layout">
      <div><p className="eyebrow">Contato</p><h2>Vamos falar do seu projeto?</h2><p>Conte como sua equipe trabalha hoje e o que você gostaria de melhorar.</p></div>
      <InquiryForm />
    </div></section>
  </>;
}
