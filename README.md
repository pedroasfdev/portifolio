# Ofício de Dados

Site institucional em React e Vite, com HTML gerado no build, e blog estático em Astro. O resultado completo fica em `dist/`.

## Desenvolvimento

```sh
npm ci
npm run dev
```

Para editar o blog em separado, execute `npm --prefix blog ci` e `npm run dev:blog`, depois abra `/blog/` no endereço exibido. Para conferir o site e o blog juntos, execute `npm run build` e `npx wrangler dev --local`.

## Publicar uma oferta

Edite `src/data/ofertas.json` e adicione um registro ao array. Exemplo de rascunho:

```json
{
  "id": "livro-estatistica",
  "title": "Título do livro",
  "description": "Em que situação o material ajuda quem estuda dados.",
  "category": "Livros",
  "merchant": "Nome da loja",
  "url": "https://example.com/seu-link-de-afiliado",
  "price": "R$ 59,90",
  "published": false
}
```

Use um `id` diferente para cada oferta, substitua a URL de exemplo e mude `published` para `true` antes de publicar. `price` é opcional. Para retirar uma oferta vencida, mude `published` para `false`. Refaça o build e publique a nova versão para atualizar a página `/promocoes/`.

## Blog, dashboard e contato

- Os artigos ficam em `blog/src/content/blog/`. Use `draft: true` para um rascunho.
- O painel `/dashboard/` carrega `public/dados/precos-anp.json`. `python3 scripts/importar-anp.py` reproduz o recorte de julho a outubro de 2026 a partir da ANP, incluindo os números da prévia da home.
- O contato e a lista de interesse montam a mensagem com os dados preenchidos e abrem a conversa diretamente no WhatsApp (com alternativa de e-mail).

## Deploy no Cloudflare existente

O push para `master` aciona o deploy automático. O build instala as dependências do blog pelo lockfile e gera `dist/` com o site, `/blog/`, RSS e sitemaps. O Wrangler usa a configuração do projeto em `wrangler.jsonc`.
