import { LearningNote } from
  '../../../../shared/learning/learning-notes/learning-notes';

export const CHAPTER_FOUR_NOTES: LearningNote[] = [
  {
    id: 'base-href-introduction',
    title: 'Introduction to Angular Base Href',
    description:
      'The HTML base element defines the base URL used to resolve relative URLs in an Angular application.',
    keyPoints: [
      'The base element is placed inside the head element of index.html.',
      'Angular Router uses the base href when constructing navigation URLs.',
      'Browsers use the base URL to resolve relative resource URLs.',
      'Angular CLI projects commonly use <base href="/">.',
      'The configured base path should match the application deployment location.'
    ]
  },
  {
    id: 'root-deployment',
    title: 'Root-Level Application Deployment',
    description:
      'An application deployed at the domain root commonly uses a base href of /. ',
    keyPoints: [
      'Example: <base href="/">.',
      'The application is hosted at the root URL.',
      'The dashboard route resolves to /dashboard.',
      'The employee list route resolves to /employees/list.',
      'Root deployment is commonly used during local development.'
    ]
  },
  {
    id: 'subdirectory-deployment',
    title: 'Subdirectory Deployment',
    description:
      'Applications hosted inside a subdirectory require an appropriate base href.',
    keyPoints: [
      'Example: <base href="/emp/">.',
      'The application is hosted under /emp/.',
      'The dashboard URL becomes /emp/dashboard.',
      'The employee list URL becomes /emp/employees/list.',
      'The hosting server must serve application assets from the correct location.'
    ]
  },
  {
    id: 'relative-urls',
    title: 'Relative and Absolute URLs',
    description:
      'The browser resolves relative resource URLs using the document base URL.',
    keyPoints: [
      'Relative URLs do not begin with a leading slash.',
      'Example: images/mark.png.',
      'Root-relative URLs begin with a slash.',
      'Example: /images/mark.png.',
      'A root-relative asset URL ignores a subdirectory base path.',
      'Angular Router links are resolved using Angular routing rules.'
    ]
  },
  {
    id: 'angular-router-base',
    title: 'How Angular Router Uses Base Href',
    description:
      'Angular Router uses the configured base path when creating browser URLs for navigation.',
    keyPoints: [
      'RouterLink enables navigation between configured application routes.',
      'RouterOutlet renders the activated component.',
      'The route configuration usually does not include the deployment base path.',
      'For a /emp/ deployment, the route path remains employees/list.',
      'The resulting browser URL includes /emp/employees/list.'
    ]
  },
  {
    id: 'cli-development',
    title: 'Base Href During Development',
    description:
      'Angular CLI provides development-server options for configuring application base paths.',
    keyPoints: [
      'ng serve starts the Angular development server.',
      'The default application base path is commonly /. ',
      'Use Angular CLI options supported by the installed version.',
      'A custom base path must be compatible with development-server configuration.',
      'Always verify routing and asset requests in the browser.'
    ]
  },
  {
    id: 'production-build',
    title: 'Configuring Base Href During Build',
    description:
      'Angular CLI supports configuring the base href for a production build.',
    keyPoints: [
      'Example: ng build --base-href /emp/.',
      'The generated index.html uses the specified base href.',
      'Application files must be deployed to the matching server location.',
      'Verify generated JavaScript and CSS resource paths.',
      'A successful build does not guarantee correct server routing.'
    ]
  },
  {
    id: 'browser-resolution',
    title: 'Browser URL Resolution',
    description:
      'The browser uses the base URL when resolving relative resource references.',
    keyPoints: [
      'Relative scripts and stylesheets resolve against the base URL.',
      'Relative image paths also use the base URL.',
      'Root-relative URLs resolve against the domain root.',
      'Developer Tools can reveal failed network requests.',
      'Incorrect paths commonly produce HTTP 404 responses.'
    ]
  },
  {
    id: 'deployment-troubleshooting',
    title: 'Troubleshooting Base Href Problems',
    description:
      'Incorrect base paths can prevent Angular applications from loading correctly after deployment.',
    keyPoints: [
      'Check the base href in the generated index.html.',
      'Verify that deployed files exist at the expected server path.',
      'Inspect failed JavaScript, CSS, and image requests.',
      'Configure server fallback routing for deep links.',
      'Test direct navigation and browser refresh on nested routes.'
    ]
  },
  {
    id: 'testing-base-href',
    title: 'Testing Base Href Configuration',
    description:
      'Base href behavior should be verified through build inspection and browser tests.',
    keyPoints: [
      'Vitest can verify chapter learning content.',
      'Playwright can verify normal application navigation.',
      'Use a separate build to test /emp/ deployment.',
      'Inspect generated index.html for the expected base href.',
      'Test deep links and asset loading under the deployment subdirectory.'
    ]
  }
];