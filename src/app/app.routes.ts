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
        path: 'chapters/chapter-3',
        title: 'Chapter 3 | Angular Routing and Navigation',
        loadComponent: () =>
            import('./features/chapters/chapter-three/chapter-three')
                .then(m => m.ChapterThree)
    },
    {
        path: 'employees/list',
        title: 'Employee List | Angular Template Forms Lab',
        loadComponent: () =>
            import('./features/employees/list-employees/list-employees')
                .then(m => m.ListEmployees)
    },
    {
        path: 'employees/create',
        title: 'Create Employee | Angular Template Forms Lab',
        loadComponent: () =>
            import('./features/employees/create-employee/create-employee')
                .then(m => m.CreateEmployee)
    },
    {
        path: 'chapters/chapter-4',
        title: 'Chapter 4 | Angular Base Href',
        loadComponent: () =>
            import('./features/chapters/chapter-four/chapter-four')
                .then(m => m.ChapterFour)
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];