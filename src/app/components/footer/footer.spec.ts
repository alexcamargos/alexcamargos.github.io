import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FooterComponent } from './footer';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent, TranslateModule.forRoot()]
    }).compileComponents();

    translate = TestBed.inject(TranslateService);
    translate.setDefaultLang('en');
    translate.use('en');

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have current year defined', () => {
    expect(component.currentYear()).toBe(new Date().getFullYear());
  });

  it('deve renderizar o monograma ALC nos temas claro e escuro', () => {
    fixture.detectChanges();
    const footer = fixture.nativeElement.querySelector('footer') as HTMLElement;
    const lightImg = footer.querySelector('img[src="assets/brand/alc-monogram-light.svg"]');
    const darkImg = footer.querySelector('img[src="assets/brand/alc-monogram-dark.svg"]');

    expect(lightImg).not.toBeNull();
    expect(lightImg?.getAttribute('alt')).toBe('');
    expect(lightImg?.getAttribute('aria-hidden')).toBe('true');

    expect(darkImg).not.toBeNull();
    expect(darkImg?.getAttribute('alt')).toBe('');
    expect(darkImg?.getAttribute('aria-hidden')).toBe('true');
  });

  it('deve atualizar resumeUrl conforme o idioma ativo', () => {
    expect(component.resumeUrl()).toBe('https://alcamargos.com/curriculo/?lang=en');

    translate.use('pt');
    fixture.detectChanges();
    expect(component.resumeUrl()).toBe('https://alcamargos.com/curriculo/?lang=pt');

    translate.use('en');
    fixture.detectChanges();
    expect(component.resumeUrl()).toBe('https://alcamargos.com/curriculo/?lang=en');
  });

  it('deve renderizar links de GitHub, LinkedIn, Email e currículo', () => {
    fixture.detectChanges();
    const footer = fixture.nativeElement.querySelector('footer') as HTMLElement;

    expect(footer.querySelector('a[aria-label="GitHub"]')?.getAttribute('href')).toBe(
      'https://github.com/alexcamargos'
    );
    expect(footer.querySelector('a[aria-label="LinkedIn"]')?.getAttribute('href')).toBe(
      'https://www.linkedin.com/in/alexcamargos'
    );
    expect(footer.querySelector('a[aria-label="Email"]')?.getAttribute('href')).toContain(
      'mailto:'
    );
    expect(footer.querySelector(`a[href="${component.resumeUrl()}"]`)).not.toBeNull();
  });
});
