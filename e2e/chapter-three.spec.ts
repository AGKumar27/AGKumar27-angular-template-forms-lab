import { test, expect } from '@playwright/test';

test.describe('Chapter 3 - Angular Routing and Navigation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/chapters/chapter-3');
  });

  // ============================================================
  // 1. Chapter Page
  // ============================================================

  test('should display Chapter 3 learning page', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        name: 'Angular Routing and Navigation',
        exact: true
      })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/chapters\/chapter-3$/);
  });

  // ============================================================
  // 2. Persistent Application Shell
  // ============================================================

  test('should preserve application shell', async ({ page }) => {
    await expect(page.locator('app-header')).toBeVisible();
    await expect(page.locator('app-sidebar')).toBeVisible();

    await expect(
      page.locator('#main-content')
    ).toBeVisible();
  });

  // ============================================================
  // 3. Dashboard Navigation
  // ============================================================

  test('should navigate back to dashboard', async ({ page }) => {
    await page.locator('.chapter-header .back-link').click();

    await expect(page).toHaveURL(/\/dashboard$/);
  });

  // ============================================================
  // 4. Chapter 1 Navigation
  // ============================================================

  test('should navigate to Chapter 1', async ({ page }) => {
    await page
      .locator('.routing-demonstration')
      .getByRole('link', { name: 'Open Chapter 1' })
      .click();

    await expect(page).toHaveURL(/\/chapters\/chapter-1$/);
  });

  // ============================================================
  // 5. Chapter 2 Navigation
  // ============================================================

  test('should navigate to Chapter 2 learning page', async ({ page }) => {
    await page
      .locator('.routing-demonstration')
      .getByRole('link', { name: 'Open Chapter 2' })
      .click();

    await expect(page).toHaveURL(/\/chapters\/chapter-2\/learn$/);
  });

  // ============================================================
  // 6. Shared Learning Components
  // ============================================================

  test('should render all five learning components', async ({ page }) => {
    await expect(page.locator('app-learning-notes')).toBeVisible();
    await expect(page.locator('app-version-comparison')).toBeVisible();
    await expect(page.locator('app-faq')).toBeVisible();
    await expect(page.locator('app-interview-questions')).toBeVisible();
    await expect(page.locator('app-knowledge-quiz')).toBeVisible();
  });

  // ============================================================
  // 7. Learning Notes
  // ============================================================

  test('should switch routing learning notes', async ({ page }) => {
    const notes = page.locator('app-learning-notes');

    await notes.getByRole('button', {
      name: 'RouterLink Directive'
    }).click();

    await expect(notes).toContainText(
      'RouterLink provides declarative navigation'
    );
  });

  // ============================================================
  // 8. FAQ
  // ============================================================

  test('should expand routing FAQ', async ({ page }) => {
    const faq = page.locator('app-faq');

    await faq.getByRole('button', {
      name: 'What is Angular Router?',
      exact: true
    }).click();

    await expect(faq).toContainText(
      'official Angular library'
    );
  });

  // ============================================================
  // 9. Interview Questions
  // ============================================================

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

  // ============================================================
  // 10. Knowledge Quiz
  // ============================================================

  test('should complete Chapter 3 knowledge quiz', async ({ page }) => {
    const quiz = page.locator('app-knowledge-quiz');

    const correctAnswers = [1, 1, 2, 1, 2, 2];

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
    ).toContainText('6 / 6');
  });

  // ============================================================
  // 11. Mobile Layout
  // ============================================================

  test('should display Chapter 3 on mobile', async ({ page }) => {
    await page.setViewportSize({
      width: 375,
      height: 812
    });

    await expect(
      page.getByRole('heading', {
        name: 'Angular Routing and Navigation',
        exact: true
      })
    ).toBeVisible();

    await expect(
      page.locator('app-learning-notes')
    ).toBeVisible();
  });

});