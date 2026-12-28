import { FaqItem } from
    '../../../../shared/learning/faq/faq';

export const CHAPTER_TWO_FAQS: FaqItem[] = [
    {
        id: 'read',
        question: 'What is the READ operation?',
        answer:
            'READ retrieves existing records and displays them without modifying the underlying data.'
    },
    {
        id: 'interface',
        question: 'Why create an Employee interface?',
        answer:
            'An interface defines the expected employee structure and provides compile-time type checking.'
    },
    {
        id: 'for',
        question: 'Why use @for instead of *ngFor?',
        answer:
            '@for provides built-in control flow and requires a tracking expression for efficient collection rendering.'
    },
    {
        id: 'track',
        question: 'What is the purpose of track employee.id?',
        answer:
            'It provides stable identity for each employee, helping Angular reuse DOM elements efficiently.'
    },
    {
        id: 'binding',
        question: 'What is the difference between interpolation and property binding?',
        answer:
            'Interpolation renders text, while property binding assigns values to DOM properties.'
    },
    {
        id: 'signals',
        question: 'Why use Signals?',
        answer:
            'Signals provide reactive state that Angular can track to update dependent views.'
    },
    {
        id: 'computed',
        question: 'What is a computed Signal?',
        answer:
            'A computed Signal derives a read-only value from other Signals and updates when its dependencies change.'
    },
    {
        id: 'phone',
        question: 'Why store phone numbers as strings?',
        answer:
            'Phone numbers are identifiers rather than quantities. Strings preserve leading zeros and formatting.'
    },
    {
        id: 'images',
        question: 'How should missing employee images be handled?',
        answer:
            'Display a placeholder when no image path exists and handle failed image requests separately.'
    },
    {
        id: 'json-server',
        question: 'Will employee data come from JSON Server?',
        answer:
            'Yes. Later chapters will retrieve employee data using HttpClient, RxJS and JSON Server.'
    }
];