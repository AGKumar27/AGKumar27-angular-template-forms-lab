import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

// ============================================================
// Interfaces
// ============================================================

interface CliCommand {
  id: string;
  name: string;
  command: string;
  description: string;
  example: string;
  explanation: string;
}

interface ProjectFile {
  path: string;
  description: string;
  purpose: string;
}

interface Comparison {
  concept: string;
  angular5: string;
  angular21: string;
}

interface LearningQuestion {
  question: string;
  answer: string;
}

type InterviewLevel =
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'
  | 'Architect';

interface InterviewQuestion extends LearningQuestion {
  level: InterviewLevel;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// ============================================================
// Chapter 1 Component
// ============================================================

@Component({
  selector: 'app-chapter-one',
  imports: [RouterLink],
  templateUrl: './chapter-one.html',
  styleUrl: './chapter-one.scss'
})
export class ChapterOne {

  // ==========================================================
  // Chapter Information
  // ==========================================================

  readonly title = signal('Introduction and Project Setup');

  readonly learningObjectives = signal([
    'Understand CRUD operations in Angular',
    'Understand Node.js, npm and Angular CLI',
    'Explore Angular 21 project structure',
    'Understand standalone components',
    'Compare Angular 5 and Angular 21',
    'Identify legacy and deprecated concepts',
    'Understand Vitest and Playwright',
    'Understand JSON Server and RxJS',
    'Follow a structured GitHub workflow'
  ]);

  // ==========================================================
  // Angular CLI Command Explorer
  // ==========================================================

  readonly cliCommands = signal<CliCommand[]>([
    {
      id: 'version',
      name: 'Check Angular Version',
      command: 'ng version',
      description: 'Displays Angular CLI and framework versions.',
      example: 'ng version',
      explanation:
        'Verifies Angular CLI, Angular, Node.js and package manager versions.'
    },
    {
      id: 'new',
      name: 'Create Angular Project',
      command: 'ng new angular-template-forms-lab',
      description: 'Creates a new Angular workspace.',
      example:
        'ng new angular-template-forms-lab --routing --style=scss',
      explanation:
        'Generates the project structure, configuration and dependencies.'
    },
    {
      id: 'serve',
      name: 'Run Development Server',
      command: 'ng serve',
      description: 'Starts the Angular development server.',
      example: 'ng serve --open',
      explanation:
        'Compiles the application and rebuilds when source files change.'
    },
    {
      id: 'component',
      name: 'Generate Component',
      command: 'ng generate component',
      description: 'Generates an Angular component.',
      example: 'ng generate component features/dashboard',
      explanation:
        'Creates TypeScript, HTML, SCSS and unit test files.'
    },
    {
      id: 'service',
      name: 'Generate Service',
      command: 'ng generate service',
      description: 'Generates an Angular service.',
      example: 'ng generate service core/services/employee',
      explanation:
        'Services organize reusable business logic and API communication.'
    },
    {
      id: 'directive',
      name: 'Generate Directive',
      command: 'ng generate directive',
      description: 'Generates an Angular directive.',
      example: 'ng generate directive shared/directives/highlight',
      explanation:
        'Directives extend the behavior or appearance of DOM elements.'
    },
    {
      id: 'pipe',
      name: 'Generate Pipe',
      command: 'ng generate pipe',
      description: 'Generates an Angular pipe.',
      example: 'ng generate pipe shared/pipes/format-name',
      explanation:
        'Pipes transform values for display in templates.'
    },
    {
      id: 'build',
      name: 'Production Build',
      command: 'ng build',
      description: 'Builds the Angular application.',
      example: 'ng build --configuration production',
      explanation:
        'Creates optimized application assets for deployment.'
    },
    {
      id: 'test',
      name: 'Run Unit Tests',
      command: 'ng test',
      description: 'Executes Angular unit tests.',
      example: 'ng test --watch=false',
      explanation:
        'Our Angular 21 application uses Vitest for unit testing.'
    },
    {
      id: 'update',
      name: 'Update Angular',
      command: 'ng update',
      description: 'Updates Angular dependencies.',
      example: 'ng update @angular/core @angular/cli',
      explanation:
        'Analyzes dependencies and applies supported Angular migrations.'
    }
  ]);

  readonly selectedCommandId = signal('version');

  readonly selectedCommand = computed(() =>
    this.cliCommands().find(
      command => command.id === this.selectedCommandId()
    ) ?? this.cliCommands()[0]
  );

  selectCommand(commandId: string): void {
    this.selectedCommandId.set(commandId);
  }

  // ==========================================================
  // Project Structure Explorer
  // ==========================================================

