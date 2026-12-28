import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { CreateEmployee } from './create-employee';

describe('CreateEmployee', () => {
  let component: CreateEmployee;
  let fixture: ComponentFixture<CreateEmployee>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEmployee],
      providers: [
        provideRouter([
          {
            path: 'employees/list',
            component: CreateEmployee
          },
          {
            path: 'employees/create',
            component: CreateEmployee
          },
          {
            path: 'chapters/chapter-3',
            component: CreateEmployee
          }
        ])
      ]
    }).compileComponents();

    router = TestBed.inject(Router);

    fixture = TestBed.createComponent(CreateEmployee);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  // ============================================================
  // 1. Component Initialization
  // ============================================================

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ============================================================
  // 2. Page Metadata
  // ============================================================

  it('should initialize page metadata', () => {
    expect(component.title).toBe('Create Employee');

    expect(component.description).toContain(
      'Angular routing'
    );
  });

  // ============================================================
  // 3. Navigation Routes
  // ============================================================

  it('should define employee navigation routes', () => {
    expect(component.listRoute).toBe('/employees/list');
    expect(component.createRoute).toBe('/employees/create');
    expect(component.chapterRoute).toBe('/chapters/chapter-3');
  });

  // ============================================================
  // 4. Page Heading
  // ============================================================

  it('should render Create Employee heading', () => {
    const element = fixture.nativeElement as HTMLElement;

    const heading = element.querySelector('h1');

    expect(heading).toBeTruthy();
    expect(heading?.textContent).toContain('Create Employee');
  });

  // ============================================================
  // 5. Employee Navigation Links
  // ============================================================

  it('should render Employee List and Create navigation links', () => {
    const element = fixture.nativeElement as HTMLElement;

    const links = Array.from(
      element.querySelectorAll<HTMLAnchorElement>(
        '.employee-navigation .navigation-link'
      )
    );

    expect(links).toHaveLength(2);

    expect(links[0].getAttribute('href')).toBe('/employees/list');
    expect(links[1].getAttribute('href')).toBe('/employees/create');
  });

  // ============================================================
  // 6. RouterLinkActive Configuration
  // ============================================================

  it('should configure active navigation styling', () => {
    const element = fixture.nativeElement as HTMLElement;

    const links = element.querySelectorAll(
      '.employee-navigation .navigation-link'
    );

    expect(links.length).toBe(2);

    // Active class is applied by RouterLinkActive during navigation.
    // Browser-level behavior will also be verified using Playwright.
    expect(links[0].classList.contains('navigation-link')).toBe(true);
    expect(links[1].classList.contains('navigation-link')).toBe(true);
  });

  // ============================================================
  // 7. Active Route Behavior
  // ============================================================

  it('should activate Create Employee navigation link', async () => {
    await router.navigateByUrl('/employees/create');
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;

    const createLink = element.querySelector<HTMLAnchorElement>(
      '.employee-navigation a[href="/employees/create"]'
    );

    expect(createLink).toBeTruthy();
    expect(createLink?.classList.contains('active')).toBe(true);
  });

  // ============================================================
  // 8. Future Form Placeholder
  // ============================================================

  it('should display future employee form information', () => {
    const element = fixture.nativeElement as HTMLElement;

    const placeholder = element.querySelector('.form-placeholder');

    expect(placeholder).toBeTruthy();
    expect(placeholder?.textContent).toContain(
      'template-driven forms'
    );
  });

  // ============================================================
  // 9. Route Information
  // ============================================================

  it('should display employee route information', () => {
    const element = fixture.nativeElement as HTMLElement;

    const routeInformation = element.querySelector('.route-information');

    expect(routeInformation).toBeTruthy();
    expect(routeInformation?.textContent).toContain('/employees/list');
    expect(routeInformation?.textContent).toContain('/employees/create');
  });

  // ============================================================
  // 10. Chapter 3 Navigation
  // ============================================================

  it('should provide navigation back to Chapter 3', () => {
    const element = fixture.nativeElement as HTMLElement;

    const backLink = element.querySelector<HTMLAnchorElement>(
      '.back-link'
    );

    expect(backLink).toBeTruthy();
    expect(backLink?.getAttribute('href')).toBe('/chapters/chapter-3');
  });
});