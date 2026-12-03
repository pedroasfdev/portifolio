import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import links from '../../shared/navigation.json';
import { githubUrl, siteEmail, siteName } from '../data/catalog';
import { WhatsAppFloating } from './WhatsAppFloating';

function Brand() {
  return <a className="brand" href="/"><img src="/marca.svg" alt="" width="25" height="25" />{siteName}</a>;
}

function Navigation({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return links.map(([label, href]) => <a key={href} href={href} onClick={onNavigate} aria-current={pathname === href ? 'page' : undefined}>{label}</a>);
}

export function SiteFrame({ pathname, children }: { pathname: string; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-bar" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuToggle.current?.focus();
      }
    }}>
      <div className="shell nav-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navegação principal"><Navigation pathname={pathname} /></nav>
        <a className="nav-contact" href="/#contato">Contato</a>
        <button ref={menuToggle} className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <nav id="mobile-nav" className="shell mobile-nav" hidden={!menuOpen} aria-label="Navegação móvel">
        <Navigation pathname={pathname} onNavigate={() => setMenuOpen(false)} />
        <a href="/#contato" onClick={() => setMenuOpen(false)}>Contato</a>
      </nav>
    </header>
    <main id="conteudo">{children}</main>
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div><Brand /><p>Consultoria de dados por Pedro Figueiredo.</p></div>
        <div className="footer-links"><a href="/#sobre">Sobre mim</a><a href="/projetos/">Projetos</a><a href="/dashboard/">Dashboard</a><a href="/blog/">Blog</a><a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a><a href={`mailto:${siteEmail}`}>E-mail</a></div>
      </div>
    </footer>
    <WhatsAppFloating />
  </>;
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <header className="shell page-intro">
    <div><p className="eyebrow">{label}</p><h1>{title}</h1></div><div className="intro-copy">{children}</div>
  </header>;
}
