import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface LearningChapter {
  id: number;
  title: string;
  description: string;
  route: string;
  completed: boolean;
  available: boolean;
}

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  readonly chapters = signal<LearningChapter[]>([
    {
      id: 1,
      title: 'Introduction and Project Setup',
      description:
        'Understand Angular CLI, project structure, CRUD concepts and modern Angular 21 architecture.',
      route: '/chapters/chapter-1',
      completed: false,
      available: true
    },
    {
      id: 2,
      title: 'Reading Employee Data',
      description:
        'Learn the READ operation using employee models, Angular Signals, filtering and modern template syntax.',
      route: '/chapters/chapter-2/learn',
      completed: false,
      available: true
    },
    {
      id: 3,
      title: 'Data Binding and Form Validation',
      description:
        'Learn two-way binding, validation rules and form state tracking.',
      route: '',
      completed: false,
      available: false
    },
    {
      id: 4,
      title: 'CRUD with JSON Server and RxJS',
      description:
        'Build practical create, read, update and delete operations.',
      route: '',
      completed: false,
      available: false
    },
    {
      id: 4,
      title: 'Angular Base Href',
      description:
        'Understand Angular 21 base href, root and subdirectory deployment, relative URLs, asset resolution, and production build configuration.',
      route: '/chapters/chapter-4',
      completed: false,
      available: true
    }
  ]);

  readonly totalChapters = computed(() => this.chapters().length);

  readonly completedChapters = computed(() =>
    this.chapters().filter(chapter => chapter.completed).length
  );

  readonly progressPercentage = computed(() => {
    const total = this.totalChapters();

    return total === 0
      ? 0
      : Math.round((this.completedChapters() / total) * 100);
  });
}