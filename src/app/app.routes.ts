import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then((m) => m.DashboardComponent),
  },
  {
    path: 'grid',
    loadComponent: () =>
      import('./pages/data-grid/data-grid').then((m) => m.DataGridComponent),
  },
  {
    path: 'showcase',
    loadComponent: () =>
      import('./pages/showcase/showcase').then((m) => m.ShowcaseComponent),
  },
  { path: '**', redirectTo: 'dashboard' },
];
