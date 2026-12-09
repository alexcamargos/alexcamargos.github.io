import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, TranslateModule.forRoot()],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the title signal set', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app['title']()).toEqual('alcamargos-portfolio');
  });

  it('should fallback to en and update document lang when localStorage is unavailable', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const translate = TestBed.inject(TranslateService);

    expect(document.documentElement.lang).toBe('en');
    translate.use('pt');
    expect(document.documentElement.lang).toBe('pt');
  });
});