  readonly projectFiles = signal<ProjectFile[]>([
    {
      path: 'package.json',
      description: 'Dependencies and npm scripts',
      purpose:
        'Defines Angular dependencies, development tools and npm scripts.'
    },
    {
      path: 'angular.json',
      description: 'Angular workspace configuration',
      purpose:
        'Controls build, serve, test, assets and styling configuration.'
    },
    {
      path: 'src/main.ts',
      description: 'Application entry point',
      purpose:
        'Bootstraps the standalone root application component.'
    },
    {
      path: 'src/app/app.ts',
      description: 'Root component',
      purpose:
        'Defines the root standalone component and its imports.'
    },
    {
      path: 'src/app/app.html',
      description: 'Root component template',
      purpose:
        'Contains the application layout, header, sidebar and router outlet.'
    },
    {
      path: 'src/app/app.config.ts',
      description: 'Application configuration',
      purpose:
        'Registers application-wide providers such as Angular Router.'
    },
    {
      path: 'src/app/app.routes.ts',
      description: 'Application routing',
      purpose:
        'Defines application routes and lazy-loaded components.'
    },
    {
      path: 'src/styles.scss',
      description: 'Global reusable styling',
      purpose:
        'Contains shared colors, typography, spacing and reusable styles.'
    },
    {
      path: 'src/app/app.spec.ts',
      description: 'Root component tests',
      purpose:
        'Tests root component creation and layout using Vitest.'
    },
    {
      path: 'tsconfig.json',
      description: 'TypeScript configuration',
      purpose:
        'Defines TypeScript compiler options.'
    },
    {
      path: 'public/',
      description: 'Static assets',
      purpose:
        'Contains publicly served application assets.'
    }
  ]);

  readonly selectedProjectFile = signal('package.json');

  readonly activeProjectFile = computed(() =>
    this.projectFiles().find(
      file => file.path === this.selectedProjectFile()
    ) ?? this.projectFiles()[0]
  );

  selectProjectFile(path: string): void {
    this.selectedProjectFile.set(path);
  }

  // ==========================================================
  // Angular 5 vs Angular 21 Comparison
  // ==========================================================

  readonly comparisons = signal<Comparison[]>([
    {
      concept: 'Architecture',
      angular5: 'NgModule-based applications',
      angular21: 'Standalone components'
    },
    {
      concept: 'Bootstrap',
      angular5: 'AppModule bootstrap',
      angular21: 'bootstrapApplication'
    },
    {
      concept: 'CLI Configuration',
      angular5: '.angular-cli.json',
      angular21: 'angular.json'
    },
    {
      concept: 'Components',
      angular5: 'NgModule declarations',
      angular21: 'Standalone component imports'
    },
    {
      concept: 'Conditional Rendering',
      angular5: '*ngIf',
      angular21: '@if'
    },
    {
      concept: 'Iteration',
      angular5: '*ngFor',
      angular21: '@for'
    },
    {
      concept: 'Reactive State',
      angular5: 'Properties and RxJS',
      angular21: 'Signals, computed and RxJS'
    },
    {
      concept: 'Routing',
      angular5: 'RouterModule',
      angular21: 'provideRouter'
    },
    {
      concept: 'Unit Testing',
      angular5: 'Commonly Karma and Jasmine',
      angular21: 'Vitest in our application'
    },
    {
      concept: 'Styling',
      angular5: 'Bootstrap 3 in original tutorial',
      angular21: 'Custom reusable SCSS'
    }
  ]);

  // ==========================================================
  // Frequently Asked Questions
  // ==========================================================

  readonly faqs = signal<LearningQuestion[]>([
    {
      question: 'What is Angular CLI?',
      answer:
        'Angular CLI is the official tool for creating, building, testing and maintaining Angular applications.'
    },
    {
      question: 'Why is Node.js required?',
      answer:
        'Node.js provides the runtime used by Angular development and build tools.'
    },
    {
      question: 'What is npm?',
      answer:
        'npm manages JavaScript packages and application dependencies.'
    },
    {
      question: 'What is a standalone component?',
      answer:
        'A component that directly declares its template dependencies through imports.'
    },
    {
      question: 'Are NgModules removed?',
      answer:
        'No. NgModules remain supported, but standalone components are preferred for new applications.'
    },
    {
      question: 'Why use SCSS instead of Bootstrap?',
      answer:
        'SCSS allows us to create reusable custom styles without depending on Bootstrap.'
    },
    {
      question: 'What is JSON Server?',
      answer:
        'JSON Server provides REST-style endpoints backed by JSON data for development.'
    },
    {
      question: 'What is RxJS?',
      answer:
        'RxJS provides Observables and operators for reactive and asynchronous programming.'
    },
    {
      question: 'Why use Vitest?',
      answer:
        'Vitest tests Angular components, services and application logic.'
    },
    {
      question: 'Why use Playwright?',
      answer:
        'Playwright automates browsers to verify complete user workflows.'
    }
  ]);

  readonly expandedFaqIndex = signal<number | null>(null);

  toggleFaq(index: number): void {
    this.expandedFaqIndex.update(current =>
      current === index ? null : index
    );
  }

  // ==========================================================
  // Interview Questions
  // ==========================================================

