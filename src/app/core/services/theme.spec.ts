import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    document.documentElement.classList.remove('dark');
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should toggle dark mode', () => {
    const initialMode = service.darkModeSignal();
    service.updateDarkMode();
    expect(service.darkModeSignal()).toBe(!initialMode);
  });

  it('should apply dark class on documentElement without throwing when localStorage is unavailable', () => {
    service.darkModeSignal.set(true);
    TestBed.flushEffects();
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    service.darkModeSignal.set(false);
    TestBed.flushEffects();
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('should update the browser theme color together with the theme', () => {
    const themeColor = document.createElement('meta');
    themeColor.name = 'theme-color';
    document.head.append(themeColor);

    try {
      service.darkModeSignal.set(true);
      TestBed.flushEffects();
      expect(themeColor.content).toBe('#020617');

      service.darkModeSignal.set(false);
      TestBed.flushEffects();
      expect(themeColor.content).toBe('#f8fafc');
    } finally {
      themeColor.remove();
    }
  });

  it('should update the SVG favicon href together with the theme', () => {
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/svg+xml';
    favicon.setAttribute('href', 'favicon.svg');
    document.head.append(favicon);

    try {
      service.darkModeSignal.set(true);
      TestBed.flushEffects();
      expect(favicon.getAttribute('href')).toBe('favicon-dark.svg');

      service.darkModeSignal.set(false);
      TestBed.flushEffects();
      expect(favicon.getAttribute('href')).toBe('favicon-light.svg');
    } finally {
      favicon.remove();
    }
  });
});
