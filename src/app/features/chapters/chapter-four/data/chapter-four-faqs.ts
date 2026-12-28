import { FaqItem } from
  '../../../../shared/learning/faq/faq';

export const CHAPTER_FOUR_FAQS: FaqItem[] = [
  {
    id: 'what-is-base',
    question: 'What is base href in Angular?',
    answer:
      'Base href defines the document base URL used for resolving relative resource URLs and helps Angular Router construct navigation URLs.'
  },
  {
    id: 'where-defined',
    question: 'Where is base href configured?',
    answer:
      'It is commonly configured using the base element inside the head of src/index.html.'
  },
  {
    id: 'default-value',
    question: 'What is the typical base href during development?',
    answer:
      'Applications served from the domain root commonly use <base href="/">.'
  },
  {
    id: 'subfolder',
    question: 'Why use /emp/ as the base href?',
    answer:
      'Use /emp/ when the application is deployed under that subdirectory so relative URLs resolve from the correct location.'
  },
  {
    id: 'trailing-slash',
    question: 'Why is the trailing slash important?',
    answer:
      'A trailing slash makes the base URL represent a directory, allowing relative resources to resolve beneath it.'
  },
  {
    id: 'root-relative',
    question: 'What happens to root-relative asset URLs?',
    answer:
      'A URL beginning with / resolves from the domain root rather than the configured subdirectory base.'
  },
  {
    id: 'build-option',
    question: 'How can base href be configured during a production build?',
    answer:
      'Use the Angular CLI build option, for example ng build --base-href /emp/.'
  },
  {
    id: 'routerlink',
    question: 'Does RouterLink include the base href automatically?',
    answer:
      'With the default path-based location strategy, Angular Router incorporates the configured base path into generated browser navigation URLs.'
  },
  {
    id: 'refresh',
    question: 'Why can refreshing a nested route return 404?',
    answer:
      'The hosting server may not be configured to serve the Angular application entry page for client-side routes.'
  },
  {
    id: 'testing',
    question: 'How should subdirectory deployment be tested?',
    answer:
      'Build with the intended base href, host the files under the matching subdirectory, and verify navigation, refresh, and asset loading.'
  }
];