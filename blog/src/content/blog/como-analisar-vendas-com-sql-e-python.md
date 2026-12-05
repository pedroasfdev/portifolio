---
title: "Como estruturar uma análise de vendas com SQL e Python do zero"
description: "Veja um roteiro prático para sair de uma base bruta de pedidos até indicadores confiáveis de faturamento, ticket médio e recorrência."
publishedAt: 2026-12-02
category: "Análise de dados"
tags: ["SQL", "Python", "análise de dados", "vendas"]
cover: "/blog/capa-analise.png"
coverAlt: "Ilustração de uma tabela de dados estruturada com destaque nos principais indicadores"
featured: true
courseLesson:
  slug: "ler-query-sql-com-ia"
  moduleLabel: "Módulo 2 · SQL com IA"
  title: "Como passar o schema para a IA e ler uma query SQL sem decorar comandos"
---

Quando uma equipe pede uma "análise de vendas", o pedido raramente significa apenas somar o faturamento do mês. Na prática, o que ajuda a gestão a agir é entender **de onde veio a variação**: caiu o volume de pedidos, mudou o mix de produtos ou o ticket médio encolheu em alguma filial?

Neste roteiro de exemplo, passamos pelas etapas essenciais para transformar uma tabela bruta de pedidos em números auditáveis usando `SQL` e `Python`.

## 1. Defina os indicadores e as regras antes do código

Antes de abrir o banco de dados, vale registrar em uma tabela curta o que entra e o que fica fora de cada métrica. Isso evita discussões depois que o painel já está pronto.

| Indicador | Fórmula | Regra de corte |
| --- | --- | --- |
| Faturamento líquido | Soma de `valor_liquido` | Apenas pedidos com status `faturado` |
| Pedidos válidos | Contagem distinta de `pedido_id` | Exclui cancelados e devoluções totais |
| Ticket médio | Faturamento líquido ÷ pedidos válidos | Calculado no período e por filial |
| Recorrência mensal | Clientes com 2+ pedidos ÷ clientes ativos | Considera janela de 90 dias |

> Uma métrica simples com regra clara vale mais do que dez gráficos bonitos cujos números ninguém consegue conferir.

## 2. Faça a agregação inicial direto no SQL

Deixe o banco de dados fazer o trabalho pesado de filtrar, remover pedidos cancelados e agrupar por mês e filial. Assim você traz para o Python uma tabela menor, limpa e reproduzível.

```sql
WITH pedidos_validos AS (
  SELECT
    DATE_TRUNC('month', data_pedido)::date AS mes,
    filial,
    pedido_id,
    cliente_id,
    valor_liquido
  FROM vendas.pedidos
  WHERE status = 'faturado'
    AND data_pedido >= DATE '2026-01-01'
)
SELECT
  mes,
  filial,
  COUNT(DISTINCT pedido_id) AS total_pedidos,
  COUNT(DISTINCT cliente_id) AS clientes_ativos,
  SUM(valor_liquido) AS faturamento,
  ROUND(SUM(valor_liquido) / NULLIF(COUNT(DISTINCT pedido_id), 0), 2) AS ticket_medio
FROM pedidos_validos
GROUP BY mes, filial
ORDER BY mes, filial;
```

Repare no uso de `NULLIF(..., 0)` para evitar divisão por zero e de `COUNT(DISTINCT pedido_id)` caso a tabela tenha mais de uma linha por item do pedido.

## 3. Calcule variação mensal e valide anomalias em Python

Com o resumo mensal em mãos, um script curto em `Python` ajuda a calcular a variação mês contra mês (`MoM`) e sinalizar rapidamente qualquer filial com queda brusca ou dado ausente.

```python
import pandas as pd

df = pd.read_csv("resumo_vendas_mensal.csv", parse_dates=["mes"])
df = df.sort_values(["filial", "mes"])

df["variacao_mom"] = (
    df.groupby("filial")["faturamento"].pct_change().round(4)
)

alertas = df[df["variacao_mom"] <= -0.15]
print("Quedas acima de 15% no mês:")
print(alertas[["mes", "filial", "faturamento", "variacao_mom"]])
```

## 4. Feche com uma leitura orientada à decisão

Ao apresentar o resultado para a equipe comercial ou para a diretoria, organize a entrega em três blocos curtos:

1. **Resumo executivo:** o que subiu, o que caiu e qual filial explicou a maior parte da diferença.
2. **Causas prováveis:** comparação lado a lado entre volume de pedidos e ticket médio.
3. **Próximo passo:** quais produtos, vendedores ou rotas merecem investigação nesta semana.

Se quiser ver um exemplo real de dados tratados virando visualização interativa no navegador, explore o [dashboard de preços de combustíveis](/dashboard/) ou confira os livros e recursos selecionados na aba de [ofertas](/promocoes/).
