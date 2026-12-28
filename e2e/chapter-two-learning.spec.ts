import { test, expect } from '@playwright/test';

test.describe('Chapter 2 - Interactive Learning', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/chapters/chapter-2/learn');
  });

  // ==========================================================
  // 1. Learning Page
  // ==========================================================

  test('should display Chapter 2 learning page', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        name: 'Reading Employee Data in Angular'
      })
    ).toBeVisible();
  });

  // ==========================================================
  // 2. Employee Directory Navigation
  // ==========================================================

  test('should open Employee Directory', async ({ page }) => {
    await page.getByRole('link', {
      name: 'Open Employee Directory'
    }).click();

    await expect(page).toHaveURL(/\/chapters\/chapter-2$/);

    await expect(
      page.getByRole('heading', {
        name: 'Employee Directory'
      })
    ).toBeVisible();
  });

  // ==========================================================
  // 3. Learning Notes
  // ==========================================================

  test('should switch learning notes', async ({ page }) => {
    const notes = page.locator('app-learning-notes');

    await notes.getByRole('button', {
      name: 'Creating the Employee Model'
    }).click();

    await expect(
      notes.locator('.note-details')
    ).toContainText('TypeScript interface');
  });

  // ==========================================================
  // 4. Version Comparison
  // ==========================================================

  test('should filter Angular comparisons', async ({ page }) => {
    const comparison = page.locator('app-version-comparison');

    await comparison.getByLabel('Search Concepts').fill('Styling');

    await expect(
      comparison.locator('tbody tr')
    ).toHaveCount(1);

    await expect(
      comparison.locator('tbody')
    ).toContainText('Custom reusable SCSS');
  });

  // ==========================================================
  // 5. FAQ
  // ==========================================================

  test('should expand FAQ answer', async ({ page }) => {
    const faq = page.locator('app-faq');

    await faq.getByRole('button', {
      name: 'What is the READ operation?',
      exact: true
    }).click();

    await expect(
      faq.locator('.faq-answer')
    ).toContainText('READ retrieves existing records');
  });

  // ==========================================================
  // 6. Interview Questions
  // ==========================================================

  test('should filter architect interview questions', async ({ page }) => {
    const interviews = page.locator('app-interview-questions');

    await interviews.getByRole('button', {
      name: 'Architect',
      exact: true
    }).click();

    await expect(
      interviews.locator('.question-item')
    ).toHaveCount(2);
  });

  // ==========================================================
  // 7. Knowledge Quiz
  // ==========================================================

  test('should complete Chapter 2 knowledge quiz', async ({ page }) => {
    const quiz = page.locator('app-knowledge-quiz');

    const correctAnswers = [1, 1, 0, 1, 1];

    for (let index = 0; index < correctAnswers.length; index++) {
      await quiz
        .locator('.quiz-question')
        .nth(index)
        .locator('input[type="radio"]')
        .nth(correctAnswers[index])
        .check();
    }

    await quiz.getByRole('button', {
      name: 'Submit Answers'
    }).click();

    await expect(
      quiz.locator('.quiz-result')
    ).toContainText('5 / 5');
  });

  // ==========================================================
  // 8. Quiz Reset
  // ==========================================================

  test('should reset Chapter 2 quiz', async ({ page }) => {
    const quiz = page.locator('app-knowledge-quiz');

    await quiz
      .locator('.quiz-question')
      .first()
      .locator('input[type="radio"]')
      .nth(1)
      .check();

    await quiz.getByRole('button', {
      name: 'Reset Quiz'
    }).click();

    await expect(
      quiz.locator('input[type="radio"]:checked')
    ).toHaveCount(0);
  });

  // ==========================================================
  // 9. Mobile Layout
  // ==========================================================

  test('should display learning page on mobile', async ({ page }) => {
    await page.setViewportSize({
      width: 375,
      height: 812
    });

    await expect(
      page.getByRole('heading', {
        name: 'Reading Employee Data in Angular'
      })
    ).toBeVisible();

    await expect(
      page.locator('app-learning-notes')
    ).toBeVisible();
  });

});