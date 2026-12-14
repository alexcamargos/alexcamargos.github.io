import { Component, ChangeDetectionStrategy, input, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Article } from '../../../../core/models/article.model';
import { formatArticleDate } from '../../../../core/utils/date-formatter';
import { BlogLocale } from '../../blog-locale';

@Component({
  selector: 'app-featured-section',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './featured-section.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeaturedSectionComponent {
  private readonly blogLocale = inject(BlogLocale);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly query = toSignal(this.route.queryParamMap, { requireSync: true });

  readonly articles = input<Article[]>([]);
  readonly pageSize = 3;
  readonly currentPage = computed(() => {
    const requestedPage = this.query().get('featured') ?? '';
    if (!/^[1-9]\d*$/.test(requestedPage)) return 0;
    const lastPage = Math.max(0, Math.ceil(this.articles().length / this.pageSize) - 1);
    return Math.min(Number(requestedPage) - 1, lastPage);
  });

  readonly visibleArticles = computed(() => {
    const list = this.articles();
    const start = this.currentPage() * this.pageSize;
    return list.slice(start, start + this.pageSize);
  });

  readonly counter = computed(() => {
    const total = this.articles().length;
    const start = total === 0 ? 0 : this.currentPage() * this.pageSize + 1;
    const end = Math.min((this.currentPage() + 1) * this.pageSize, total);
    return { range: start === end ? String(start) : `${start}–${end}`, total };
  });

  readonly canPrev = computed(() => this.currentPage() > 0);
  readonly canNext = computed(() => (this.currentPage() + 1) * this.pageSize < this.articles().length);

  prev(): void {
    if (this.canPrev()) {
      this.navigateToPage(this.currentPage() - 1);
    }
  }

  next(): void {
    if (this.canNext()) {
      this.navigateToPage(this.currentPage() + 1);
    }
  }

  formatDate(dateStr: string): string {
    return formatArticleDate(dateStr, this.blogLocale.dateLocale());
  }

  private navigateToPage(page: number): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { featured: page === 0 ? null : page + 1 },
      queryParamsHandling: 'merge',
      preserveFragment: true,
      scroll: 'manual'
    });
  }
}
