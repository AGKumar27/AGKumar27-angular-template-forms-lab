import { VersionComparisonItem } from
    '../../../../shared/learning/version-comparison/version-comparison';

export const CHAPTER_TWO_COMPARISONS: VersionComparisonItem[] = [
    {
        id: 'model',
        concept: 'Employee Model',
        angular5: 'Employee class with properties',
        angular21: 'Strongly typed Employee interface',
        explanation:
            'Interfaces are useful for describing data transfer objects. Classes remain supported when runtime behavior is required.'
    },
    {
        id: 'architecture',
        concept: 'Component Architecture',
        angular5: 'NgModule-based component',
        angular21: 'Standalone component',
        explanation:
            'Standalone components declare their template dependencies directly and simplify feature composition.'
    },
    {
        id: 'iteration',
        concept: 'Collection Rendering',
        angular5: '*ngFor',
        angular21: '@for with track',
        explanation:
            'Built-in @for control flow provides explicit tracking of collection items.'
    },
    {
        id: 'conditional',
        concept: 'Conditional Rendering',
        angular5: '*ngIf',
        angular21: '@if and @else',
        explanation:
            'Built-in control flow supports conditional rendering directly in Angular templates.'
    },
    {
        id: 'state',
        concept: 'Employee Data',
        angular5: 'Hardcoded component array',
        angular21: 'Signal-based sample data',
        explanation:
            'Signals provide reactive state. A regular array remains valid when reactive state is unnecessary.'
    },
    {
        id: 'filtering',
        concept: 'Filtering',
        angular5: 'Manual component logic',
        angular21: 'Signals and computed values',
        explanation:
            'Computed Signals automatically derive filtered employee records from search and filter state.'
    },
    {
        id: 'styling',
        concept: 'Styling',
        angular5: 'Bootstrap 3 panels',
        angular21: 'Custom reusable SCSS',
        explanation:
            'Our learning application uses custom SCSS to maintain a consistent design without Bootstrap.'
    },
    {
        id: 'testing',
        concept: 'Testing',
        angular5: 'Unit tests skipped in tutorial',
        angular21: 'Vitest and Playwright',
        explanation:
            'Vitest validates component behavior, while Playwright validates browser interactions.'
    },
    {
        id: 'images',
        concept: 'Image Assets',
        angular5: 'src/assets/images',
        angular21: 'public/images',
        explanation:
            'Our Angular 21 project serves static employee images from the public directory.'
    }
];