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
        path: 'chapters/chapter-2',
        title: 'Chapter 2 | Reading Employee Data',
        loadComponent: () =>
            import('./features/employees/list-employees/list-employees')
                .then(m => m.ListEmployees)
    },
    {
        path: 'chapters/chapter-2/learn',
        title: 'Chapter 2 Learning | Angular Template Forms Lab',
        loadComponent: () =>
            import('./features/chapters/chapter-two/chapter-two')
                .then(m => m.ChapterTwo)
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];