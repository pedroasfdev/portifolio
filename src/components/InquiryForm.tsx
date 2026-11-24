import { useForm, ValidationError } from '@formspree/react';
import { Check, MessageCircle } from 'lucide-react';
import { whatsapp } from '../data/catalog';

export function InquiryForm({ course = false }: { course?: boolean }) {
  const [state, submit] = useForm('xnnljgvn');
  const subject = course ? 'Interesse no curso de análise de dados' : 'Consulta de projeto de dados';
  const chatUrl = whatsapp(course
    ? 'Olá, Pedro! Quero saber quando abre a primeira turma de análise de dados.'
    : 'Olá, Pedro! Gostaria de conversar sobre um projeto de dados.');

  if (state.succeeded) return <div className="form-success" role="status">
    <Check size={24} /><strong>{course ? 'Interesse registrado.' : 'Mensagem enviada.'}</strong>
    <p>{course ? 'Vou usar seu e-mail para avisar sobre a turma.' : 'Vou responder pelo e-mail que você informou.'}</p>
  </div>;

  return <form className="inquiry-form" onSubmit={submit}>
    <input type="hidden" name="subject" value={subject} />
    <div className="field-grid">
      <label>Nome<input name="name" required autoComplete="name" placeholder="Seu nome" maxLength={100} /><ValidationError field="name" prefix="Nome" errors={state.errors} /></label>
      <label>E-mail<input type="email" name="email" required autoComplete="email" placeholder="voce@exemplo.com" maxLength={254} /><ValidationError field="email" prefix="E-mail" errors={state.errors} /></label>
    </div>
    {!course && <label>O que você quer resolver?<textarea name="message" rows={4} required maxLength={3000} placeholder="Ex. Quero reunir as vendas das filiais em um painel." /><ValidationError field="message" prefix="Mensagem" errors={state.errors} /></label>}
    {state.errors?.getFormErrors().length ? <p className="form-error" role="alert">O envio falhou. Tente novamente ou fale comigo pelo WhatsApp.</p> : null}
    <div className="form-actions">
      <button className="button" type="submit" disabled={state.submitting}>{state.submitting ? 'Enviando…' : course ? 'Quero receber novidades' : 'Enviar mensagem'}</button>
      <a className="text-link" href={chatUrl}><MessageCircle size={18} /> WhatsApp</a>
    </div>
  </form>;
}
