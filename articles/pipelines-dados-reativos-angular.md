---
title: "Pipelines de dados reativos em SPAs com Angular Signals"
description: "Como usar a reatividade declarativa do Angular 21 para construir interfaces analíticas com baixo acoplamento."
date: "2026-10-20"
published: true
featured: true
tags: ["angular", "typescript", "frontend", "webdev"]
canonical_url: "https://alcamargos.com/blog/pipelines-dados-reativos-angular"
devto_id: null
---

Aplicações de visualização de dados precisam de um estado assíncrono previsível e com baixo consumo de memória. No Angular, Signals simplificam o rastreamento de dependências e dispensam operadores complexos do RxJS no caminho crítico de renderização dos componentes de apresentação.

## Fluxo unidirecional de dados com Signals

Com `computed`, o Angular recalcula um valor derivado sob demanda, quando muda um dos sinais dos quais esse valor depende.

```typescript
import { Component, computed, signal } from '@angular/core';

interface MetricItem {
  id: string;
  category: string;
  value: number;
}

@Component({
  selector: 'app-metric-summary',
  standalone: true,
  template: `
    <div class="metrics">
      <p>Total de Registros: {{ totalCount() }}</p>
      <p>Valor Consolidado: {{ totalAmount() }}</p>
    </div>
  `
})
export class MetricSummaryComponent {
  readonly items = signal<MetricItem[]>([]);
  readonly selectedCategory = signal<string>('all');

  readonly filteredItems = computed(() => {
    const category = this.selectedCategory();
    if (category === 'all') return this.items();
    return this.items().filter(item => item.category === category);
  });

  readonly totalAmount = computed(() => {
    return this.filteredItems().reduce((sum, item) => sum + item.value, 0);
  });

  readonly totalCount = computed(() => this.filteredItems().length);
}
```

Nesse modelo, as dependências ficam explícitas, o que evita vazamentos de memória e limita as atualizações aos nós do DOM afetados.