  readonly interviewQuestions = signal<InterviewQuestion[]>([
    {
      level: 'Beginner',
      question: 'What is Angular?',
      answer:
        'Angular is a TypeScript-based framework for building web applications.'
    },
    {
      level: 'Beginner',
      question: 'What are CRUD operations?',
      answer:
        'CRUD represents Create, Read, Update and Delete operations.'
    },
    {
      level: 'Beginner',
      question: 'What is Angular CLI?',
      answer:
        'Angular CLI automates project creation, code generation, testing and builds.'
    },
    {
      level: 'Intermediate',
      question: 'What is a standalone component?',
      answer:
        'A component that imports its own template dependencies without requiring an NgModule declaration.'
    },
    {
      level: 'Intermediate',
      question: 'What is lazy loading?',
      answer:
        'Lazy loading loads feature code only when required.'
    },
    {
      level: 'Intermediate',
      question: 'What is angular.json?',
      answer:
        'It contains Angular workspace configuration for builds, serving and testing.'
    },
    {
      level: 'Advanced',
      question: 'When should Signals and RxJS be used?',
      answer:
        'Signals are suitable for synchronous UI state, while RxJS handles asynchronous streams and event composition.'
    },
    {
      level: 'Advanced',
      question: 'How would you structure a scalable Angular application?',
      answer:
        'Use feature folders, standalone components, lazy routes, shared UI components and reusable services.'
    },
    {
      level: 'Architect',
      question: 'How would you design an Angular learning platform?',
      answer:
        'Use reusable layouts, feature-based architecture, data-driven learning content and lazy-loaded chapters.'
    },
    {
      level: 'Architect',
      question: 'How would you establish an Angular testing strategy?',
      answer:
        'Use Vitest for unit tests, Playwright for browser workflows and CI pipelines for automated verification.'
    }
  ]);

  readonly selectedInterviewLevel =
    signal<'All' | InterviewLevel>('All');

  readonly filteredInterviewQuestions = computed(() => {
    const level = this.selectedInterviewLevel();

    return level === 'All'
      ? this.interviewQuestions()
      : this.interviewQuestions().filter(
        question => question.level === level
      );
  });

  readonly expandedInterviewIndex = signal<number | null>(null);

  selectInterviewLevel(level: 'All' | InterviewLevel): void {
    this.selectedInterviewLevel.set(level);
    this.expandedInterviewIndex.set(null);
  }

  toggleInterview(index: number): void {
    this.expandedInterviewIndex.update(current =>
      current === index ? null : index
    );
  }

  // ==========================================================
  // Chapter Knowledge Quiz
  // ==========================================================

  readonly quizQuestions = signal<QuizQuestion[]>([
    {
      question: 'Which command creates a new Angular project?',
      options: ['ng serve', 'ng new', 'ng build', 'ng test'],
      correctAnswer: 1,
      explanation:
        'ng new creates a new Angular workspace and application.'
    },
    {
      question: 'Which file contains Angular workspace configuration?',
      options: [
        'package.json',
        'angular.json',
        'main.ts',
        'styles.scss'
      ],
      correctAnswer: 1,
      explanation:
        'angular.json contains Angular workspace configuration.'
    },
    {
      question: 'Which API bootstraps a standalone Angular application?',
      options: [
        'bootstrapApplication',
        'bootstrapModule',
        'ngModel',
        'RouterOutlet'
      ],
      correctAnswer: 0,
      explanation:
        'bootstrapApplication bootstraps standalone Angular applications.'
    },
    {
      question: 'Which tool are we using for unit testing?',
      options: ['Bootstrap', 'JSON Server', 'Vitest', 'SCSS'],
      correctAnswer: 2,
      explanation:
        'Our Angular 21 application uses Vitest.'
    },
    {
      question: 'Which Angular package supports template-driven forms?',
      options: [
        '@angular/router',
        '@angular/forms',
        '@angular/common',
        '@angular/platform-browser'
      ],
      correctAnswer: 1,
      explanation:
        'FormsModule is provided by @angular/forms.'
    }
  ]);

  readonly quizAnswers = signal<Record<number, number>>({});

  readonly quizSubmitted = signal(false);

  readonly quizScore = computed(() =>
    this.quizQuestions().reduce(
      (score, question, index) =>
        score +
        (this.quizAnswers()[index] === question.correctAnswer ? 1 : 0),
      0
    )
  );

  readonly quizComplete = computed(() =>
    this.quizQuestions().every(
      (_, index) => this.quizAnswers()[index] !== undefined
    )
  );

  selectQuizAnswer(questionIndex: number, answerIndex: number): void {
    if (this.quizSubmitted()) {
      return;
    }

    this.quizAnswers.update(current => ({
      ...current,
      [questionIndex]: answerIndex
    }));
  }

  submitQuiz(): void {
    if (this.quizComplete()) {
      this.quizSubmitted.set(true);
    }
  }

  resetQuiz(): void {
    this.quizAnswers.set({});
    this.quizSubmitted.set(false);
  }
}