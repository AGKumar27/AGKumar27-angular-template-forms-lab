import { VersionComparisonItem } from
    '../../../../shared/learning/version-comparison/version-comparison';

export const CHAPTER_THREE_COMPARISONS: VersionComparisonItem[] = [
    {
        id: 'architecture',
        concept: 'Application Architecture',
        angular5: 'NgModule-based application',
        angular21: 'Standalone application',
        explanation:
            'Angular 21 supports standalone application architecture without requiring a root AppModule.'
    },
    {
        id: 'router-registration',
        concept: 'Router Registration',
        angular5: 'RouterModule.forRoot(appRoutes)',
        angular21: 'provideRouter(routes)',
        explanation:
            'Standalone applications register routing services using provideRouter during application bootstrap.'
    },
    {
        id: 'component-generation',
        concept: 'Component Generation',
        angular5: 'ng g c employees/createEmployee',
        angular21: 'ng generate component features/employees/create-employee',
        explanation:
            'Modern Angular projects use standalone components by default.'
    },
    {
        id: 'route-loading',
        concept: 'Route Loading',
        angular5: 'component: ListEmployeesComponent',
        angular21: 'loadComponent with dynamic import',
        explanation:
            'loadComponent supports lazy loading of standalone components.'
    },
    {
        id: 'router-link',
        concept: 'Navigation Links',
        angular5: 'routerLink="list"',
        angular21: 'routerLink="/employees/list"',
        explanation:
            'RouterLink remains supported. Absolute links provide predictable navigation from different routes.'
    },
    {
        id: 'router-outlet',
        concept: 'Routed View',
        angular5: '<router-outlet></router-outlet>',
        angular21: '<router-outlet />',
        explanation:
            'RouterOutlet continues to render the activated route component. Angular templates support self-closing component elements.'
    },
    {
        id: 'active-navigation',
        concept: 'Active Navigation',
        angular5: 'RouterLinkActive',
        angular21: 'RouterLinkActive with custom SCSS',
        explanation:
            'RouterLinkActive remains available and can apply styles to the currently active navigation item.'
    },
    {
        id: 'styling',
        concept: 'Navigation Styling',
        angular5: 'Bootstrap navbar',
        angular21: 'Custom SCSS sidebar',
        explanation:
            'Our application uses a custom sidebar instead of Bootstrap navigation.'
    },
    {
        id: 'testing',
        concept: 'Routing Tests',
        angular5: 'Karma and Jasmine',
        angular21: 'Vitest and Playwright',
        explanation:
            'Our Angular 21 project uses Vitest for unit tests and Playwright for browser navigation tests.'
    }
];
