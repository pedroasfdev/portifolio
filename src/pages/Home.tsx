import { CircleGauge, CodeXml, Database, Layers3 } from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';
import { PriceChart, price } from '../components/PriceChart';
import { ProjectCards } from '../components/ProjectCards';
import preview from '../data/anp-preview.json';
import { githubUrl, services } from '../data/catalog';

export default function Home() {
  const current = preview[preview.length - 1];
  return <>
    <section className="hero dark">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Consultoria de dados e automação</p>
          <h1>Decisões mais claras.<br /><em>Menos trabalho manual.</em></h1>
          <p className="hero-description">Dashboards, automações e sistemas para equipes que precisam entender e melhorar a operação.</p>
          <div className="hero-actions"><a className="button" href="#contato">Conversar sobre meu projeto</a><a className="button button-outline" href="/projetos/">Ver projetos</a></div>
        </div>
        <a href="/dashboard/" className="hero-panel" aria-label="Explorar o dashboard interativo de preços de combustíveis">
          <div className="hero-panel-top"><span><CircleGauge size={18} /> Preços de combustíveis</span><span className="mono">ANP</span></div>
          <div className="hero-panel-content">
            <p className="mono panel-label">Gasolina comum · Minas Gerais</p>
            <div className="panel-value"><strong>{price(current.average)}</strong><span>por litro<br />outubro de 2026</span></div>
            <PriceChart points={preview} compact />
          </div>
          <div className="hero-panel-footer"><span>Jul–out de 2026</span><strong>Explorar dashboard</strong></div>
        </a>
      </div>
    </section>

    <section id="servicos" className="section shell">
      <div className="section-heading"><div><p className="eyebrow">Serviços</p><h2>Que problema você quer resolver?</h2></div></div>
      <div className="service-grid">{services.map(({ title, icon: Icon, description, examples }) => <article className="service-card" key={title}>
        <Icon size={28} strokeWidth={1.65} aria-hidden="true" /><h3>{title}</h3><p>{description}</p><span>{examples}</span>
      </article>)}</div>
    </section>

    <section id="trabalhos" className="section section-tint"><div className="shell">
      <div className="section-heading"><div><p className="eyebrow">Portfólio</p><h2>Projetos selecionados</h2></div><a className="text-link" href="/projetos/">Ver portfólio e demonstrações</a></div>
      <ProjectCards />
    </div></section>

    <section id="sobre" className="section shell about-layout">
      <div className="about-mark" aria-hidden="true"><img src="/marca.svg" width="108" height="108" alt="" /></div>
      <div><p className="eyebrow">Quem faz</p><h2>Pedro Figueiredo</h2>
        <p>Sou o consultor por trás do Ofício de Dados. Desenvolvo painéis, automações e sistemas internos para organizar informações e simplificar o trabalho da equipe.</p>
        <ul className="about-tools"><li><Database size={18} /> SQL e bancos de dados</li><li><Layers3 size={18} /> Power BI e DAX</li><li><CodeXml size={18} /> Python, TypeScript e React</li></ul>
        <a className="text-link" href={githubUrl}>Ver meu GitHub</a>
      </div>
    </section>

    <section className="section section-tint"><div className="shell feature-pair">
      <article><p className="eyebrow">Formação</p><h2>Curso de Analista de Dados</h2><p>Um percurso com SQL, visualização e um projeto para o portfólio.</p><a className="text-link" href="/curso/">Conhecer o curso</a></article>
      <article><p className="eyebrow">Blog</p><h2>Dados no trabalho</h2><p>Como escolher indicadores, automatizar processos e construir análises que alguém vai usar.</p><a className="text-link" href="/blog/">Ler os artigos</a></article>
    </div></section>

    <section id="contato" className="section dark"><div className="shell contact-layout">
      <div><p className="eyebrow">Contato</p><h2>Vamos falar do seu projeto?</h2><p>Conte como sua equipe trabalha hoje e o que você gostaria de melhorar.</p></div>
      <InquiryForm />
    </div></section>
  </>;
}
