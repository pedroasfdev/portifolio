import { useState } from 'react';
import { Tag } from 'lucide-react';
import { PageIntro } from '../components/SiteFrame';
import offersData from '../data/ofertas.json';

export type Offer = {
  id: string;
  title: string;
  description: string;
  category: string;
  merchant: string;
  url: string;
  published: boolean;
  price?: string;
};

const offers: Offer[] = offersData;
const publishedOffers = offers.filter(({ published }) => published);
const categories = [...new Set(publishedOffers.map(({ category }) => category))].sort((a, b) => a.localeCompare(b, 'pt-BR'));

export default function Offers() {
  const [category, setCategory] = useState('');
  const visibleOffers = publishedOffers.filter((offer) => !category || offer.category === category);

  return <>
    <PageIntro label="Ofertas" title="Ferramentas e ofertas"><p>Produtos, livros e recursos para estudar e trabalhar com dados.</p></PageIntro>
    <section className="section shell">
      <p className="affiliate-note">Alguns links são de afiliados. Posso receber uma comissão se você comprar por eles.</p>
      {publishedOffers.length ? <>
        {categories.length > 1 && <label className="offer-filter">Categoria <select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">Todas</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>}
        <div className="project-grid">{visibleOffers.map((offer) => <article className="offer-card" key={offer.id}>
          <p className="eyebrow">{offer.category}</p><h2>{offer.title}</h2><p>{offer.description}</p>
          {offer.price && <p className="offer-price">{offer.price}</p>}
          <a className="button button-dark" href={offer.url} target="_blank" rel="sponsored noopener noreferrer">Ver em {offer.merchant}</a>
        </article>)}</div>
      </> : <div className="empty-offers"><Tag size={30} aria-hidden="true" /><h2>Nenhuma oferta publicada</h2><p>Enquanto isso, explore materiais gratuitos no blog.</p><a className="text-link" href="/blog/">Ler o blog</a></div>}
    </section>
  </>;
}
