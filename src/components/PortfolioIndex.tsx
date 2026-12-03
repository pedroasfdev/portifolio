import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { projects } from '../data/catalog';

type SelectedProject = { title: string; image: string; imageAlt: string };

export function PortfolioIndex() {
  const [selected, setSelected] = useState<SelectedProject | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return <>
    <div className="portfolio-index">
      {projects.map(({ id, title, kind, image, imageAlt, description, tools, details }) => <article className="portfolio-entry" id={id} key={id}>
        <div>
          <p className="eyebrow">{kind}</p>
          <h3>{title}</h3>
        </div>
        <button
          type="button"
          className="project-preview"
          onClick={() => setSelected({ title, image, imageAlt })}
          aria-label={`Ampliar captura de tela do projeto ${title}`}
        >
          <img src={image} alt={imageAlt} loading="lazy" />
          <span className="project-zoom" aria-hidden="true"><Expand size={15} /> Ampliar</span>
        </button>
        <div>
          <p>{description}</p>
          <p className="mono project-tools">{tools}</p>
          <details className="project-detail"><summary>O que foi entregue</summary><p>{details}</p></details>
        </div>
      </article>)}
    </div>
    {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
      <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox-bar">
          <strong>{selected.title}</strong>
          <button type="button" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Fechar visualização"><X size={20} /></button>
        </div>
        <img src={selected.image} alt={selected.imageAlt} />
      </div>
    </div>}
  </>;
}
