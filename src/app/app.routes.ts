import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
    },
    {
        path: 'dashboard',
        title: 'Dashboard | Angular Template Forms Lab',
        loadComponent: () =>
            import('./features/dashboard/dashboard')
                .then(m => m.Dashboard)
    },
    {
        path: 'chapters/chapter-1',
        title: 'Chapter 1 | Introduction and Setup',
        loadComponent: () =>
            import('./features/chapters/chapter-one/chapter-one')
                .then(m => m.ChapterOne)
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];