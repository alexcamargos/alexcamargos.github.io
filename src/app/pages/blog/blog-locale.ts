import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslateService } from '@ngx-translate/core';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BlogLocale {
  private readonly translate = inject(TranslateService);
  private readonly language = toSignal(this.translate.onLangChange.pipe(map(({ lang }) => lang)), {
    initialValue: this.translate.getCurrentLang(),
  });

  readonly dateLocale = computed(() => (this.language() === 'en' ? 'en-US' : 'pt-BR'));
}
