import { projects } from '../data/catalog';

export function ProjectCards({ showAll = false }: { showAll?: boolean }) {
  const items = showAll ? projects : projects.slice(0, 3);
  return <div className="project-grid">
    {items.map(({ title, kind, description, tools, details, icon: Icon }) => <article className="project-card" key={title}>
      <div className="project-illustration" aria-hidden="true"><Icon size={52} strokeWidth={1.25} /></div>
      <div className="project-body">
        <p className="eyebrow">{kind}</p><h3>{title}</h3><p>{description}</p><p className="project-tools">{tools}</p>
        {showAll && <details className="project-detail"><summary>O que foi entregue</summary><p>{details}</p></details>}
      </div>
    </article>)}
  </div>;
}
