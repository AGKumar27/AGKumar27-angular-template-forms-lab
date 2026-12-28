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
// Chapter 4 Learning Data
// ============================================================

import { CHAPTER_FOUR_NOTES } from './data/chapter-four-notes';
import { CHAPTER_FOUR_COMPARISONS } from './data/chapter-four-comparison';
import { CHAPTER_FOUR_FAQS } from './data/chapter-four-faqs';
import { CHAPTER_FOUR_INTERVIEWS } from './data/chapter-four-interviews';
import { CHAPTER_FOUR_QUIZ } from './data/chapter-four-quiz';

// ============================================================
// Chapter 4 Container
// ============================================================

@Component({
  selector: 'app-chapter-four',
  imports: [
    RouterLink,
    LearningNotes,
    VersionComparison,
    Faq,
    InterviewQuestions,
    KnowledgeQuiz
  ],
  templateUrl: './chapter-four.html',
  styleUrl: './chapter-four.scss'
})
export class ChapterFour {

  // ==========================================================
  // Chapter Metadata
  // ==========================================================

  readonly chapterNumber = 4;

  readonly title = 'Angular Base Href';

  readonly description =
    'Understand how Angular 21 uses the HTML base href to resolve navigation URLs, load application assets, and support deployment at the root or within a subdirectory.';

  // ==========================================================
  // Demonstration Routes
  // ==========================================================

  readonly dashboardRoute = '/dashboard';

  readonly employeeListRoute = '/employees/list';

  readonly employeeCreateRoute = '/employees/create';

  // ==========================================================
  // Chapter-Specific Learning Content
  // ==========================================================

  readonly notes = CHAPTER_FOUR_NOTES;

  readonly comparisons = CHAPTER_FOUR_COMPARISONS;

  readonly faqs = CHAPTER_FOUR_FAQS;

  readonly interviews = CHAPTER_FOUR_INTERVIEWS;

  readonly quiz = CHAPTER_FOUR_QUIZ;
}