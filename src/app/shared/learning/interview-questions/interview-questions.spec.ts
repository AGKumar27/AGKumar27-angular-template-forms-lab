import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  InterviewQuestions,
  InterviewQuestion
} from './interview-questions';

describe('InterviewQuestions', () => {
  let fixture: ComponentFixture<InterviewQuestions>;
  let component: InterviewQuestions;

  const mockQuestions: InterviewQuestion[] = [
    {
      id: 'q1',
      level: 'Beginner',
      question: 'What is CRUD?',
      answer: 'Create, Read, Update and Delete.'
    },
    {
      id: 'q2',
      level: 'Intermediate',
      question: 'What is @for?',
      answer: 'Angular built-in collection rendering.'
    },
    {
      id: 'q3',
      level: 'Architect',
      question: 'How would you design a scalable Angular feature?',
      answer: 'Use feature-based architecture.'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterviewQuestions]
    }).compileComponents();

    fixture = TestBed.createComponent(InterviewQuestions);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('questions', mockQuestions);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display all questions initially', () => {
    expect(component.filteredQuestions().length).toBe(3);
  });

  it('should calculate total question count', () => {
    expect(component.totalQuestions()).toBe(3);
  });

  it('should filter beginner questions', () => {
    component.selectLevel('Beginner');

    expect(component.filteredQuestions().length).toBe(1);
    expect(component.filteredQuestions()[0].level).toBe('Beginner');
  });

  it('should filter architect questions', () => {
    component.selectLevel('Architect');

    expect(component.filteredQuestions().length).toBe(1);
    expect(component.filteredQuestions()[0].level).toBe('Architect');
  });

  it('should reset expanded question when changing level', () => {
    component.toggleAnswer('q1');
    component.selectLevel('Intermediate');

    expect(component.expandedQuestionId()).toBeNull();
  });

  it('should expand a question answer', () => {
    component.toggleAnswer('q1');

    expect(component.expandedQuestionId()).toBe('q1');
  });

  it('should collapse an expanded answer', () => {
    component.toggleAnswer('q1');
    component.toggleAnswer('q1');

    expect(component.expandedQuestionId()).toBeNull();
  });

  it('should collapse all answers', () => {
    component.toggleAnswer('q1');
    component.collapseAll();

    expect(component.expandedQuestionId()).toBeNull();
  });

  it('should render all question cards', () => {
    const cards = fixture.nativeElement.querySelectorAll(
      '.question-item'
    );

    expect(cards.length).toBe(3);
  });

  it('should display empty state for missing level', async () => {
    component.selectLevel('Advanced');

    await fixture.whenStable();

    const emptyState = fixture.nativeElement.querySelector(
      '.empty-state'
    ) as HTMLElement;

    expect(emptyState).toBeTruthy();
  });
});