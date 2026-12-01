import { projects } from '../data/catalog';

export function PortfolioIndex() {
  return <div className="portfolio-index">
    {projects.map(({ id, title, kind, description, tools, details }) => <article className="portfolio-entry" id={id} key={id}>
      <div><p className="eyebrow">{kind}</p><h3>{title}</h3></div>
      <div><p>{description}</p><p className="mono project-tools">{tools}</p><details className="project-detail"><summary>O que foi entregue</summary><p>{details}</p></details></div>
    </article>)}
  </div>;
}
