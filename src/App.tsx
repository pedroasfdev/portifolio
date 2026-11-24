import { SiteFrame, PageIntro } from './components/SiteFrame';
import { siteName } from './data/catalog';
import Course from './pages/Course';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Offers from './pages/Offers';
import Portfolio from './pages/Portfolio';

const pages = {
  '/': { view: Home, title: `${siteName} | Consultoria de dados e automação`, description: 'Dashboards, automações e sistemas para equipes de gestão e operações. Consultoria de dados com Pedro Figueiredo.' },
  '/projetos/': { view: Portfolio, title: `Projetos e demonstrações | ${siteName}`, description: 'Conheça projetos de BI, automação e sistemas internos e explore cenários demonstrativos.' },
  '/dashboard/': { view: Dashboard, title: `Dashboard de preços de combustíveis | ${siteName}`, description: 'Explore preços de gasolina, etanol e diesel por estado e período com dados públicos da ANP.' },
  '/curso/': { view: Course, title: `Formação Analista de Dados | ${siteName}`, description: 'Conheça o programa previsto de análise de dados com SQL, Python e Power BI e entre na lista de interesse.' },
  '/promocoes/': { view: Offers, title: `Ferramentas e ofertas | ${siteName}`, description: 'Produtos, livros e recursos selecionados para estudar e trabalhar com dados.' },
};
const notFound = {
  view: () => <PageIntro label="Erro 404" title="Página não encontrada"><p>Confira o endereço ou volte ao início para continuar.</p><a className="button" href="/">Voltar ao início</a></PageIntro>,
  title: `Página não encontrada | ${siteName}`,
  description: 'Página não encontrada.',
};

export const pagePaths = Object.keys(pages);

export function getPage(pathname: string) {
  const path = pathname.replace(/\/+$/, '') + '/';
  const found = Object.hasOwn(pages, path);
  const page = found ? pages[path as keyof typeof pages] : notFound;
  return { ...page, path, found };
}

export default function App({ pathname }: { pathname: string }) {
  const { view: Page, path } = getPage(pathname);
  return <SiteFrame pathname={path}><Page /></SiteFrame>;
}
