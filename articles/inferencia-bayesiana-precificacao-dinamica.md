---
title: "Inferência bayesiana em modelos de precificação dinâmica"
description: "Como estimar a elasticidade da demanda com distribuições a priori e atualização bayesiana."
date: "2026-11-02"
published: true
featured: true
tags: ["datascience", "economics", "python", "statistics"]
canonical_url: "https://alcamargos.com/blog/inferencia-bayesiana-precificacao-dinamica"
devto_id: null
---

Com poucas observações, modelos determinísticos de precificação podem falhar por ignorar a incerteza sobre como o consumidor reage. A abordagem bayesiana parte do conhecimento do setor, expresso em distribuições a priori (*priors*), e atualiza essas distribuições à medida que novas vendas são registradas.

## Formulação matemática

Dadas as observações \\( D \\), o teorema de Bayes fornece a distribuição a posteriori dos parâmetros de elasticidade \\( \theta \\).

$$P(\theta \mid D) = \frac{P(D \mid \theta) P(\theta)}{P(D)} = \frac{P(D \mid \theta) P(\theta)}{\int P(D \mid \theta') P(\theta') d\theta'}$$

A relação linear a seguir descreve a elasticidade-preço da demanda \\( \epsilon \\) em escala logarítmica.

$$\ln(Q) = \alpha + \epsilon \cdot \ln(P) + \nu$$

A distribuição a priori é normal e usa informações do histórico de categorias semelhantes.

$$\epsilon \sim \mathcal{N}(\mu_0, \sigma_0^2)$$

## Implementação com Python e NumPy

O exemplo usa distribuições a priori conjugadas para uma amostragem analítica simplificada de parâmetros gaussianos.

```python
import numpy as np

def update_elasticity_posterior(prior_mean: float, prior_var: float, 
                                observed_data: np.ndarray, likelihood_var: float) -> tuple[float, float]:
    n = len(observed_data)
    sample_mean = np.mean(observed_data)
    
    post_var = 1.0 / (1.0 / prior_var + n / likelihood_var)
    post_mean = post_var * (prior_mean / prior_var + (n * sample_mean) / likelihood_var)
    
    return post_mean, post_var
```

A atualização contínua do modelo dá estabilidade às decisões de margem quando o volume de transações muda bruscamente.
