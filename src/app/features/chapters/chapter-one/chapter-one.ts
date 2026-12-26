import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-chapter-one',
  imports: [RouterLink],
  templateUrl: './chapter-one.html',
  styleUrl: './chapter-one.scss'
})
export class ChapterOne {

  readonly title = signal('Introduction and Project Setup');

  readonly learningObjectives = signal([
    'Understand CRUD operations in Angular',
    'Understand Angular CLI and its benefits',
    'Explore Angular 21 project structure',
    'Understand standalone components',
    'Compare Angular 5 and Angular 21',
    'Understand the role of Vitest and Playwright'
  ]);
}