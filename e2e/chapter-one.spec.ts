import { test, expect } from '@playwright/test';

test.describe('Chapter 1 - Introduction and Project Setup', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/chapters/chapter-1');
    });

    test('should load Chapter 1', async ({ page }) => {
        await expect(
            page.getByRole('heading', {
                name: 'Introduction and Project Setup'
            })
        ).toBeVisible();
    });

    test('should navigate to dashboard', async ({ page }) => {
        await page.getByRole('link', {
            name: 'Back to Dashboard'
        }).click();

        await expect(page).toHaveURL(/\/dashboard$/);
    });

    test('should select Angular CLI command', async ({ page }) => {
        const explorer = page.locator('.cli-explorer').first();

        await explorer.getByRole('button', {
            name: 'Production Build'
        }).click();

        await expect(
            explorer.locator('.command-details')
        ).toContainText('ng build');
    });

    test('should select project file', async ({ page }) => {
        const explorer = page.locator('.cli-explorer').nth(1);

        await explorer.getByRole('button', {
            name: 'angular.json'
        }).click();

        await expect(
            explorer.locator('.command-details')
        ).toContainText('Angular workspace configuration');
    });

    test('should expand FAQ', async ({ page }) => {
        const faqButton = page.getByRole('button', {
            name: 'What is Angular CLI?',
            exact: true
        });

        await faqButton.click();

        await expect(faqButton).toHaveAttribute(
            'aria-expanded',
            'true'
        );

        await expect(
            page.getByText(
                'Angular CLI is the official tool',
                { exact: false }
            )
        ).toBeVisible();
    });

    test('should filter architect questions', async ({ page }) => {
        await page.getByRole('button', {
            name: 'Architect',
            exact: true
        }).click();

        await expect(
            page.getByText(
                'How would you design an Angular learning platform?'
            )
        ).toBeVisible();
    });

    test('should complete the knowledge quiz', async ({ page }) => {
        const correctAnswers = [
            'ng new',
            'angular.json',
            'bootstrapApplication',
            'Vitest',
            '@angular/forms'
        ];

        for (let index = 0; index < correctAnswers.length; index++) {
            await page
                .locator('.quiz-question')
                .nth(index)
                .getByText(correctAnswers[index], { exact: true })
                .click();
        }

        await page.getByRole('button', {
            name: 'Submit Answers'
        }).click();

        await expect(
            page.locator('.quiz-result')
        ).toContainText('5 / 5');
    });

});