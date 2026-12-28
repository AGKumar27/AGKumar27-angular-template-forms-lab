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
// Chapter 3 Learning Data
// ============================================================

import { CHAPTER_THREE_NOTES } from './data/chapter-three-notes';
import { CHAPTER_THREE_COMPARISONS } from './data/chapter-three-comparison';
import { CHAPTER_THREE_FAQS } from './data/chapter-three-faqs';
import { CHAPTER_THREE_INTERVIEWS } from './data/chapter-three-interviews';
import { CHAPTER_THREE_QUIZ } from './data/chapter-three-quiz';

// ============================================================
// Chapter 3 Container
// ============================================================

@Component({
  selector: 'app-chapter-three',
  imports: [
    RouterLink,
    LearningNotes,
    VersionComparison,
    Faq,
    InterviewQuestions,
    KnowledgeQuiz
  ],
  templateUrl: './chapter-three.html',
  styleUrl: './chapter-three.scss'
})
export class ChapterThree {

  // Chapter metadata
  readonly chapterNumber = 3;
  readonly title = 'Angular Routing and Navigation';
  readonly description =
    'Learn how Angular 21 uses standalone components, route configuration, RouterLink, RouterLinkActive, RouterOutlet, redirects and lazy loading to build single-page applications.';

  // Practical demonstration routes
  readonly listRoute = '/employees/list';
  readonly createRoute = '/employees/create';

  // Chapter-specific learning content
  readonly notes = CHAPTER_THREE_NOTES;
  readonly comparisons = CHAPTER_THREE_COMPARISONS;
  readonly faqs = CHAPTER_THREE_FAQS;
  readonly interviews = CHAPTER_THREE_INTERVIEWS;
  readonly quiz = CHAPTER_THREE_QUIZ;
}