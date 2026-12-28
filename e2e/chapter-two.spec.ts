import { test, expect } from '@playwright/test';

test.describe('Chapter 2 - Reading Employee Data', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/chapters/chapter-2');
    });

    // ==========================================================
    // 1. Page Loading
    // ==========================================================

    test('should display employee directory', async ({ page }) => {
        await expect(
            page.getByRole('heading', {
                name: 'Employee Directory'
            })
        ).toBeVisible();
    });

    // ==========================================================
    // 2. Employee Records
    // ==========================================================

    test('should display three employees', async ({ page }) => {
        await expect(
            page.locator('.employee-card')
        ).toHaveCount(3);
    });

    test('should display employee names', async ({ page }) => {
        await expect(
            page.locator('.employee-card').filter({ hasText: 'Mark' })
        ).toBeVisible();

        await expect(
            page.locator('.employee-card').filter({ hasText: 'Mary' })
        ).toBeVisible();

        await expect(
            page.locator('.employee-card').filter({ hasText: 'John' })
        ).toBeVisible();
    });

    // ==========================================================
    // 3. Employee Statistics
    // ==========================================================

    test('should display employee statistics', async ({ page }) => {
        const stats = page.locator('.employee-stats');

        await expect(stats).toContainText('Total Employees');
        await expect(stats).toContainText('Active Employees');
        await expect(stats).toContainText('Inactive Employees');
        await expect(stats).toContainText('Displayed Employees');
    });

    // ==========================================================
    // 4. Search Functionality
    // ==========================================================

    test('should search employees by name', async ({ page }) => {
        await page.getByLabel('Search Employee').fill('Mark');

        await expect(
            page.locator('.employee-card')
        ).toHaveCount(1);

        await expect(
            page.locator('.employee-card')
        ).toContainText('Mark');
    });

    test('should perform case-insensitive search', async ({ page }) => {
        await page.getByLabel('Search Employee').fill('mary');

        await expect(
            page.locator('.employee-card')
        ).toHaveCount(1);

        await expect(
            page.locator('.employee-card')
        ).toContainText('Mary');
    });

    // ==========================================================
    // 5. Department Filtering
    // ==========================================================

    test('should filter employees by department', async ({ page }) => {
        await page.getByLabel('Department').selectOption('IT');

        await expect(
            page.locator('.employee-card')
        ).toHaveCount(2);
    });

    // ==========================================================
    // 6. Status Filtering
    // ==========================================================

    test('should filter active employees', async ({ page }) => {
        await page.getByLabel('Employee Status').selectOption('active');

        await expect(
            page.locator('.employee-card')
        ).toHaveCount(2);
    });

    test('should filter inactive employees', async ({ page }) => {
        await page.getByLabel('Employee Status').selectOption('inactive');

        await expect(
            page.locator('.employee-card')
        ).toHaveCount(1);

        await expect(
            page.locator('.employee-card')
        ).toContainText('John');
    });

    // ==========================================================
    // 7. Combined Filters
    // ==========================================================

    test('should combine department and status filters', async ({ page }) => {
        await page.getByLabel('Department').selectOption('IT');

        await page.getByLabel('Employee Status').selectOption('active');

        await expect(
            page.locator('.employee-card')
        ).toHaveCount(1);

        await expect(
            page.locator('.employee-card')
        ).toContainText('Mark');
    });

    // ==========================================================
    // 8. Empty State
    // ==========================================================

    test('should display empty state for unmatched search', async ({ page }) => {
        await page.getByLabel('Search Employee').fill('Unknown');

        await expect(
            page.locator('.empty-state')
        ).toBeVisible();

        await expect(
            page.locator('.empty-state')
        ).toContainText('No employees found');
    });

    // ==========================================================
    // 9. Reset Filters
    // ==========================================================

    test('should reset filters', async ({ page }) => {
        await page.getByLabel('Search Employee').fill('Mark');

        await page.getByRole('button', {
            name: 'Reset Filters'
        }).click();

        await expect(
            page.locator('.employee-card')
        ).toHaveCount(3);
    });

    // ==========================================================
    // 10. Navigation
    // ==========================================================

    test('should navigate to Chapter 2 learning page from dashboard', async ({ page }) => {
        await page.goto('/dashboard');

        await page
            .locator('.chapter-card')
            .filter({ hasText: 'Reading Employee Data' })
            .getByRole('link', { name: 'Start Learning' })
            .click();

        await expect(page).toHaveURL(/\/chapters\/chapter-2\/learn$/);

        await expect(
            page.getByRole('heading', {
                name: 'Reading Employee Data in Angular'
            })
        ).toBeVisible();
    });

    // ==========================================================
    // 11. Mobile Responsiveness
    // ==========================================================

    test('should display employee directory on mobile', async ({ page }) => {
        await page.setViewportSize({
            width: 375,
            height: 812
        });

        await expect(
            page.getByRole('heading', {
                name: 'Employee Directory'
            })
        ).toBeVisible();

        await expect(
            page.locator('.employee-card')
        ).toHaveCount(3);
    });

});