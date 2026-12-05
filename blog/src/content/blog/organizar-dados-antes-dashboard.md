---
title: "Como organizar os dados antes de criar um dashboard"
description: "Defina a pergunta, a granularidade e as regras dos indicadores antes de montar os gráficos."
publishedAt: 2026-11-24
category: "Análise de dados"
tags: ["dashboards", "modelagem", "indicadores"]
cover: "/blog/capa-analise.png"
coverAlt: "Ilustração de uma tabela com uma linha em destaque"
courseLesson:
  slug: "tabela-fato-vs-dimensao"
  moduleLabel: "Módulo 3 · Modelagem"
  title: "Por que um tabelão único destrói seus números: Tabela Fato vs. Dimensão"
---

Antes de escolher os gráficos, defina as perguntas que o painel precisa responder. Se a gestão quer acompanhar atrasos, por exemplo, vale acertar o que conta como entrega atrasada, qual data serve de referência e como tratar pedidos cancelados.

## Descubra o que cada linha representa

Uma linha pode representar um pedido, um item ou uma tentativa de entrega. Misturar essas três unidades pode duplicar valores e mudar o denominador de um percentual. Documente a granularidade e a chave de cada tabela antes de cruzar as fontes.

## Faça uma checagem pequena e rastreável

Escolha um período curto e compare o total do dashboard com um relatório conhecido. Caso os valores divirjam, salve exemplos e verifique duplicatas, datas fora do padrão, registros sem área responsável e cálculos com filtros diferentes. Corrija as regras na origem ou deixe o tratamento documentado no preparo dos dados.

## Registre as regras do painel

Para cada indicador, descreva de onde vem o dado, quem responde por ele, quando é atualizado e o que fica fora do cálculo. No [painel de combustíveis](/dashboard/), por exemplo, cada preço coletado tem o mesmo peso na média. Se você calcular primeiro a média de cada município e depois tirar a média dessas médias, muda a pergunta e possivelmente o resultado.

Uma vez acordadas as regras, escolha os gráficos olhando para o que as pessoas precisam comparar ao abrir o painel.
