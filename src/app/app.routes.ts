import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/landing/landing').then((m) => m.Landing),
  },
  {
    path: 'comparator',
    loadComponent: () => import('./components/comparator/comparator').then((m) => m.Comparator),
    children: [
      {
        path: ':categorySlug/:subcategorySlug',
        loadComponent: () =>
          import('./components/comparator/comparison-view').then((m) => m.ComparisonView),
        title: 'Comparación de servicios',
      },
      {
        path: ':categorySlug',
        loadComponent: () => import('./components/category-page/category-page').then((m) => m.CategoryPage),
        title: 'Categoría de servicios',
      },
      {
        path: '',
        loadComponent: () =>
          import('./components/comparator-home/comparator-home').then((m) => m.ComparatorHome),
        title: 'Comparador - Bienvenido',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
