import { FaqItem } from
    '../../../../shared/learning/faq/faq';

export const CHAPTER_THREE_FAQS: FaqItem[] = [
    {
        id: 'router',
        question: 'What is Angular Router?',
        answer:
            'Angular Router is the official Angular library for navigating between application views based on URL paths.'
    },
    {
        id: 'routes',
        question: 'What is the Routes type?',
        answer:
            'Routes is a TypeScript type representing an array of Angular route configurations. It provides compile-time validation and editor assistance.'
    },
    {
        id: 'provide-router',
        question: 'Why use provideRouter()?',
        answer:
            'provideRouter() registers the routing services and configuration required by a standalone Angular application.'
    },
    {
        id: 'router-link',
        question: 'What is RouterLink?',
        answer:
            'RouterLink is an Angular directive that enables declarative client-side navigation.'
    },
    {
        id: 'router-link-active',
        question: 'What is RouterLinkActive?',
        answer:
            'RouterLinkActive adds or removes CSS classes based on whether the associated route is active.'
    },
    {
        id: 'router-outlet',
        question: 'What is RouterOutlet?',
        answer:
            'RouterOutlet is a directive that marks where Angular displays the component activated by the current route.'
    },
    {
        id: 'path-match',
        question: 'What is the difference between full and prefix path matching?',
        answer:
            'Full matching requires the complete remaining URL to match, while prefix matching allows a route to match the beginning of the remaining URL.'
    },
    {
        id: 'lazy-loading',
        question: 'What is lazy loading?',
        answer:
            'Lazy loading delays loading a feature until it is needed, which can reduce initial application download size.'
    },
    {
        id: 'standalone',
        question: 'Does Angular 21 require AppModule?',
        answer:
            'No. Standalone Angular applications can bootstrap components directly and register routing using provideRouter().'
    },
    {
        id: 'selector',
        question: 'Should we remove the selector from a routed component?',
        answer:
            'No. A routed standalone component can retain its selector. Angular Router activates it through RouterOutlet, and removing the selector is unnecessary.'
    }
];