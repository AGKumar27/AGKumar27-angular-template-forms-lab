import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// ============================================================
// Angular Template Forms Lab
// Chapter 3: Angular Routing and Navigation
// Create Employee Demonstration Component
// ============================================================

@Component({
  selector: 'app-create-employee',
  imports: [
    RouterLink
  ],
  templateUrl: './create-employee.html',
  styleUrl: './create-employee.scss'
})
export class CreateEmployee {

  // ==========================================================
  // Page Metadata
  // ==========================================================

  readonly title = 'Create Employee';

  readonly description =
    'This page demonstrates Angular routing between Employee List and Create Employee components.';

  // ==========================================================
  // Navigation Routes
  // ==========================================================

  readonly listRoute = '/employees/list';

  readonly createRoute = '/employees/create';

  readonly chapterRoute = '/chapters/chapter-3';

  // ==========================================================
  // Future Template-Driven Form
  // ==========================================================

  readonly formStatus =
    'The employee creation form will be implemented in a later chapter using Angular 21 template-driven forms.';

}