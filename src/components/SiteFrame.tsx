import { useState } from 'react';
import type { ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { githubUrl, siteEmail, siteName } from '../data/catalog';

const links = [
  ['Serviços', '/#servicos'], ['Projetos', '/projetos/'], ['Dashboard', '/dashboard/'],
  ['Curso', '/curso/'], ['Blog', '/blog/'], ['Ofertas', '/promocoes/'],
];

export function Brand() {
  return <a className="brand" href="/" aria-label={`${siteName} — início`}>
    <img src="/marca.svg" alt="" width="38" height="38" />
    <span>Ofício <span>de Dados</span></span>
  </a>;
}

function Navigation({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return links.map(([label, href]) => <a key={href} href={href} onClick={onNavigate} aria-current={pathname === href ? 'page' : undefined}>{label}</a>);
}

export function SiteFrame({ pathname, children }: { pathname: string; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-bar" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    }}>
      <div className="shell nav-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navegação principal"><Navigation pathname={pathname} onNavigate={() => setMenuOpen(false)} /></nav>
        <a className="button button-small nav-contact" href="/#contato">Fale comigo</a>
        <button id="menu-toggle" className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <nav id="mobile-nav" className="shell mobile-nav" hidden={!menuOpen} aria-label="Navegação móvel">
        <Navigation pathname={pathname} onNavigate={() => setMenuOpen(false)} />
        <a href="/#contato" onClick={() => setMenuOpen(false)}>Fale comigo</a>
      </nav>
    </header>
    <main id="conteudo">{children}</main>
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div><Brand /><p>Consultoria de dados por Pedro Figueiredo.</p></div>
        <div className="footer-links"><a href="/#sobre">Sobre mim</a><a href={githubUrl}>GitHub</a><a href={`mailto:${siteEmail}`}>E-mail</a></div>
      </div>
    </footer>
  </>;
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <section className="page-intro dark"><div className="shell">
    <p className="eyebrow">{label}</p><h1>{title}</h1><div className="intro-copy">{children}</div>
  </div></section>;
}
