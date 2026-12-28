import { Component, computed, signal } from '@angular/core';

import {
  Employee,
  EmployeeDepartment
} from '../../../core/models/employee.model';

// ============================================================
// Employee Status Filter
// ============================================================

export type EmployeeStatusFilter =
  | 'all'
  | 'active'
  | 'inactive';

// ============================================================
// Employee List Component
// ============================================================

@Component({
  selector: 'app-list-employees',
  imports: [],
  templateUrl: './list-employees.html',
  styleUrl: './list-employees.scss'
})
export class ListEmployees {

  // ==========================================================
  // Chapter Information
  // ==========================================================

  readonly title = signal('Employee Directory');

  readonly description = signal(
    'Explore the READ operation using Angular 21 standalone components, Signals, and modern template syntax.'
  );

  // ==========================================================
  // Sample Employee Data
  // ==========================================================

  /**
   * Initially, employee data is stored locally.
   *
   * In upcoming chapters, we will retrieve employee records
   * using HttpClient, RxJS, and JSON Server.
   */
  readonly employees = signal<Employee[]>([
    {
      id: 1,
      name: 'Mark',
      gender: 'Male',
      contactPreference: 'Email',
      email: 'mark@pragimtech.com',
      dateOfBirth: new Date(1988, 9, 25),
      department: 'IT',
      isActive: true,
      photoPath: 'images/mark.png'
    },
    {
      id: 2,
      name: 'Mary',
      gender: 'Female',
      contactPreference: 'Phone',
      phoneNumber: '2345978640',
      dateOfBirth: new Date(1979, 10, 20),
      department: 'HR',
      isActive: true,
      photoPath: 'images/mary.png'
    },
    {
      id: 3,
      name: 'John',
      gender: 'Male',
      contactPreference: 'Phone',
      phoneNumber: '5432978640',
      dateOfBirth: new Date(1976, 2, 25),
      department: 'IT',
      isActive: false,
      photoPath: 'images/john.png'
    }
  ]);

  // ==========================================================
  // Search and Filter State
  // ==========================================================

  readonly searchTerm = signal('');

  readonly selectedDepartment =
    signal<EmployeeDepartment | 'All'>('All');

  readonly selectedStatus =
    signal<EmployeeStatusFilter>('all');

  // ==========================================================
  // Available Departments
  // ==========================================================

  readonly departments = computed(() => {
    const departmentNames = this.employees().map(
      employee => employee.department
    );

    return [
      'All',
      ...new Set(departmentNames)
    ] as (EmployeeDepartment | 'All')[];
  });

  // ==========================================================
  // Filtered Employees
  // ==========================================================

  readonly filteredEmployees = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const department = this.selectedDepartment();
    const status = this.selectedStatus();

    return this.employees().filter(employee => {

      // Filter by employee name.
      const matchesSearch =
        employee.name.toLowerCase().includes(search);

      // Filter by department.
      const matchesDepartment =
        department === 'All' ||
        employee.department === department;

      // Filter by active/inactive status.
      const matchesStatus =
        status === 'all' ||
        (status === 'active' && employee.isActive) ||
        (status === 'inactive' && !employee.isActive);

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesStatus
      );
    });
  });

  // ==========================================================
  // Employee Statistics
  // ==========================================================

  readonly totalEmployees = computed(
    () => this.employees().length
  );

  readonly activeEmployees = computed(
    () => this.employees().filter(
      employee => employee.isActive
    ).length
  );

  readonly inactiveEmployees = computed(
    () => this.employees().filter(
      employee => !employee.isActive
    ).length
  );

  readonly displayedEmployees = computed(
    () => this.filteredEmployees().length
  );

  // ==========================================================
  // Search Handler
  // ==========================================================

  updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  // ==========================================================
  // Department Filter Handler
  // ==========================================================

  updateDepartment(value: string): void {
    if (value === 'All') {
      this.selectedDepartment.set('All');
      return;
    }

    const department = this.departments().find(
      item => item === value
    );

    if (department) {
      this.selectedDepartment.set(department);
    }
  }

  // ==========================================================
  // Status Filter Handler
  // ==========================================================

  updateStatus(value: string): void {
    if (
      value === 'all' ||
      value === 'active' ||
      value === 'inactive'
    ) {
      this.selectedStatus.set(value);
    }
  }

  // ==========================================================
  // Reset Filters
  // ==========================================================

  resetFilters(): void {
    this.searchTerm.set('');
    this.selectedDepartment.set('All');
    this.selectedStatus.set('all');
  }

  // ==========================================================
  // Employee Display Helpers
  // ==========================================================

  getEmployeeStatus(employee: Employee): string {
    return employee.isActive ? 'Active' : 'Inactive';
  }

  getEmployeeContact(employee: Employee): string {
    if (employee.contactPreference === 'Email') {
      return employee.email ?? 'Not provided';
    }

    return employee.phoneNumber ?? 'Not provided';
  }
}