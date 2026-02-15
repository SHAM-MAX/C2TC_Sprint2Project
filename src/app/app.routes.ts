// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: 'dashboard',
                loadComponent: () =>
                    import('./core/pages/dashboard/dashboard.component')
                        .then(m => m.DashboardComponent),
            },
            {
                path: 'shop-requests',
                loadComponent: () =>
                    import('./core/pages/shop-requests/shop-requests.component')
                        .then(m => m.ShopRequestsComponent),
            },
            {
                path: 'categories',
                loadComponent: () =>
                    import('./core/pages/categories/categories.component')
                        .then(m => m.CategoriesComponent),
            },
            {
                path: 'guestbook',
                loadComponent: () =>
                    import('./core/pages/guestbook/guestbook.component')
                        .then(m => m.GuestbookComponent),
            },
            {
                path: 'notifications',
                loadComponent: () =>
                    import('./core/pages/notifications/notifications.component')
                        .then(m => m.NotificationsComponent),
            },
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full',
            },
        ],
    },

    // fallback safety
    {
        path: '**',
        redirectTo: '',
    },
];
