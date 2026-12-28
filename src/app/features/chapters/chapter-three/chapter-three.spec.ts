import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ChapterThree } from './chapter-three';

describe('ChapterThree', () => {
  let component: ChapterThree;
  let fixture: ComponentFixture<ChapterThree>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterThree],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterThree);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  // ============================================================
  // Component Initialization
  // ============================================================

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ============================================================
  // Chapter Metadata
  // ============================================================

  it('should have Chapter 3 metadata', () => {
    expect(component.chapterNumber).toBe(3);
    expect(component.title).toBe('Angular Routing and Navigation');
    expect(component.description).toContain('Angular 21');
  });

  // ============================================================
  // Chapter Heading
  // ============================================================

  it('should display Chapter 3 heading', () => {
    const element = fixture.nativeElement as HTMLElement;

    const heading = element.querySelector('h1');

    expect(heading).toBeTruthy();
    expect(heading?.textContent).toContain(
      'Angular Routing and Navigation'
    );
  });

  // ============================================================
  // Learning Data
  // ============================================================

  it('should initialize all chapter learning data', () => {
    expect(component.notes.length).toBe(10);
    expect(component.comparisons.length).toBe(9);
    expect(component.faqs.length).toBe(10);
    expect(component.interviews.length).toBe(10);
    expect(component.quiz.length).toBe(6);
  });

  // ============================================================
  // Shared Learning Components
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
  // Navigation Links
  // ============================================================

  it('should render routing demonstration links', () => {
    const element = fixture.nativeElement as HTMLElement;

    const links = Array.from(
      element.querySelectorAll<HTMLAnchorElement>('.demo-link')
    );

    expect(links).toHaveLength(3);

    const routes = links.map(link => link.getAttribute('href'));

    expect(routes).toContain('/dashboard');
    expect(routes).toContain('/chapters/chapter-1');
    expect(routes).toContain('/chapters/chapter-2/learn');
  });

  // ============================================================
  // Dashboard Navigation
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
  // Learning Objectives
  // ============================================================

  it('should display routing learning objectives', () => {
    const element = fixture.nativeElement as HTMLElement;

    const objectives = element.querySelector('.learning-objectives');

    expect(objectives).toBeTruthy();
    expect(objectives?.textContent).toContain('RouterLink');
    expect(objectives?.textContent).toContain('RouterOutlet');
    expect(objectives?.textContent).toContain('lazy loading');
  });

  // ============================================================
  // Practical Demonstration Routes
  // ============================================================

  it('should define employee demonstration routes', () => {
    expect(component.listRoute).toBe('/employees/list');
    expect(component.createRoute).toBe('/employees/create');
  });

  // ============================================================
  // Chapter Footer
  // ============================================================

  it('should display chapter footer', () => {
    const element = fixture.nativeElement as HTMLElement;

    const footer = element.querySelector('.chapter-footer');

    expect(footer).toBeTruthy();
    expect(footer?.textContent).toContain(
      'fundamentals of Angular'
    );
  });
});