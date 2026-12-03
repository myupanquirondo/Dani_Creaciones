
import { Routes } from '@angular/router';

import { MainLayout } from './core/layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/pages/home-page/home-page').then(
            (m) => m.HomePage
          ),
      },
      {
        path: 'proyectos',
        loadComponent: () =>
          import('./features/projects/pages/projects-page/projects-page').then(
            (m) => m.ProjectsPage
          ),
      },
      {
        path: 'proyectos/:slug',
        loadComponent: () =>
          import(
            './features/projects/pages/project-detail-page/project-detail-page'
          ).then((m) => m.ProjectDetailPage),
      },
      {
        path: 'categorias',
        loadComponent: () =>
          import(
            './features/categories/pages/categories-page/categories-page'
          ).then((m) => m.CategoriesPage),
      },
      {
        path: 'como-pedir',
        loadComponent: () =>
          import(
            './features/how-to-order/pages/how-to-order-page/how-to-order-page'
          ).then((m) => m.HowToOrderPage),
      },
      {
        path: 'terminos-y-condiciones',
        loadComponent: () =>
          import(
            './features/legal/pages/terms-and-conditions-page/terms-and-conditions-page'
          ).then((m) => m.TermsAndConditionsPage),
      },
      {
        path: 'politica-de-privacidad',
        loadComponent: () =>
          import(
            './features/legal/pages/privacy-policy-page/privacy-policy-page'
          ).then((m) => m.PrivacyPolicyPage),
      },
      {
        path: '**',
        loadComponent: () =>
          import(
            './features/not-found/pages/not-found-page/not-found-page'
          ).then((m) => m.NotFoundPage),
      },
    ],
  },
];
