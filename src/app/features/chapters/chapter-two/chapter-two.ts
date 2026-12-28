import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// ============================================================
// Reusable Learning Components
// ============================================================

import { LearningNotes } from '../../../shared/learning/learning-notes/learning-notes';
import { VersionComparison } from '../../../shared/learning/version-comparison/version-comparison';
import { Faq } from '../../../shared/learning/faq/faq';
import { InterviewQuestions } from '../../../shared/learning/interview-questions/interview-questions';
import { KnowledgeQuiz } from '../../../shared/learning/knowledge-quiz/knowledge-quiz';

// ============================================================
// Chapter 2 Learning Data
// ============================================================

import { CHAPTER_TWO_NOTES } from './data/chapter-two-notes';
import { CHAPTER_TWO_COMPARISONS } from './data/chapter-two-comparison';
import { CHAPTER_TWO_FAQS } from './data/chapter-two-faqs';
import { CHAPTER_TWO_INTERVIEWS } from './data/chapter-two-interviews';
import { CHAPTER_TWO_QUIZ } from './data/chapter-two-quiz';

// ============================================================
// Chapter 2 Container
// ============================================================

@Component({
  selector: 'app-chapter-two',
  imports: [
    RouterLink,
    LearningNotes,
    VersionComparison,
    Faq,
    InterviewQuestions,
    KnowledgeQuiz
  ],
  templateUrl: './chapter-two.html',
  styleUrl: './chapter-two.scss'
})
export class ChapterTwo {

  // Chapter metadata
  readonly chapterNumber = 2;
  readonly title = 'Reading Employee Data in Angular';
  readonly description =
    'Learn the READ operation using Angular 21 standalone components, Signals, data binding and modern template syntax.';

  // Working demonstration route
  readonly demoRoute = '/chapters/chapter-2';

  // Chapter-specific learning content
  readonly notes = CHAPTER_TWO_NOTES;
  readonly comparisons = CHAPTER_TWO_COMPARISONS;
  readonly faqs = CHAPTER_TWO_FAQS;
  readonly interviews = CHAPTER_TWO_INTERVIEWS;
  readonly quiz = CHAPTER_TWO_QUIZ;
}