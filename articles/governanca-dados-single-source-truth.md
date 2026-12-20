---
title: "Governança de dados e a busca pela fonte única da verdade"
description: "Práticas organizacionais e técnicas para alinhar métricas de negócio entre departamentos e evitar silos de informação."
date: "2026-10-10"
published: true
featured: false
tags: ["datascience", "governance", "analytics", "business"]
canonical_url: "https://alcamargos.com/blog/governanca-dados-single-source-truth"
devto_id: null
---

Em organizações que usam bancos de dados descentralizados, é comum que relatórios financeiros e operacionais divirjam. Quando duas equipes apresentam números diferentes para o mesmo indicador, fica mais difícil confiar nas análises.

## De onde vêm as divergências

* Equipes usam definições diferentes para métricas básicas, como receita bruta e receita líquida.
* As transformações acontecem diretamente em planilhas e ficam fora do controle de versão no Git.
* A organização carece de um catálogo central de dados e de um dicionário de termos técnicos.

## Como usar contratos de dados

Um contrato de dados (*data contract*) registra o esquema acordado entre quem produz e quem consome os dados. Para cada conjunto publicado, mantenha a documentação atualizada e automatize os testes de integridade.

```json
{
  "dataset": "monthly_revenue",
  "version": "1.2.0",
  "owner": "analytics-core",
  "schema": {
    "harvest_month": "DATE",
    "gross_revenue": "DECIMAL(12,2)",
    "net_revenue": "DECIMAL(12,2)"
  },
  "constraints": [
    "gross_revenue >= net_revenue",
    "net_revenue >= 0"
  ]
}
```

Definir as regras de negócio com precisão e mantê-las atualizadas faz parte do trabalho de engenharia por trás da governança.
