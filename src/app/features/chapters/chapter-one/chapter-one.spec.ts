import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ChapterOne } from './chapter-one';

describe('ChapterOne', () => {
  let component: ChapterOne;
  let fixture: ComponentFixture<ChapterOne>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterOne],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterOne);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  // ==========================================================
  // 1. Component Initialization
  // ==========================================================

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the chapter title', () => {
    expect(component.title()).toBe(
      'Introduction and Project Setup'
    );
  });

  it('should initialize learning objectives', () => {
    expect(component.learningObjectives().length).toBeGreaterThan(0);
  });

  it('should render the chapter heading', () => {
    const heading = fixture.nativeElement.querySelector(
      'h1'
    ) as HTMLElement;

    expect(heading.textContent).toContain(
      'Introduction and Project Setup'
    );
  });

  // ==========================================================
  // 2. CRUD Introduction
  // ==========================================================

  it('should render CRUD operations', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Create');
    expect(content).toContain('Read');
    expect(content).toContain('Update');
    expect(content).toContain('Delete');
  });

  // ==========================================================
  // 3. Angular CLI Explorer
  // ==========================================================

  it('should initialize Angular CLI commands', () => {
    expect(component.cliCommands().length).toBeGreaterThan(0);
  });

  it('should select version command by default', () => {
    expect(component.selectedCommandId()).toBe('version');

    expect(component.selectedCommand()?.command).toBe(
      'ng version'
    );
  });

  it('should update selected CLI command', () => {
    component.selectCommand('build');

    expect(component.selectedCommandId()).toBe('build');

    expect(component.selectedCommand()?.command).toBe(
      'ng build'
    );
  });

  it('should render all CLI command buttons', () => {
    const buttons = fixture.nativeElement.querySelectorAll(
      '.command-button'
    );

    expect(buttons.length).toBe(
      component.cliCommands().length +
      component.projectFiles().length
    );
  });

  it('should update CLI details when a command button is clicked', async () => {
    const explorer = fixture.nativeElement.querySelectorAll(
      '.cli-explorer'
    )[0] as HTMLElement;

    const buttons = explorer.querySelectorAll(
      '.command-button'
    ) as NodeListOf<HTMLButtonElement>;

    const buildButton = Array.from(buttons).find(
      button => button.textContent?.includes('Production Build')
    );

    expect(buildButton).toBeTruthy();

    buildButton!.click();

    await fixture.whenStable();

    expect(component.selectedCommandId()).toBe('build');

    const details = explorer.querySelector(
      '.command-details'
    ) as HTMLElement;

    expect(details.textContent).toContain('ng build');
  });

  // ==========================================================
  // 4. Project Structure Explorer
  // ==========================================================

  it('should initialize project files', () => {
    expect(component.projectFiles().length).toBeGreaterThan(0);
  });

  it('should select package.json by default', () => {
    expect(component.selectedProjectFile()).toBe('package.json');

    expect(component.activeProjectFile()?.path).toBe(
      'package.json'
    );
  });

  it('should update selected project file', () => {
    component.selectProjectFile('angular.json');

    expect(component.selectedProjectFile()).toBe('angular.json');

    expect(component.activeProjectFile()?.path).toBe(
      'angular.json'
    );
  });

  it('should render project structure buttons', () => {
    const explorers = fixture.nativeElement.querySelectorAll(
      '.cli-explorer'
    );

    expect(explorers.length).toBe(2);

    const projectButtons = explorers[1].querySelectorAll(
      '.command-button'
    );

    expect(projectButtons.length).toBe(
      component.projectFiles().length
    );
  });

  // ==========================================================
  // 5. Angular Version Comparison
  // ==========================================================

  it('should initialize Angular comparisons', () => {
    expect(component.comparisons().length).toBeGreaterThan(0);
  });

  it('should display Angular 5 and Angular 21', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Angular 5');
    expect(content).toContain('Angular 21');
  });

  // ==========================================================
  // 6. Frequently Asked Questions
  // ==========================================================

  it('should initialize FAQs', () => {
    expect(component.faqs().length).toBeGreaterThan(0);
  });

  it('should initially collapse all FAQs', () => {
    expect(component.expandedFaqIndex()).toBeNull();
  });

  it('should expand a selected FAQ', () => {
    component.toggleFaq(0);

    expect(component.expandedFaqIndex()).toBe(0);
  });

  it('should collapse an expanded FAQ', () => {
    component.toggleFaq(0);
    component.toggleFaq(0);

    expect(component.expandedFaqIndex()).toBeNull();
  });

  it('should switch between FAQ questions', () => {
    component.toggleFaq(0);
    component.toggleFaq(1);

    expect(component.expandedFaqIndex()).toBe(1);
  });

  it('should render FAQ answer when expanded', async () => {
    component.toggleFaq(0);

    await fixture.whenStable();

    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain(
      component.faqs()[0].answer
    );
  });

  // ==========================================================
  // 7. Interview Questions
  // ==========================================================

  it('should initialize interview questions', () => {
    expect(component.interviewQuestions().length).toBeGreaterThan(0);
  });

  it('should show all interview questions by default', () => {
    expect(component.selectedInterviewLevel()).toBe('All');

    expect(component.filteredInterviewQuestions().length).toBe(
      component.interviewQuestions().length
    );
  });

  it('should filter beginner questions', () => {
    component.selectInterviewLevel('Beginner');

    expect(
      component.filteredInterviewQuestions().every(
        question => question.level === 'Beginner'
      )
    ).toBe(true);
  });

  it('should filter architect questions', () => {
    component.selectInterviewLevel('Architect');

    expect(
      component.filteredInterviewQuestions().every(
        question => question.level === 'Architect'
      )
    ).toBe(true);
  });

  it('should reset expanded interview when changing level', () => {
    component.toggleInterview(0);

    expect(component.expandedInterviewIndex()).toBe(0);

    component.selectInterviewLevel('Advanced');

    expect(component.expandedInterviewIndex()).toBeNull();
  });

  it('should toggle interview answers', () => {
    component.toggleInterview(0);

    expect(component.expandedInterviewIndex()).toBe(0);

    component.toggleInterview(0);

    expect(component.expandedInterviewIndex()).toBeNull();
  });

  // ==========================================================
  // 8. Knowledge Quiz Initialization
  // ==========================================================

  it('should initialize quiz questions', () => {
    expect(component.quizQuestions().length).toBeGreaterThan(0);
  });

  it('should initially have no selected answers', () => {
    expect(component.quizAnswers()).toEqual({});
  });

  it('should initially have zero score', () => {
    expect(component.quizScore()).toBe(0);
  });

  it('should initially have incomplete quiz', () => {
    expect(component.quizComplete()).toBe(false);
  });

  it('should initially have quiz submission disabled', () => {
    expect(component.quizSubmitted()).toBe(false);
  });

  // ==========================================================
  // 9. Quiz Answer Selection
  // ==========================================================

  it('should select a quiz answer', () => {
    component.selectQuizAnswer(0, 1);

    expect(component.quizAnswers()[0]).toBe(1);
  });

  it('should allow changing answers before submission', () => {
    component.selectQuizAnswer(0, 0);
    component.selectQuizAnswer(0, 1);

    expect(component.quizAnswers()[0]).toBe(1);
  });

  it('should mark quiz complete when all answers are selected', () => {
    component.quizQuestions().forEach((question, index) => {
      component.selectQuizAnswer(index, question.correctAnswer);
    });

    expect(component.quizComplete()).toBe(true);
  });

  // ==========================================================
  // 10. Quiz Scoring
  // ==========================================================

  it('should calculate perfect score', () => {
    component.quizQuestions().forEach((question, index) => {
      component.selectQuizAnswer(index, question.correctAnswer);
    });

    expect(component.quizScore()).toBe(
      component.quizQuestions().length
    );
  });

  it('should calculate zero score for incorrect answers', () => {
    component.quizQuestions().forEach((question, index) => {
      const incorrectAnswer =
        (question.correctAnswer + 1) % question.options.length;

      component.selectQuizAnswer(index, incorrectAnswer);
    });

    expect(component.quizScore()).toBe(0);
  });

  it('should calculate partial score', () => {
    component.quizQuestions().forEach((question, index) => {
      const answer =
        index < 2
          ? question.correctAnswer
          : (question.correctAnswer + 1) % question.options.length;

      component.selectQuizAnswer(index, answer);
    });

    expect(component.quizScore()).toBe(2);
  });

  // ==========================================================
  // 11. Quiz Submission
  // ==========================================================

  it('should prevent incomplete quiz submission', () => {
    component.selectQuizAnswer(0, 1);

    component.submitQuiz();

    expect(component.quizSubmitted()).toBe(false);
  });

  it('should submit completed quiz', () => {
    component.quizQuestions().forEach((question, index) => {
      component.selectQuizAnswer(index, question.correctAnswer);
    });

    component.submitQuiz();

    expect(component.quizSubmitted()).toBe(true);
  });

  it('should prevent answer changes after submission', () => {
    component.quizQuestions().forEach((question, index) => {
      component.selectQuizAnswer(index, question.correctAnswer);
    });

    component.submitQuiz();

    const originalAnswer = component.quizAnswers()[0];

    component.selectQuizAnswer(0, 99);

    expect(component.quizAnswers()[0]).toBe(originalAnswer);
  });

  it('should display quiz result after submission', async () => {
    component.quizQuestions().forEach((question, index) => {
      component.selectQuizAnswer(index, question.correctAnswer);
    });

    component.submitQuiz();

    await fixture.whenStable();

    const result = fixture.nativeElement.querySelector(
      '.quiz-result'
    ) as HTMLElement;

    expect(result).toBeTruthy();

    expect(result.textContent).toContain(
      `${component.quizScore()} / ${component.quizQuestions().length}`
    );
  });

  // ==========================================================
  // 12. Quiz Reset
  // ==========================================================

  it('should reset quiz answers', () => {
    component.selectQuizAnswer(0, 1);

    component.resetQuiz();

    expect(component.quizAnswers()).toEqual({});
  });

  it('should reset quiz submission status', () => {
    component.quizQuestions().forEach((question, index) => {
      component.selectQuizAnswer(index, question.correctAnswer);
    });

    component.submitQuiz();
    component.resetQuiz();

    expect(component.quizSubmitted()).toBe(false);
  });

  it('should reset quiz score', () => {
    component.quizQuestions().forEach((question, index) => {
      component.selectQuizAnswer(index, question.correctAnswer);
    });

    component.resetQuiz();

    expect(component.quizScore()).toBe(0);
  });

  // ==========================================================
  // 13. Template Rendering
  // ==========================================================

  it('should render CLI explorer', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Angular CLI Command Explorer');
  });

  it('should render project structure explorer', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Project Structure Explorer');
  });

  it('should render FAQs', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Frequently Asked Questions');
  });

  it('should render interview questions', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Interview Questions');
  });

  it('should render knowledge quiz', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Chapter 1 Knowledge Quiz');
  });
});