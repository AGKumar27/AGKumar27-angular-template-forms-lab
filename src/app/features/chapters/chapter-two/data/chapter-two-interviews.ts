import { InterviewQuestion } from
    '../../../../shared/learning/interview-questions/interview-questions';

export const CHAPTER_TWO_INTERVIEWS: InterviewQuestion[] = [
    {
        id: 'beginner-1',
        level: 'Beginner',
        question: 'What is CRUD?',
        answer:
            'CRUD stands for Create, Read, Update and Delete.'
    },
    {
        id: 'beginner-2',
        level: 'Beginner',
        question: 'What is interpolation?',
        answer:
            'Interpolation displays component values in templates using double curly braces.'
    },
    {
        id: 'beginner-3',
        level: 'Beginner',
        question: 'What is property binding?',
        answer:
            'Property binding assigns values to DOM properties using expressions inside square brackets.'
    },
    {
        id: 'intermediate-1',
        level: 'Intermediate',
        question: 'Why use track with @for?',
        answer:
            'Tracking provides stable identity for collection items and improves DOM reuse.'
    },
    {
        id: 'intermediate-2',
        level: 'Intermediate',
        question: 'What is the difference between signal and computed?',
        answer:
            'A writable Signal stores state, while computed derives a read-only value from reactive dependencies.'
    },
    {
        id: 'intermediate-3',
        level: 'Intermediate',
        question: 'How do you handle an empty employee list?',
        answer:
            'Use @if and @else to display employee records or an empty-state message.'
    },
    {
        id: 'advanced-1',
        level: 'Advanced',
        question: 'How would you optimize a large employee list?',
        answer:
            'Use stable tracking, server-side pagination, efficient filtering and virtualization when appropriate.'
    },
    {
        id: 'advanced-2',
        level: 'Advanced',
        question: 'How would you integrate an employee API?',
        answer:
            'Use HttpClient in a service, map API responses to typed models and handle loading and error states.'
    },
    {
        id: 'architect-1',
        level: 'Architect',
        question: 'How would you design a scalable employee management feature?',
        answer:
            'Separate models, API services, state management and presentation components with clear testing boundaries.'
    },
    {
        id: 'architect-2',
        level: 'Architect',
        question: 'How would you test an employee directory?',
        answer:
            'Use unit tests for filtering, integration tests for API behavior and Playwright for user workflows.'
    }
];