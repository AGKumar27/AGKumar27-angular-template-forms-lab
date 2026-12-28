import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListEmployees } from './list-employees';

describe('ListEmployees', () => {
  let component: ListEmployees;
  let fixture: ComponentFixture<ListEmployees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEmployees],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ListEmployees);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  // ==========================================================
  // Component Initialization
  // ==========================================================

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the employee directory title', () => {
    expect(component.title()).toBe('Employee Directory');

    const heading = fixture.nativeElement.querySelector(
      'h1'
    ) as HTMLElement;

    expect(heading.textContent).toContain('Employee Directory');
  });

  // ==========================================================
  // Employee Data
  // ==========================================================

  it('should initialize three employees', () => {
    expect(component.employees().length).toBe(3);
  });

  it('should contain Mark, Mary and John', () => {
    const names = component.employees().map(
      employee => employee.name
    );

    expect(names).toEqual(['Mark', 'Mary', 'John']);
  });

  it('should have unique employee IDs', () => {
    const ids = component.employees().map(
      employee => employee.id
    );

    expect(new Set(ids).size).toBe(ids.length);
  });

  // ==========================================================
  // Employee Statistics
  // ==========================================================

  it('should calculate total employees', () => {
    expect(component.totalEmployees()).toBe(3);
  });

  it('should calculate active employees', () => {
    expect(component.activeEmployees()).toBe(2);
  });

  it('should calculate inactive employees', () => {
    expect(component.inactiveEmployees()).toBe(1);
  });

  it('should initially display all employees', () => {
    expect(component.displayedEmployees()).toBe(3);
  });

  // ==========================================================
  // Search Functionality
  // ==========================================================

  it('should filter employees by name', () => {
    component.updateSearchTerm('Mark');

    expect(component.filteredEmployees().length).toBe(1);
    expect(component.filteredEmployees()[0].name).toBe('Mark');
  });

  it('should perform case-insensitive search', () => {
    component.updateSearchTerm('mary');

    expect(component.filteredEmployees().length).toBe(1);
    expect(component.filteredEmployees()[0].name).toBe('Mary');
  });

  it('should trim search whitespace', () => {
    component.updateSearchTerm('  john  ');

    expect(component.filteredEmployees().length).toBe(1);
    expect(component.filteredEmployees()[0].name).toBe('John');
  });

  it('should return no employees for unmatched search', () => {
    component.updateSearchTerm('Unknown');

    expect(component.filteredEmployees()).toEqual([]);
  });

  // ==========================================================
  // Department Filtering
  // ==========================================================

  it('should initialize available departments', () => {
    expect(component.departments()).toEqual([
      'All',
      'IT',
      'HR'
    ]);
  });

  it('should filter employees by IT department', () => {
    component.updateDepartment('IT');

    expect(component.filteredEmployees().length).toBe(2);
  });

  it('should filter employees by HR department', () => {
    component.updateDepartment('HR');

    expect(component.filteredEmployees().length).toBe(1);
    expect(component.filteredEmployees()[0].name).toBe('Mary');
  });

  it('should ignore invalid department values', () => {
    component.updateDepartment('Unknown');

    expect(component.selectedDepartment()).toBe('All');
  });

  // ==========================================================
  // Status Filtering
  // ==========================================================

  it('should filter active employees', () => {
    component.updateStatus('active');

    expect(component.filteredEmployees().length).toBe(2);

    expect(
      component.filteredEmployees().every(
        employee => employee.isActive
      )
    ).toBe(true);
  });

  it('should filter inactive employees', () => {
    component.updateStatus('inactive');

    expect(component.filteredEmployees().length).toBe(1);
    expect(component.filteredEmployees()[0].name).toBe('John');
  });

  it('should ignore invalid status values', () => {
    component.updateStatus('unknown');

    expect(component.selectedStatus()).toBe('all');
  });

  // ==========================================================
  // Combined Filters
  // ==========================================================

  it('should combine department and status filters', () => {
    component.updateDepartment('IT');
    component.updateStatus('active');

    expect(component.filteredEmployees().length).toBe(1);
    expect(component.filteredEmployees()[0].name).toBe('Mark');
  });

  it('should combine search and department filters', () => {
    component.updateSearchTerm('John');
    component.updateDepartment('IT');

    expect(component.filteredEmployees().length).toBe(1);
    expect(component.filteredEmployees()[0].name).toBe('John');
  });

  it('should return empty results when filters do not match', () => {
    component.updateDepartment('HR');
    component.updateStatus('inactive');

    expect(component.filteredEmployees()).toEqual([]);
  });

  // ==========================================================
  // Reset Functionality
  // ==========================================================

  it('should reset all filters', () => {
    component.updateSearchTerm('Mark');
    component.updateDepartment('IT');
    component.updateStatus('active');

    component.resetFilters();

    expect(component.searchTerm()).toBe('');
    expect(component.selectedDepartment()).toBe('All');
    expect(component.selectedStatus()).toBe('all');
    expect(component.filteredEmployees().length).toBe(3);
  });

  // ==========================================================
  // Employee Display Helpers
  // ==========================================================

  it('should return Active for active employees', () => {
    const employee = component.employees()[0];

    expect(component.getEmployeeStatus(employee)).toBe('Active');
  });

  it('should return Inactive for inactive employees', () => {
    const employee = component.employees()[2];

    expect(component.getEmployeeStatus(employee)).toBe('Inactive');
  });

  it('should return preferred email contact', () => {
    const employee = component.employees()[0];

    expect(component.getEmployeeContact(employee)).toBe(
      'mark@pragimtech.com'
    );
  });

  it('should return preferred phone contact', () => {
    const employee = component.employees()[1];

    expect(component.getEmployeeContact(employee)).toBe(
      '2345978640'
    );
  });

  // ==========================================================
  // Template Rendering
  // ==========================================================

  it('should render three employee cards', () => {
    const cards = fixture.nativeElement.querySelectorAll(
      '.employee-card'
    );

    expect(cards.length).toBe(3);
  });

  it('should display an empty state when no employees match', async () => {
    component.updateSearchTerm('Unknown');

    await fixture.whenStable();

    const emptyState = fixture.nativeElement.querySelector(
      '.empty-state'
    ) as HTMLElement;

    expect(emptyState).toBeTruthy();
    expect(emptyState.textContent).toContain('No employees found');
  });

  it('should update displayed employee count', () => {
    component.updateSearchTerm('Mary');

    expect(component.displayedEmployees()).toBe(1);
  });
});