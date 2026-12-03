import { InquiryForm } from '../components/InquiryForm';
import { PageIntro } from '../components/SiteFrame';

const modules = [
  ['Entender o problema', 'Transformar perguntas de negócio em indicadores, identificar fontes e checar a qualidade dos dados.'],
  ['Limpar e consultar dados', 'Organizar planilhas e usar SQL para filtrar, combinar e agregar tabelas.'],
  ['Construir uma análise', 'Explorar padrões, comparar grupos e automatizar etapas de preparação com Python.'],
  ['Visualizar e apresentar', 'Criar um painel em Power BI e explicar as conclusões com um projeto para o portfólio.'],
];

export default function Course() {
  return <>
    <PageIntro label="Curso em preparação" title="Formação Analista de Dados"><p>Aprenda a transformar uma pergunta de negócio em uma análise que alguém consegue usar. Com Pedro Figueiredo.</p><a className="button" href="#lista-de-interesse">Entrar na lista de interesse</a></PageIntro>
    <section className="section shell course-layout">
      <div><p className="eyebrow">Programa previsto</p><h2>Do primeiro dado à apresentação</h2><p>Para quem quer começar em análise de dados ou já trabalha com planilhas e quer avançar para SQL, Python e Power BI.</p><a className="text-link" href="/dashboard/">Explorar um exemplo de projeto</a></div>
      <ol className="module-list">{modules.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </section>
    <section id="lista-de-interesse" className="section contact-section"><div className="shell contact-layout">
      <div><p className="eyebrow">Primeira turma</p><h2>Receba as novidades</h2><p>Preencha seus dados para enviar seu interesse pelo WhatsApp e receber informações sobre abertura, datas e valores.</p></div>
      <InquiryForm course />
    </div></section>
  </>;
}
