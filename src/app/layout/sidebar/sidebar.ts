import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavigationItem {
  label: string;
  route: string;
  icon: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {

  readonly navigationItems = signal<NavigationItem[]>([
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: '⌂'
    },
    {
      label: 'Chapter 1: Introduction',
      route: '/chapters/chapter-1',
      icon: '01'
    },
    {
      label: 'Chapter 2: Reading Data',
      route: '/chapters/chapter-2/learn',
      icon: '02'
    }
  ]);

  readonly upcomingTopics = signal([
    'Template-Driven Forms',
    'ngModel and Data Binding',
    'Form Validation',
    'Form States',
    'CRUD Operations',
    'RxJS and JSON Server',
    'Vitest and Playwright'
  ]);
}