import { LearningNote } from
    '../../../../shared/learning/learning-notes/learning-notes';

export const CHAPTER_THREE_NOTES: LearningNote[] = [
    {
        id: 'routing-introduction',
        title: 'Introduction to Angular Routing',
        description:
            'Angular Router enables navigation between different views in a single-page application without requiring a full browser reload.',
        keyPoints: [
            'Angular Router maps URL paths to components.',
            'Navigation changes the active view inside RouterOutlet.',
            'The application shell can remain visible during navigation.',
            'Routes are configured using the Routes type.',
            'Angular 21 supports standalone and lazy-loaded components.'
        ]
    },
    {
        id: 'creating-components',
        title: 'Creating Components for Navigation',
        description:
            'Different application views can be implemented as standalone Angular components.',
        keyPoints: [
            'Use Angular CLI to generate components.',
            'Example: ng generate component features/employees/create-employee.',
            'Standalone components do not require NgModule declarations.',
            'A component can be associated with a route.',
            'Components can be loaded lazily when users navigate to them.'
        ]
    },
    {
        id: 'router-configuration',
        title: 'Configuring Angular Router',
        description:
            'Standalone Angular applications register routing providers during application bootstrap.',
        keyPoints: [
            'Routes is imported from @angular/router.',
            'Routes provides compile-time checking for route definitions.',
            'provideRouter(routes) registers routing services.',
            'app.routes.ts stores application route definitions.',
            'RouterModule.forRoot() is not required in our standalone application.'
        ]
    },
    {
        id: 'route-definition',
        title: 'Defining Application Routes',
        description:
            'Each route maps a URL path to a component or a lazily loaded component.',
        keyPoints: [
            'The path property defines the URL segment.',
            'component directly references an imported component.',
            'loadComponent lazily imports a standalone component.',
            'redirectTo redirects navigation to another URL.',
            'The wildcard route handles unmatched URLs.'
        ]
    },
    {
        id: 'router-link',
        title: 'RouterLink Directive',
        description:
            'RouterLink provides declarative navigation between Angular application routes.',
        keyPoints: [
            'RouterLink is imported from @angular/router.',
            'Example: routerLink="/employees/list".',
            'RouterLink enables client-side navigation.',
            'Absolute paths begin with a forward slash.',
            'Relative paths are resolved against the current route.'
        ]
    },
    {
        id: 'router-link-active',
        title: 'RouterLinkActive Directive',
        description:
            'RouterLinkActive applies CSS classes when a linked route is active.',
        keyPoints: [
            'RouterLinkActive helps identify the current page.',
            'Example: routerLinkActive="active".',
            'Use routerLinkActiveOptions for exact matching.',
            'Custom SCSS can style active navigation links.',
            'Our application already imports RouterLinkActive in Sidebar.'
        ]
    },
    {
        id: 'router-outlet',
        title: 'RouterOutlet Directive',
        description:
            'RouterOutlet marks the location where Angular renders the component associated with the active route.',
        keyPoints: [
            'RouterOutlet is imported from @angular/router.',
            'The root component can contain a RouterOutlet.',
            'Navigation replaces the activated routed view.',
            'The surrounding application shell remains visible.',
            'Our App component already contains a RouterOutlet.'
        ]
    },
    {
        id: 'redirects',
        title: 'Default Routes and Redirects',
        description:
            'Redirect routes automatically navigate users from one URL to another.',
        keyPoints: [
            'An empty path can redirect to the dashboard.',
            'Example: { path: "", redirectTo: "dashboard", pathMatch: "full" }.',
            'pathMatch supports full and prefix matching.',
            'Full matching is commonly used for empty-path redirects.',
            'A wildcard route can redirect unknown URLs.'
        ]
    },
    {
        id: 'lazy-loading',
        title: 'Lazy Loading Standalone Components',
        description:
            'Lazy loading allows Angular to load feature components when their routes are activated.',
        keyPoints: [
            'loadComponent uses a dynamic import.',
            'Lazy loading can reduce initial JavaScript downloads.',
            'Angular creates separate chunks for lazy-loaded features.',
            'Our Chapter 1 and Chapter 2 routes already use loadComponent.',
            'Lazy loading does not require feature NgModules.'
        ]
    },
    {
        id: 'navigation-testing',
        title: 'Testing Angular Navigation',
        description:
            'Routing behavior should be verified using Angular unit tests and browser-based end-to-end tests.',
        keyPoints: [
            'provideRouter([]) supplies Router dependencies in unit tests.',
            'Vitest can verify component creation and navigation links.',
            'Playwright can verify URL changes.',
            'Tests should confirm that the expected routed component appears.',
            'Existing employee routes must remain functional.'
        ]
    }
];