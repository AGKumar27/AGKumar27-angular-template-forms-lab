import { test, expect } from '@playwright/test';

// ============================================================
// Angular Template Forms Lab
// Chapter 4: Angular Base Href
// Playwright E2E Tests
// ============================================================

test.describe('Chapter 4 - Angular Base Href', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/chapters/chapter-4');
  });

  // ==========================================================
  // 1. Chapter Page
  // ==========================================================

  test('should display Chapter 4 learning page', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        name: 'Angular Base Href',
        exact: true
      })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/chapters\/chapter-4$/);
  });

  // ==========================================================
  // 2. Root Deployment
  // ==========================================================

  test('should display root base href example', async ({ page }) => {
    const section = page.locator('.deployment-section').nth(0);

    await expect(section).toContainText('<base href="/">');
    await expect(section).toContainText('/employees/list');
  });

  // ==========================================================
  // 3. Subdirectory Deployment
  // ==========================================================

  test('should display subdirectory base href example', async ({ page }) => {
    const section = page.locator('.deployment-section').nth(1);

    await expect(section).toContainText('<base href="/emp/">');
    await expect(section).toContainText('/emp/employees/create');
  });

  // ==========================================================
  // 4. Relative URL Examples
  // ==========================================================

  test('should explain relative URL resolution', async ({ page }) => {
    const section = page.locator('.deployment-section').nth(2);

    await expect(section).toContainText('images/mark.png');
    await expect(section).toContainText('/images/mark.png');
  });

  // ==========================================================
  // 5. Angular CLI Build Command
  // ==========================================================

  test('should display base href build command', async ({ page }) => {
    await expect(
      page.locator('.deployment-section').nth(3)
    ).toContainText('ng build --base-href /emp/');
  });

  // ==========================================================
  // 6. Shared Learning Components
  // ==========================================================

  test('should render all five learning components', async ({ page }) => {
    await expect(page.locator('app-learning-notes')).toBeVisible();
    await expect(page.locator('app-version-comparison')).toBeVisible();
    await expect(page.locator('app-faq')).toBeVisible();
    await expect(page.locator('app-interview-questions')).toBeVisible();
    await expect(page.locator('app-knowledge-quiz')).toBeVisible();
  });

  // ==========================================================
  // 7. Dashboard Navigation
  // ==========================================================

  test('should navigate to dashboard', async ({ page }) => {
    await page.locator('.chapter-header .back-link').click();

    await expect(page).toHaveURL(/\/dashboard$/);
  });

  // ==========================================================
  // 8. Employee List Navigation
  // ==========================================================

  test('should navigate to Employee List', async ({ page }) => {
    await page
      .locator('.navigation-demonstration')
      .getByRole('link', { name: 'Open Employee List' })
      .click();

    await expect(page).toHaveURL(/\/employees\/list$/);

    await expect(
      page.getByRole('heading', {
        name: 'Employee Directory',
        exact: true
      })
    ).toBeVisible();
  });

  // ==========================================================
  // 9. Create Employee Navigation
  // ==========================================================

  test('should navigate to Create Employee', async ({ page }) => {
    await page
      .locator('.navigation-demonstration')
      .getByRole('link', { name: 'Open Create Employee' })
      .click();

    await expect(page).toHaveURL(/\/employees\/create$/);

    await expect(
      page.getByRole('heading', {
        name: 'Create Employee',
        exact: true
      })
    ).toBeVisible();
  });

  // ==========================================================
  // 10. Knowledge Quiz
  // ==========================================================

  test('should complete Chapter 4 knowledge quiz', async ({ page }) => {
    const quiz = page.locator('app-knowledge-quiz');

    const correctAnswers = [1, 2, 1, 2, 2, 2];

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

  // ==========================================================
  // 11. Mobile Layout
  // ==========================================================

  test('should display Chapter 4 on mobile', async ({ page }) => {
    await page.setViewportSize({
      width: 375,
      height: 812
    });

    await expect(
      page.getByRole('heading', {
        name: 'Angular Base Href',
        exact: true
      })
    ).toBeVisible();

    await expect(
      page.locator('app-learning-notes')
    ).toBeVisible();
  });

});