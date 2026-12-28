import { Component, computed, input, signal } from '@angular/core';

// ============================================================
// Knowledge Quiz Models
// ============================================================

export interface KnowledgeQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// ============================================================
// Reusable Knowledge Quiz Component
// ============================================================

@Component({
  selector: 'app-knowledge-quiz',
  templateUrl: './knowledge-quiz.html',
  styleUrl: './knowledge-quiz.scss'
})
export class KnowledgeQuiz {

  // Questions supplied by the parent chapter.
  readonly questions = input.required<KnowledgeQuizQuestion[]>();

  // Optional heading.
  readonly heading = input('Knowledge Quiz');

  // Selected answers: question ID -> selected option index.
  readonly selectedAnswers = signal<Record<string, number>>({});

  // Indicates whether the quiz has been submitted.
  readonly submitted = signal(false);

  // ==========================================================
  // Quiz Statistics
  // ==========================================================

  readonly totalQuestions = computed(
    () => this.questions().length
  );

  readonly answeredQuestions = computed(() =>
    this.questions().filter(
      question => this.selectedAnswers()[question.id] !== undefined
    ).length
  );

  readonly isComplete = computed(() =>
    this.totalQuestions() > 0 &&
    this.answeredQuestions() === this.totalQuestions()
  );

  readonly score = computed(() =>
    this.questions().reduce(
      (total, question) =>
        total +
        (
          this.selectedAnswers()[question.id] === question.correctAnswer
            ? 1
            : 0
        ),
      0
    )
  );

  readonly percentage = computed(() => {
    const total = this.totalQuestions();

    return total === 0
      ? 0
      : Math.round((this.score() / total) * 100);
  });

  // ==========================================================
  // Answer Selection
  // ==========================================================

  selectAnswer(questionId: string, answerIndex: number): void {
    if (this.submitted()) {
      return;
    }

    this.selectedAnswers.update(current => ({
      ...current,
      [questionId]: answerIndex
    }));
  }

  // ==========================================================
  // Submit Quiz
  // ==========================================================

  submitQuiz(): void {
    if (this.isComplete()) {
      this.submitted.set(true);
    }
  }

  // ==========================================================
  // Reset Quiz
  // ==========================================================

  resetQuiz(): void {
    this.selectedAnswers.set({});
    this.submitted.set(false);
  }

  // ==========================================================
  // Answer Validation
  // ==========================================================

  isCorrect(question: KnowledgeQuizQuestion): boolean {
    return (
      this.selectedAnswers()[question.id] === question.correctAnswer
    );
  }
}