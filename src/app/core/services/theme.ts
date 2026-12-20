import { DOCUMENT } from '@angular/common';
import { Injectable, signal, effect, inject } from '@angular/core';
import { safeGetStorageItem, safeSetStorageItem } from '../utils/safe-storage';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  public darkModeSignal = signal<boolean>(false);
  private readonly document = inject(DOCUMENT);

  constructor() {
    const savedTheme = safeGetStorageItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)')?.matches)) {
      this.darkModeSignal.set(true);
    } else {
      this.darkModeSignal.set(false);
    }

    effect(() => {
      this.applyTheme(this.darkModeSignal());
    });
  }

  updateDarkMode(): void {
    this.darkModeSignal.update(val => !val);
  }

  private applyTheme(isDark: boolean): void {
    this.document.documentElement.classList.toggle('dark', isDark);
    const themeColor = this.document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) themeColor.content = isDark ? '#020617' : '#f8fafc';
    const favicon = this.document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
    if (favicon) favicon.setAttribute('href', isDark ? 'favicon-dark.svg' : 'favicon-light.svg');
    safeSetStorageItem('theme', isDark ? 'dark' : 'light');
  }
}
