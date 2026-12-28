import { VersionComparisonItem } from
  '../../../../shared/learning/version-comparison/version-comparison';

export const CHAPTER_FOUR_COMPARISONS: VersionComparisonItem[] = [
  {
    id: 'base-element',
    concept: 'HTML Base Element',
    angular5: '<base href="/">',
    angular21: '<base href="/">',
    explanation:
      'The HTML base element remains relevant in Angular 21. Its purpose has not changed.'
  },
  {
    id: 'root-deployment',
    concept: 'Root Deployment',
    angular5: '<base href="/">',
    angular21: '<base href="/">',
    explanation:
      'Both Angular versions can use / when deployed at the domain root.'
  },
  {
    id: 'subdirectory',
    concept: 'Subdirectory Deployment',
    angular5: '<base href="/emp/">',
    angular21: '<base href="/emp/">',
    explanation:
      'Both versions require an appropriate base path when deployed under a subdirectory.'
  },
  {
    id: 'routing',
    concept: 'Routing Configuration',
    angular5: 'RouterModule.forRoot(appRoutes)',
    angular21: 'provideRouter(routes)',
    explanation:
      'Standalone Angular applications register routing providers using provideRouter().'
  },
  {
    id: 'navigation',
    concept: 'Navigation Links',
    angular5: 'routerLink="list"',
    angular21: 'routerLink="/employees/list"',
    explanation:
      'RouterLink remains supported. Application-absolute RouterLink values are still resolved within the configured Angular base path.'
  },
  {
    id: 'build',
    concept: 'Production Build',
    angular5: 'ng build --base-href /emp/',
    angular21: 'ng build --base-href /emp/',
    explanation:
      'The Angular CLI build option can configure the generated base href for deployment.'
  },
  {
    id: 'assets',
    concept: 'Static Assets',
    angular5: 'src/assets',
    angular21: 'public/',
    explanation:
      'Our Angular 21 project uses public/ for static assets. The browser still resolves relative asset URLs against the base URL.'
  },
  {
    id: 'lazy-loading',
    concept: 'Lazy Loading',
    angular5: 'NgModule-based lazy loading',
    angular21: 'Standalone loadComponent()',
    explanation:
      'Modern Angular supports lazy-loaded standalone components while preserving base-path-aware navigation.'
  },
  {
    id: 'testing',
    concept: 'Testing',
    angular5: 'Karma and Jasmine',
    angular21: 'Vitest and Playwright',
    explanation:
      'Our project uses Vitest for component tests and Playwright for browser navigation and deployment verification.'
  }
];