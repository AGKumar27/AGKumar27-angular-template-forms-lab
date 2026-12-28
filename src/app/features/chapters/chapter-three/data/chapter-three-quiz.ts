import { KnowledgeQuizQuestion } from
    '../../../../shared/learning/knowledge-quiz/knowledge-quiz';

export const CHAPTER_THREE_QUIZ: KnowledgeQuizQuestion[] = [
    {
        id: 'router',
        question: 'Which Angular package provides routing?',
        options: [
            '@angular/forms',
            '@angular/router',
            '@angular/common',
            '@angular/core'
        ],
        correctAnswer: 1,
        explanation:
            '@angular/router provides Angular routing services and directives.'
    },
    {
        id: 'provider',
        question: 'Which API registers routes in a standalone application?',
        options: [
            'provideHttpClient()',
            'provideRouter()',
            'bootstrapModule()',
            'provideAnimations()'
        ],
        correctAnswer: 1,
        explanation:
            'provideRouter(routes) registers router services and configuration.'
    },
    {
        id: 'outlet',
        question: 'Which directive displays the active routed component?',
        options: [
            'RouterLink',
            'RouterLinkActive',
            'RouterOutlet',
            'NgModel'
        ],
        correctAnswer: 2,
        explanation:
            'RouterOutlet marks the location where routed components appear.'
    },
    {
        id: 'active',
        question: 'Which directive highlights active navigation links?',
        options: [
            'RouterOutlet',
            'RouterLinkActive',
            'RouterLink',
            'NgClass'
        ],
        correctAnswer: 1,
        explanation:
            'RouterLinkActive applies CSS classes based on the active route.'
    },
    {
        id: 'lazy',
        question: 'Which property supports lazy loading a standalone component?',
        options: [
            'redirectTo',
            'pathMatch',
            'loadComponent',
            'title'
        ],
        correctAnswer: 2,
        explanation:
            'loadComponent supports dynamic imports for lazy-loaded standalone components.'
    },
    {
        id: 'redirect',
        question: 'Which pathMatch value is commonly used for an empty-path redirect?',
        options: [
            'prefix',
            'partial',
            'full',
            'exact'
        ],
        correctAnswer: 2,
        explanation:
            'pathMatch: "full" prevents an empty-path redirect from matching every URL prefix.'
    }
];