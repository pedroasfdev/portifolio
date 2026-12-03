import { PageIntro } from '../components/SiteFrame';
import { PortfolioIndex } from '../components/PortfolioIndex';
import { scenarios } from '../data/catalog';

export default function Portfolio() {
  return <>
    <PageIntro label="Portfólio" title="Projetos e demonstrações"><p>Painéis, automações e sistemas para entender melhor o que acontece na operação e reduzir etapas manuais.</p></PageIntro>
    <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Trabalhos realizados</p><h2>Projetos selecionados</h2></div></div><PortfolioIndex /></section>
    <section className="section section-tint"><div className="shell">
      <div className="section-heading"><div><p className="eyebrow">Demonstrações</p><h2>Como a solução funcionaria</h2></div><p>As situações e os números a seguir são fictícios.</p></div>
      <div className="scenario-ledger">{scenarios.map((scenario) => <article className="scenario-entry" key={scenario.title}>
        <p className="eyebrow">{scenario.kind}</p><h3>{scenario.title}</h3>
        <div className="scenario-stat"><strong>{scenario.metric}</strong><span>{scenario.label}</span></div>
        <p>{scenario.description}</p>
      </article>)}</div>
    </div></section>
    <section className="section"><div className="shell split-end"><div><p className="eyebrow">Dados públicos</p><h2>Experimente um painel no navegador</h2><p>Compare preços de combustíveis por estado, mês e município usando dados da ANP.</p></div><a className="button" href="/dashboard/">Abrir dashboard</a></div></section>
  </>;
}
