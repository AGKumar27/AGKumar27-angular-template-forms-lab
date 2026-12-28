import { KnowledgeQuizQuestion } from
    '../../../../shared/learning/knowledge-quiz/knowledge-quiz';

export const CHAPTER_TWO_QUIZ: KnowledgeQuizQuestion[] = [
    {
        id: 'read',
        question: 'Which operation retrieves existing employee records?',
        options: ['Create', 'Read', 'Update', 'Delete'],
        correctAnswer: 1,
        explanation:
            'READ retrieves existing records without modifying them.'
    },
    {
        id: 'for',
        question: 'Which Angular syntax renders a collection?',
        options: ['@if', '@for', '@switch', '@defer'],
        correctAnswer: 1,
        explanation:
            '@for iterates through collections in Angular templates.'
    },
    {
        id: 'track',
        question: 'Which expression tracks employees efficiently?',
        options: [
            'track employee.id',
            'track employee.name.length',
            'track Math.random()',
            'track Date.now()'
        ],
        correctAnswer: 0,
        explanation:
            'A stable unique identifier such as employee.id is preferred.'
    },
    {
        id: 'computed',
        question: 'Which API creates a derived reactive value?',
        options: [
            'signal()',
            'computed()',
            'effect()',
            'inject()'
        ],
        correctAnswer: 1,
        explanation:
            'computed() derives a read-only reactive value.'
    },
    {
        id: 'property-binding',
        question: 'Which syntax binds an image source?',
        options: [
            '{{ src }}',
            '[src]="employee.photoPath"',
            '(src)="employee.photoPath"',
            '#src="employee.photoPath"'
        ],
        correctAnswer: 1,
        explanation:
            'Property binding uses square brackets to bind DOM properties.'
    }
];