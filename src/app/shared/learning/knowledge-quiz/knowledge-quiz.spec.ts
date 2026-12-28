import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  KnowledgeQuiz,
  KnowledgeQuizQuestion
} from './knowledge-quiz';

describe('KnowledgeQuiz', () => {
  let fixture: ComponentFixture<KnowledgeQuiz>;
  let component: KnowledgeQuiz;

  const mockQuestions: KnowledgeQuizQuestion[] = [
    {
      id: 'q1',
      question: 'What does READ do?',
      options: ['Create', 'Retrieve', 'Delete'],
      correctAnswer: 1,
      explanation: 'READ retrieves existing records.'
    },
    {
      id: 'q2',
      question: 'Which syntax renders collections?',
      options: ['@if', '@for', '@switch'],
      correctAnswer: 1,
      explanation: '@for renders collections.'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KnowledgeQuiz]
    }).compileComponents();

    fixture = TestBed.createComponent(KnowledgeQuiz);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('questions', mockQuestions);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate total questions', () => {
    expect(component.totalQuestions()).toBe(2);
  });

  it('should initially have zero answers', () => {
    expect(component.answeredQuestions()).toBe(0);
  });

  it('should select an answer', () => {
    component.selectAnswer('q1', 1);

    expect(component.selectedAnswers()['q1']).toBe(1);
  });

  it('should calculate answered question count', () => {
    component.selectAnswer('q1', 1);

    expect(component.answeredQuestions()).toBe(1);
  });

  it('should prevent incomplete submission', () => {
    component.selectAnswer('q1', 1);
    component.submitQuiz();

    expect(component.submitted()).toBe(false);
  });

  it('should submit completed quiz', () => {
    component.selectAnswer('q1', 1);
    component.selectAnswer('q2', 1);

    component.submitQuiz();

    expect(component.submitted()).toBe(true);
  });

  it('should calculate perfect score', () => {
    component.selectAnswer('q1', 1);
    component.selectAnswer('q2', 1);

    expect(component.score()).toBe(2);
    expect(component.percentage()).toBe(100);
  });

  it('should calculate partial score', () => {
    component.selectAnswer('q1', 1);
    component.selectAnswer('q2', 0);

    expect(component.score()).toBe(1);
    expect(component.percentage()).toBe(50);
  });

  it('should prevent answer changes after submission', () => {
    component.selectAnswer('q1', 1);
    component.selectAnswer('q2', 1);
    component.submitQuiz();

    component.selectAnswer('q1', 0);

    expect(component.selectedAnswers()['q1']).toBe(1);
  });

  it('should reset quiz', () => {
    component.selectAnswer('q1', 1);
    component.selectAnswer('q2', 1);
    component.submitQuiz();

    component.resetQuiz();

    expect(component.selectedAnswers()).toEqual({});
    expect(component.submitted()).toBe(false);
  });

  it('should display quiz result after submission', async () => {
    component.selectAnswer('q1', 1);
    component.selectAnswer('q2', 1);
    component.submitQuiz();

    await fixture.whenStable();

    const result = fixture.nativeElement.querySelector(
      '.quiz-result'
    ) as HTMLElement;

    expect(result.textContent).toContain('2 / 2');
  });

  it('should display empty state when no questions exist', async () => {
    fixture.componentRef.setInput('questions', []);

    await fixture.whenStable();

    const emptyState = fixture.nativeElement.querySelector(
      '.empty-state'
    ) as HTMLElement;

    expect(emptyState).toBeTruthy();
  });
});