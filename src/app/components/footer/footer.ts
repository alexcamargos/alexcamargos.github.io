import { Component, signal, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  private readonly translate = inject(TranslateService);
  private readonly activeLang = signal(
    this.translate.currentLang || this.translate.defaultLang || 'en'
  );

  currentYear = signal(new Date().getFullYear());

  readonly resumeUrl = computed(() => {
    const lang = this.activeLang() === 'pt' ? 'pt' : 'en';
    return `https://alcamargos.com/curriculo/?lang=${lang}`;
  });

  constructor() {
    this.translate.onLangChange
      .pipe(takeUntilDestroyed())
      .subscribe((event) => {
        this.activeLang.set(event.lang);
      });
  }
}
