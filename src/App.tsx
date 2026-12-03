import { PageIntro, SiteFrame } from './components/SiteFrame';
import { getPage } from './lib/pages';

export default function App({ pathname }: { pathname: string }) {
  const { view: Page, path } = getPage(pathname);
  return <SiteFrame pathname={path}>
    {Page ? <Page /> : <PageIntro label="Erro 404" title="Página não encontrada">
      <p>Confira o endereço ou volte ao início para continuar.</p>
      <a className="button" href="/">Voltar ao início</a>
    </PageIntro>}
  </SiteFrame>;
}
