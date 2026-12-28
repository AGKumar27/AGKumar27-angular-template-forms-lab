import { Component, computed, input, signal } from '@angular/core';

// ============================================================
// Interview Question Models
// ============================================================

export type InterviewLevel =
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'
  | 'Architect';

export type InterviewLevelFilter =
  | 'All'
  | InterviewLevel;

export interface InterviewQuestion {
  id: string;
  level: InterviewLevel;
  question: string;
  answer: string;
}

// ============================================================
// Reusable Interview Questions Component
// ============================================================

@Component({
  selector: 'app-interview-questions',
  templateUrl: './interview-questions.html',
  styleUrl: './interview-questions.scss'
})
export class InterviewQuestions {

  // Questions supplied by the parent chapter.
  readonly questions = input.required<InterviewQuestion[]>();

  // Optional heading.
  readonly heading = input('Interview Questions');

  // Available question levels.
  readonly levels: InterviewLevelFilter[] = [
    'All',
    'Beginner',
    'Intermediate',
    'Advanced',
    'Architect'
  ];

  // Selected experience level.
  readonly selectedLevel = signal<InterviewLevelFilter>('All');

  // Currently expanded answer.
  readonly expandedQuestionId = signal<string | null>(null);

  // ==========================================================
  // Filtered Questions
  // ==========================================================

  readonly filteredQuestions = computed(() => {
    const level = this.selectedLevel();

    return level === 'All'
      ? this.questions()
      : this.questions().filter(
        question => question.level === level
      );
  });

  // ==========================================================
  // Question Counts
  // ==========================================================

  readonly totalQuestions = computed(
    () => this.questions().length
  );

  readonly displayedQuestions = computed(
    () => this.filteredQuestions().length
  );

  // ==========================================================
  // Interaction Methods
  // ==========================================================

  selectLevel(level: InterviewLevelFilter): void {
    this.selectedLevel.set(level);
    this.expandedQuestionId.set(null);
  }

  toggleAnswer(id: string): void {
    this.expandedQuestionId.update(current =>
      current === id ? null : id
    );
  }

  collapseAll(): void {
    this.expandedQuestionId.set(null);
  }
}