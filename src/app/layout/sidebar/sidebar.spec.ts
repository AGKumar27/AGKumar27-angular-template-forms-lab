import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Sidebar } from './sidebar';

describe('Sidebar', () => {
  let component: Sidebar;
  let fixture: ComponentFixture<Sidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Sidebar);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display dashboard navigation', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Dashboard');
  });

  it('should display Chapter 1 navigation', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain(
      'Chapter 1: Introduction'
    );
  });

  it('should contain upcoming topics', () => {
    expect(component.upcomingTopics().length).toBeGreaterThan(0);
  });

  it('should render navigation links', () => {
    const links = fixture.nativeElement.querySelectorAll(
      '.nav-link'
    );

    expect(links.length).toBe(3);
  });

});