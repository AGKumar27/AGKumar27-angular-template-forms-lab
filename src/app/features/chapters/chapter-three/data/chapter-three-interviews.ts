import { InterviewQuestion } from
    '../../../../shared/learning/interview-questions/interview-questions';

export const CHAPTER_THREE_INTERVIEWS: InterviewQuestion[] = [
    {
        id: 'beginner-1',
        level: 'Beginner',
        question: 'What is routing in Angular?',
        answer:
            'Routing maps URL paths to Angular components and enables navigation between application views.'
    },
    {
        id: 'beginner-2',
        level: 'Beginner',
        question: 'What is RouterOutlet?',
        answer:
            'RouterOutlet defines where the currently activated routed component is rendered.'
    },
    {
        id: 'beginner-3',
        level: 'Beginner',
        question: 'What is RouterLink?',
        answer:
            'RouterLink provides declarative navigation without requiring a full page reload.'
    },
    {
        id: 'intermediate-1',
        level: 'Intermediate',
        question: 'What is the purpose of provideRouter()?',
        answer:
            'It registers router providers and route configuration for a standalone Angular application.'
    },
    {
        id: 'intermediate-2',
        level: 'Intermediate',
        question: 'What is the difference between component and loadComponent?',
        answer:
            'component references an eagerly imported component, while loadComponent can dynamically import a standalone component when its route is activated.'
    },
    {
        id: 'intermediate-3',
        level: 'Intermediate',
        question: 'How do you highlight the active navigation item?',
        answer:
            'Use RouterLinkActive to apply an active CSS class and style that class using SCSS.'
    },
    {
        id: 'advanced-1',
        level: 'Advanced',
        question: 'Why use lazy-loaded routes?',
        answer:
            'Lazy loading can reduce initial bundle size by loading feature code only when required.'
    },
    {
        id: 'advanced-2',
        level: 'Advanced',
        question: 'How would you test routing behavior?',
        answer:
            'Use RouterTestingHarness or router providers in unit tests, and Playwright to verify navigation in a browser.'
    },
    {
        id: 'architect-1',
        level: 'Architect',
        question: 'How would you organize routing in a large Angular application?',
        answer:
            'Group routes by feature, use lazy loading, define clear navigation boundaries and apply guards where access control is required.'
    },
    {
        id: 'architect-2',
        level: 'Architect',
        question: 'How would you improve navigation performance?',
        answer:
            'Use lazy-loaded features, appropriate preloading strategies, efficient bundles and route-level performance monitoring.'
    }
];