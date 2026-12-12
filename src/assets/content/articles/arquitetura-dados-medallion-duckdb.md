---
title: "Arquitetura Medallion com DuckDB e Parquet em pipelines locais"
description: "Como organizar as camadas Bronze, Silver e Gold em um ambiente analítico compacto com DuckDB e arquivos Parquet."
date: "2026-11-04"
published: true
featured: true
tags: ["datascience", "python", "dataengineering", "duckdb"]
canonical_url: "https://alcamargos.com/blog/arquitetura-dados-medallion-duckdb"
devto_id: null
---

Separar os dados em camadas facilita a rastreabilidade e a governança do pipeline. O padrão Medallion divide o ciclo de vida dos dados em três estágios, tanto na organização dos arquivos quanto no tratamento da informação. A camada Bronze preserva os dados brutos e imutáveis. A Silver reúne os dados limpos e estruturados. A Gold concentra os modelos analíticos agregados que serão consumidos.

DuckDB e Parquet permitem executar essas transformações localmente. Durante a experimentação e a validação, o pipeline pode rodar em um ambiente leve.

## Como organizar as pastas

Os dados passam pelas pastas em uma única direção, da entrada até as tabelas para análise.

* `data/raw/` guarda os dados recebidos de APIs ou sistemas transacionais no formato original.
* `data/interim/` contém dados tipados, com esquema validado e valores nulos tratados.
* `data/processed/` reúne as tabelas agregadas em Parquet, preparadas para leitura analítica de alto desempenho.

## Pipeline com DuckDB em Python

O exemplo usa DuckDB em Python para consolidar os dados da camada intermediária e gravar o resultado na camada analítica final.

```python
import duckdb
from pathlib import Path

def process_gold_layer(source_dir: Path, output_file: Path) -> None:
    con = duckdb.connect()
    query = f"""
        COPY (
            SELECT 
                date_trunc('month', transaction_date) AS harvest_month,
                category_id,
                count(*) AS total_transactions,
                sum(amount) AS total_revenue,
                avg(amount) AS average_ticket
            FROM read_parquet('{source_dir}/*.parquet')
            WHERE status = 'confirmed'
            GROUP BY 1, 2
            ORDER BY 1 DESC, 4 DESC
        ) TO '{output_file}' (FORMAT PARQUET, COMPRESSION ZSTD);
    """
    con.execute(query)
    con.close()
```

## Compressão e custo da leitura

A razão de compressão \\( R_c \\) mede quanto espaço o armazenamento colunar economiza.

$$R_c = \frac{S_{raw} - S_{parquet}}{S_{raw}} \times 100\%$$

Na fórmula, \\( S_{raw} \\) é o tamanho em bytes dos arquivos brutos, geralmente em CSV ou JSON. Já \\( S_{parquet} \\) é o tamanho dos arquivos Parquet compactados com Zstandard. Em conjuntos de dados analíticos típicos, é comum obter reduções acima de 75% no tamanho dos arquivos. O tempo de varredura (*scan time*) pode diminuir em até dez vezes.
