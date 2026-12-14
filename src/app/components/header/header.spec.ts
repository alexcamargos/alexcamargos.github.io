import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderComponent } from './header';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent, TranslateModule.forRoot()],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle mobile menu', () => {
    expect(component.isMobileMenuOpen()).toBe(false);
    component.toggleMobileMenu();
    expect(component.isMobileMenuOpen()).toBe(true);
    component.closeMobileMenu();
    expect(component.isMobileMenuOpen()).toBe(false);
  });

  it('should close the mobile menu and restore focus on Escape', () => {
    component.toggleMobileMenu();
    fixture.detectChanges();
    const menu = fixture.nativeElement.querySelector('#mobile-navigation') as HTMLElement;
    const menuButton = fixture.nativeElement.querySelector('button[aria-controls="mobile-navigation"]') as HTMLButtonElement;
    menu.querySelector('a')!.focus();
    expect(document.activeElement).toBe(menu.querySelector('a'));
    expect(component.isMobileMenuOpen()).toBe(true);

    component.onEscapeKey();
    expect(component.isMobileMenuOpen()).toBe(false);
    expect(document.activeElement).toBe(menuButton);
  });

  it('deve conter o link de navegacao para o blog', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const blogLinks = Array.from(compiled.querySelectorAll('a')).filter(
      (a) => a.getAttribute('routerLink') === '/blog'
    );
    expect(blogLinks.length).toBeGreaterThanOrEqual(1);
  });
});
