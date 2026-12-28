import { LearningNote } from
    '../../../../shared/learning/learning-notes/learning-notes';

export const CHAPTER_TWO_NOTES: LearningNote[] = [
    {
        id: 'read-operation',
        title: 'Understanding the READ Operation',
        description:
            'The READ operation retrieves existing records and presents them to users without modifying the underlying data.',
        keyPoints: [
            'READ is one of the four CRUD operations.',
            'Data can initially be stored in a local array.',
            'Production applications commonly retrieve data from APIs.',
            'Angular components render employee data in templates.',
            'Our example displays Mark, Mary and John.'
        ]
    },
    {
        id: 'employee-model',
        title: 'Creating the Employee Model',
        description:
            'A TypeScript interface defines the expected structure of an employee record and enables compile-time type checking.',
        keyPoints: [
            'Interfaces define the shape of objects.',
            'Optional properties use the ? modifier.',
            'Phone numbers are stored as strings.',
            'Date objects are used for local employee data.',
            'API date strings require appropriate conversion.'
        ]
    },
    {
        id: 'standalone-component',
        title: 'Creating a Standalone Component',
        description:
            'Standalone components encapsulate employee-list presentation and behavior without requiring NgModule declarations.',
        keyPoints: [
            'Angular CLI generates component files.',
            'Standalone components declare template dependencies through imports.',
            'Feature-based folders improve maintainability.',
            'Components can be lazy-loaded through routes.',
            'Unit tests should be generated and maintained.'
        ]
    },
    {
        id: 'interpolation',
        title: 'Interpolation',
        description:
            'Interpolation displays component values in Angular templates.',
        keyPoints: [
            'Interpolation uses double curly braces.',
            'Example: {{ employee.name }}.',
            'Angular evaluates expressions against component state.',
            'Interpolation is suitable for displaying text.',
            'Reactive changes update the displayed values.'
        ]
    },
    {
        id: 'property-binding',
        title: 'Property Binding',
        description:
            'Property binding connects a component expression to a DOM property.',
        keyPoints: [
            'Property binding uses square brackets.',
            'Example: [src]="employee.photoPath".',
            'It is useful for image sources and other DOM properties.',
            'Property values update when component state changes.',
            'Image paths should reference valid public assets.'
        ]
    },
    {
        id: 'control-flow',
        title: 'Modern Angular Control Flow',
        description:
            'Angular 21 supports built-in template control flow for collections and conditional content.',
        keyPoints: [
            '@for iterates through employee records.',
            'track employee.id identifies each record.',
            '@if conditionally displays content.',
            '@else displays alternative content.',
            'An empty state is displayed when filters return no employees.'
        ]
    },
    {
        id: 'signals',
        title: 'Signals and Computed Values',
        description:
            'Signals store reactive state and computed Signals derive values from that state.',
        keyPoints: [
            'signal() stores employee records.',
            'computed() derives filtered employees.',
            'Search and filter selections use Signals.',
            'Computed values update when dependencies change.',
            'Signals are suitable for synchronous UI state.'
        ]
    },
    {
        id: 'testing',
        title: 'Testing the Employee READ Operation',
        description:
            'Vitest and Playwright help verify employee-list functionality.',
        keyPoints: [
            'Vitest tests filtering and component logic.',
            'Playwright tests real browser interactions.',
            'Verify employee statistics and displayed records.',
            'Test combined filters and empty states.',
            'Test responsive layouts and navigation.'
        ]
    }
];