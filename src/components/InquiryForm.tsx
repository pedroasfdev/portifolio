import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Mail, MessageCircle } from 'lucide-react';
import { siteEmail, whatsapp } from '../data/catalog';

export type InquiryPrefill = { text: string; id: number } | null;

export function InquiryForm({ course = false, prefill = null }: { course?: boolean; prefill?: InquiryPrefill }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setMessage(prefill.text);
    setSentUrl(null);
  }, [prefill]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const lines = course
      ? [
          'Olá, Pedro! Quero entrar na lista de interesse da Formação Analista de Dados.',
          `Nome: ${trimmedName}`,
          ...(trimmedEmail ? [`E-mail: ${trimmedEmail}`] : []),
        ]
      : [
          'Olá, Pedro! Vim pelo site Ofício de Dados e gostaria de conversar sobre um projeto.',
          `Nome: ${trimmedName}`,
          ...(trimmedEmail ? [`E-mail: ${trimmedEmail}`] : []),
          `Demanda: ${trimmedMessage}`,
        ];

    const url = whatsapp(lines.join('\n'));
    setSentUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  if (sentUrl) {
    return <div className="form-success" role="status">
      <Check size={24} />
      <strong>{course ? 'Mensagem pronta no WhatsApp.' : 'Conversa iniciada no WhatsApp.'}</strong>
      <p>Se a janela não abriu automaticamente, use o botão abaixo para enviar sua mensagem.</p>
      <div className="form-actions">
        <a className="button button-whatsapp" href={sentUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Abrir no WhatsApp</a>
        <button className="text-link link-button" type="button" onClick={() => setSentUrl(null)}>Editar mensagem</button>
      </div>
    </div>;
  }

  return <form className="inquiry-form" onSubmit={handleSubmit}>
    <div className="field-grid">
      <label>
        Nome
        <input
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          autoComplete="name"
          placeholder="Seu nome"
          maxLength={100}
        />
      </label>
      <label>
        {course ? 'E-mail' : 'E-mail (opcional)'}
        <input
          type="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required={course}
          autoComplete="email"
          placeholder="voce@exemplo.com"
          maxLength={254}
        />
      </label>
    </div>
    {!course && <label>
      O que você quer resolver?
      <textarea
        name="message"
        rows={4}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        required
        maxLength={3000}
        placeholder="Ex. Quero reunir as vendas das filiais em um painel."
      />
    </label>}
    <div className="form-actions">
      <button className="button button-whatsapp" type="submit">
        <MessageCircle size={18} />
        {course ? 'Entrar na lista pelo WhatsApp' : 'Enviar pelo WhatsApp'}
      </button>
      <a className="text-link" href={`mailto:${siteEmail}`}><Mail size={17} /> Prefiro por e-mail</a>
    </div>
  </form>;
}
