import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ChapterFour } from './chapter-four';

describe('ChapterFour', () => {
  let component: ChapterFour;
  let fixture: ComponentFixture<ChapterFour>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterFour],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterFour);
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
  // 2. Chapter Metadata
  // ============================================================

  it('should initialize Chapter 4 metadata', () => {
    expect(component.chapterNumber).toBe(4);
    expect(component.title).toBe('Angular Base Href');
    expect(component.description).toContain('Angular 21');
  });

  // ============================================================
  // 3. Chapter Heading
  // ============================================================

  it('should render Chapter 4 heading', () => {
    const element = fixture.nativeElement as HTMLElement;

    const heading = element.querySelector('h1');

    expect(heading).toBeTruthy();
    expect(heading?.textContent).toContain('Angular Base Href');
  });

  // ============================================================
  // 4. Learning Data
  // ============================================================

  it('should initialize all Chapter 4 learning data', () => {
    expect(component.notes.length).toBe(10);
    expect(component.comparisons.length).toBe(9);
    expect(component.faqs.length).toBe(10);
    expect(component.interviews.length).toBe(10);
    expect(component.quiz.length).toBe(6);
  });

  // ============================================================
  // 5. Reusable Learning Components
  // ============================================================

  it('should render all five reusable learning components', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('app-learning-notes')).toBeTruthy();
    expect(element.querySelector('app-version-comparison')).toBeTruthy();
    expect(element.querySelector('app-faq')).toBeTruthy();
    expect(element.querySelector('app-interview-questions')).toBeTruthy();
    expect(element.querySelector('app-knowledge-quiz')).toBeTruthy();
  });

  // ============================================================
  // 6. Root Deployment
  // ============================================================

  it('should display root deployment example', () => {
    const element = fixture.nativeElement as HTMLElement;

    const rootSection = element.querySelector(
      '#root-deployment-heading'
    );

    expect(rootSection).toBeTruthy();

    const deploymentSections = element.querySelectorAll(
      '.deployment-section'
    );

    expect(deploymentSections[0].textContent).toContain(
      '<base href="/">'
    );
  });

  // ============================================================
  // 7. Subdirectory Deployment
  // ============================================================

  it('should display /emp/ deployment example', () => {
    const element = fixture.nativeElement as HTMLElement;

    const deploymentSections = element.querySelectorAll(
      '.deployment-section'
    );

    expect(deploymentSections[1].textContent).toContain(
      '<base href="/emp/">'
    );

    expect(deploymentSections[1].textContent).toContain(
      '/emp/employees/list'
    );
  });

  // ============================================================
  // 8. Relative URL Examples
  // ============================================================

  it('should explain relative and root-relative URLs', () => {
    const element = fixture.nativeElement as HTMLElement;

    const relativeSection = element.querySelector(
      '#relative-url-heading'
    );

    expect(relativeSection).toBeTruthy();

    expect(element.textContent).toContain('images/mark.png');
    expect(element.textContent).toContain('/images/mark.png');
  });

  // ============================================================
  // 9. Angular CLI Build Example
  // ============================================================

  it('should display base href build command', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain(
      'ng build --base-href /emp/'
    );
  });

  // ============================================================
  // 10. Navigation Routes
  // ============================================================

  it('should initialize demonstration routes', () => {
    expect(component.dashboardRoute).toBe('/dashboard');
    expect(component.employeeListRoute).toBe('/employees/list');
    expect(component.employeeCreateRoute).toBe('/employees/create');
  });

  // ============================================================
  // 11. Navigation Links
  // ============================================================

  it('should render demonstration navigation links', () => {
    const element = fixture.nativeElement as HTMLElement;

    const links = Array.from(
      element.querySelectorAll<HTMLAnchorElement>('.demo-link')
    );

    expect(links).toHaveLength(3);

    const routes = links.map(link => link.getAttribute('href'));

    expect(routes).toContain('/dashboard');
    expect(routes).toContain('/employees/list');
    expect(routes).toContain('/employees/create');
  });

  // ============================================================
  // 12. Dashboard Return Link
  // ============================================================

  it('should provide navigation back to dashboard', () => {
    const element = fixture.nativeElement as HTMLElement;

    const backLink = element.querySelector<HTMLAnchorElement>(
      '.back-link'
    );

    expect(backLink).toBeTruthy();
    expect(backLink?.getAttribute('href')).toBe('/dashboard');
  });

  // ============================================================
  // 13. Chapter Footer
  // ============================================================

  it('should render Chapter 4 footer', () => {
    const element = fixture.nativeElement as HTMLElement;

    const footer = element.querySelector('.chapter-footer');

    expect(footer).toBeTruthy();
    expect(footer?.textContent).toContain(
      'Angular uses base href'
    );
  });

});