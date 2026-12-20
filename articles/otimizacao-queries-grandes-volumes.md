---
title: "Como otimizar consultas analíticas em SQL para grandes volumes"
description: "Técnicas para reduzir o custo computacional em bancos de dados relacionais e colunares."
date: "2026-10-28"
published: true
featured: true
tags: ["sql", "dataengineering", "database", "analytics"]
canonical_url: "https://alcamargos.com/blog/otimizacao-queries-grandes-volumes"
devto_id: null
---

Consultas lentas encarecem a operação dos bancos analíticos e reduzem a confiabilidade dos painéis operacionais. A maioria dos gargalos vem do uso inadequado de partições, de subconsultas correlacionadas e de junções cartesianas implícitas.

## Onde reduzir o trabalho da consulta

1. **Filtragem antecipada (*predicate pushdown*).** Aplique os filtros antes do `JOIN` para que o menor número possível de linhas chegue à junção.
2. **Seleção de colunas.** Substitua `SELECT *` pela lista de colunas necessárias para aproveitar os índices colunares.
3. **Eliminação de partições (*partition pruning*).** Use as chaves exatas de partição física nas cláusulas `WHERE`.

## Exemplo de refatoração

A primeira consulta repete uma subconsulta correlacionada e faz varreduras redundantes na tabela de vendas. A versão refatorada conta os pedidos antes da junção.

```sql
-- Abordagem ineficiente com subselects repetitivos
SELECT customer_id, (SELECT count(*) FROM orders o WHERE o.customer_id = c.id) AS total_orders
FROM customers c
WHERE c.created_at >= '2026-01-01';

-- Abordagem refatorada com agregacao previa e JOIN indexado
WITH order_counts AS (
    SELECT customer_id, count(*) AS total_orders
    FROM orders
    GROUP BY customer_id
)
SELECT c.id, coalesce(oc.total_orders, 0) AS total_orders
FROM customers c
LEFT JOIN order_counts oc ON c.id = oc.customer_id
WHERE c.created_at >= '2026-01-01';
```

Essas técnicas costumam reduzir em mais de 60% tanto o tempo de execução quanto a leitura de disco.
