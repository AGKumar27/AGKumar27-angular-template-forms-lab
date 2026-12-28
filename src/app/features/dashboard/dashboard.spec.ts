import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display five chapters', () => {
    expect(component.totalChapters()).toBe(5);
  });

  it('should initially show zero completed chapters', () => {
    expect(component.completedChapters()).toBe(0);
  });

  it('should calculate initial progress as zero', () => {
    expect(component.progressPercentage()).toBe(0);
  });

  it('should render the dashboard heading', () => {
    const heading =
      fixture.nativeElement.querySelector('h1') as HTMLElement;

    expect(heading.textContent).toContain(
      'Angular Template Forms Lab'
    );
  });

  it('should render five chapter cards', () => {
    const cards =
      fixture.nativeElement.querySelectorAll('.chapter-card');

    expect(cards.length).toBe(5);
  });
  
});