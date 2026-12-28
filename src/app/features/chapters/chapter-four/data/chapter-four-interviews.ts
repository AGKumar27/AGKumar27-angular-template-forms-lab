import { InterviewQuestion } from
  '../../../../shared/learning/interview-questions/interview-questions';

export const CHAPTER_FOUR_INTERVIEWS: InterviewQuestion[] = [
  {
    id: 'beginner-1',
    level: 'Beginner',
    question: 'What is the purpose of base href?',
    answer:
      'It defines the base URL used to resolve relative resource URLs and supports Angular Router navigation.'
  },
  {
    id: 'beginner-2',
    level: 'Beginner',
    question: 'Where is the base element defined?',
    answer:
      'It is typically placed inside the head element of src/index.html.'
  },
  {
    id: 'beginner-3',
    level: 'Beginner',
    question: 'What does <base href="/"> mean?',
    answer:
      'It sets the document base URL to the domain root.'
  },
  {
    id: 'intermediate-1',
    level: 'Intermediate',
    question: 'How do you deploy Angular under /emp/?',
    answer:
      'Build with ng build --base-href /emp/, deploy the output under /emp/, and configure the server to support client-side routing.'
  },
  {
    id: 'intermediate-2',
    level: 'Intermediate',
    question: 'What is the difference between relative and root-relative URLs?',
    answer:
      'Relative URLs resolve against the document base URL, while root-relative URLs resolve against the domain root.'
  },
  {
    id: 'intermediate-3',
    level: 'Intermediate',
    question: 'Does Angular Router require /emp/ in every route definition?',
    answer:
      'No. Route definitions remain application-relative. Angular Router handles the configured deployment base path.'
  },
  {
    id: 'advanced-1',
    level: 'Advanced',
    question: 'Why might JavaScript bundles fail after deployment?',
    answer:
      'The base href or deployed asset location may be incorrect, causing resource requests to return 404.'
  },
  {
    id: 'advanced-2',
    level: 'Advanced',
    question: 'How do you troubleshoot nested-route refresh failures?',
    answer:
      'Inspect server routing and configure fallback to the application entry page for client-side routes.'
  },
  {
    id: 'architect-1',
    level: 'Architect',
    question: 'How would you support multiple deployment base paths?',
    answer:
      'Use environment-specific build configuration, deploy files to matching paths, and verify routing and asset loading for each target.'
  },
  {
    id: 'architect-2',
    level: 'Architect',
    question: 'How would you validate a subdirectory deployment?',
    answer:
      'Automate a build with the intended base href, serve it under that path, and test deep links, refresh behavior, lazy-loaded routes, and static assets.'
  }
];