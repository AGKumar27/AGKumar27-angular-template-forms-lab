import { test, expect } from '@playwright/test';

// ============================================================
// Angular Template Forms Lab
// Chapter 3: Employee Routing and Sidebar Navigation
// ============================================================

test.describe('Employee Sidebar Navigation', () => {

  // ==========================================================
  // 1. Employee List Navigation
  // ==========================================================

  test('should navigate to Employee List from sidebar', async ({ page }) => {
    await page.goto('/dashboard');

    const sidebar = page.locator('app-sidebar');

    await sidebar.getByRole('link', {
      name: 'Employee List'
    }).click();

    await expect(page).toHaveURL(/\/employees\/list$/);

    await expect(
      page.getByRole('heading', {
        name: 'Employee Directory',
        exact: true
      })
    ).toBeVisible();
  });

  // ==========================================================
  // 2. Create Employee Navigation
  // ==========================================================

  test('should navigate to Create Employee from sidebar', async ({ page }) => {
    await page.goto('/dashboard');

    const sidebar = page.locator('app-sidebar');

    await sidebar.getByRole('link', {
      name: 'Create Employee'
    }).click();

    await expect(page).toHaveURL(/\/employees\/create$/);

    await expect(
      page.getByRole('heading', {
        name: 'Create Employee',
        exact: true
      })
    ).toBeVisible();
  });

  // ==========================================================
  // 3. Employee List to Create Employee
  // ==========================================================

  test('should navigate from Employee List to Create Employee', async ({ page }) => {
    await page.goto('/employees/list');

    await page
      .locator('app-sidebar')
      .getByRole('link', {
        name: 'Create Employee'
      })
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
  // 4. Create Employee to Employee List
  // ==========================================================

  test('should navigate from Create Employee to Employee List', async ({ page }) => {
    await page.goto('/employees/create');

    await page
      .locator('app-sidebar')
      .getByRole('link', {
        name: 'Employee List'
      })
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
  // 5. Active Employee List Navigation
  // ==========================================================

  test('should highlight Employee List when active', async ({ page }) => {
    await page.goto('/employees/list');

    const employeeListLink = page
      .locator('app-sidebar')
      .getByRole('link', {
        name: 'Employee List'
      });

    await expect(employeeListLink).toHaveClass(/active/);
  });

  // ==========================================================
  // 6. Active Create Employee Navigation
  // ==========================================================

  test('should highlight Create Employee when active', async ({ page }) => {
    await page.goto('/employees/create');

    const createEmployeeLink = page
      .locator('app-sidebar')
      .getByRole('link', {
        name: 'Create Employee'
      });

    await expect(createEmployeeLink).toHaveClass(/active/);
  });

  // ==========================================================
  // 7. Chapter 3 Return Navigation
  // ==========================================================

  test('should return to Chapter 3 from Create Employee', async ({ page }) => {
    await page.goto('/employees/create');

    await page.getByRole('link', {
      name: 'Back to Chapter 3'
    }).click();

    await expect(page).toHaveURL(/\/chapters\/chapter-3$/);

    await expect(
      page.getByRole('heading', {
        name: 'Angular Routing and Navigation',
        exact: true
      })
    ).toBeVisible();
  });

  // ==========================================================
  // 8. Existing Chapter 2 Route
  // ==========================================================

  test('should preserve Chapter 2 Employee Directory route', async ({ page }) => {
    await page.goto('/chapters/chapter-2');

    await expect(
      page.getByRole('heading', {
        name: 'Employee Directory',
        exact: true
      })
    ).toBeVisible();

    await expect(
      page.locator('.employee-card')
    ).toHaveCount(3);
  });

  // ==========================================================
  // 9. Sidebar Remains Visible
  // ==========================================================

  test('should preserve sidebar during employee navigation', async ({ page }) => {
    await page.goto('/employees/list');

    const sidebar = page.locator('app-sidebar');

    await expect(sidebar).toBeVisible();

    await sidebar.getByRole('link', {
      name: 'Create Employee'
    }).click();

    await expect(sidebar).toBeVisible();
    await expect(page).toHaveURL(/\/employees\/create$/);
  });

});