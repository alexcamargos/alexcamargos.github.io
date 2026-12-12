import { Component, ChangeDetectionStrategy, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Article } from '../../../../core/models/article.model';
import { formatShortArticleDate } from '../../../../core/utils/date-formatter';
import { BlogLocale } from '../../blog-locale';

@Component({
  selector: 'app-post-list-row',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './post-list-row.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostListRowComponent {
  private readonly blogLocale = inject(BlogLocale);

  readonly article = input.required<Article>();

  formatShortDate(dateStr: string): string {
    return formatShortArticleDate(dateStr, this.blogLocale.dateLocale());
  }
}
