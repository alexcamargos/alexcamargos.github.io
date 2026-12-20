import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HomeComponent } from './home';
import { ProjectService } from '../../core/services/project';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, TranslateModule.forRoot()],
      providers: [ProjectService, provideRouter([])]
    }).compileComponents();

    translate = TestBed.inject(TranslateService);
    translate.setDefaultLang('en');
    translate.use('en');

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have four skill categories aligned with the resume', () => {
    expect(component.skills.length).toBe(4);
  });

  it('should have five education entries defined', () => {
    expect(component.education.length).toBe(5);
  });

  it('should have three measurable impact highlights', () => {
    expect(component.impactHighlights.length).toBe(3);
  });

  it('should pass active language query param to the resume link', () => {
    const resumeLink = () =>
      fixture.nativeElement.querySelector('a.hero-action--secondary') as HTMLAnchorElement;

    expect(component.resumeUrl()).toBe('https://alcamargos.com/curriculo/?lang=en');
    expect(resumeLink().getAttribute('href')).toBe('https://alcamargos.com/curriculo/?lang=en');

    translate.use('pt');
    fixture.detectChanges();

    expect(component.resumeUrl()).toBe('https://alcamargos.com/curriculo/?lang=pt');
    expect(resumeLink().getAttribute('href')).toBe('https://alcamargos.com/curriculo/?lang=pt');
  });
});
