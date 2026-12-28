import { KnowledgeQuizQuestion } from
  '../../../../shared/learning/knowledge-quiz/knowledge-quiz';

export const CHAPTER_FOUR_QUIZ: KnowledgeQuizQuestion[] = [
  {
    id: 'base',
    question: 'Which HTML element defines the document base URL?',
    options: [
      '<router-outlet>',
      '<base>',
      '<link>',
      '<script>'
    ],
    correctAnswer: 1,
    explanation:
      'The HTML base element defines the base URL used to resolve relative URLs.'
  },
  {
    id: 'root',
    question: 'Which base href is commonly used for root deployment?',
    options: [
      '/emp/',
      './assets/',
      '/',
      '/dashboard/'
    ],
    correctAnswer: 2,
    explanation:
      'A base href of / is commonly used when the application is hosted at the domain root.'
  },
  {
    id: 'subfolder',
    question: 'Which base href is appropriate for an application hosted under /emp/?',
    options: [
      '/',
      '/emp/',
      '/employees/',
      './dashboard'
    ],
    correctAnswer: 1,
    explanation:
      'The base href should match the application deployment subdirectory.'
  },
  {
    id: 'build',
    question: 'Which command configures base href during production build?',
    options: [
      'ng test --base-href /emp/',
      'ng generate --base-href /emp/',
      'ng build --base-href /emp/',
      'ng lint --base-href /emp/'
    ],
    correctAnswer: 2,
    explanation:
      'Angular CLI supports the --base-href option during builds.'
  },
  {
    id: 'relative',
    question: 'Which URL is relative to the document base URL?',
    options: [
      '/images/mark.png',
      'https://example.com/images/mark.png',
      'images/mark.png',
      '//example.com/images/mark.png'
    ],
    correctAnswer: 2,
    explanation:
      'A relative URL without a leading slash resolves against the document base URL.'
  },
  {
    id: 'refresh',
    question: 'What commonly causes a 404 when refreshing an Angular nested route?',
    options: [
      'Missing component selector',
      'Incorrect TypeScript interface',
      'Missing server fallback configuration',
      'Using Signals'
    ],
    correctAnswer: 2,
    explanation:
      'The server must be configured to serve the Angular application entry page for client-side routes.'
  }
];