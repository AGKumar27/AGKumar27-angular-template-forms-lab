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

    expect(links.length).toBe(6);
  });

  it('should include Chapter 3 routing navigation', () => {
    const chapterThree = component.navigationItems().find(
      item => item.route === '/chapters/chapter-3'
    );

    expect(chapterThree).toBeDefined();
    expect(chapterThree?.label).toBe('Chapter 3: Routing');
    expect(chapterThree?.icon).toBe('03');
  });

  it('should include Employee List navigation', () => {
    const employeeList = component.navigationItems().find(
      item => item.route === '/employees/list'
    );

    expect(employeeList).toBeDefined();
    expect(employeeList?.label).toBe('Employee List');
    expect(employeeList?.icon).toBe('EL');
  });

  it('should include Create Employee navigation', () => {
    const createEmployee = component.navigationItems().find(
      item => item.route === '/employees/create'
    );

    expect(createEmployee).toBeDefined();
    expect(createEmployee?.label).toBe('Create Employee');
    expect(createEmployee?.icon).toBe('CE');
  });

  it('should render employee navigation links', () => {
    const element = fixture.nativeElement as HTMLElement;

    const links = Array.from(
      element.querySelectorAll<HTMLAnchorElement>('a')
    );

    const routes = links.map(link => link.getAttribute('href'));

    expect(routes).toContain('/employees/list');
    expect(routes).toContain('/employees/create');
  });

});