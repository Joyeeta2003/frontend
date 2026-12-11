import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';

export const routes: Routes = [
  {
    path: '',
    component: LandingPage,
    pathMatch: 'full',
  },
  {
    path: 'workflow/:slug',
    loadComponent: () =>
      import('./pages/workflow-detail/workflow-detail').then((m) => m.WorkflowDetail),
  },
  {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
  },
  {
    path: 'compare',
    loadComponent: () =>
      import('./pages/comparison/comparison').then((m) => m.Comparison),
  },
  {
    path: 'comparisons',
    redirectTo: 'compare',
  },
  {
    path: 'terms-of-service',
    data: { policyKey: 'terms' },
    loadComponent: () =>
      import('./pages/legal-page/legal-page').then((m) => m.LegalPage),
  },
  {
    path: 'terms-and-conditions',
    redirectTo: 'terms-of-service',
  },
  {
    path: 'privacy-policy',
    data: { policyKey: 'privacy' },
    loadComponent: () =>
      import('./pages/legal-page/legal-page').then((m) => m.LegalPage),
  },
  {
    path: 'refund-cancellation-policy',
    data: { policyKey: 'refund' },
    loadComponent: () =>
      import('./pages/legal-page/legal-page').then((m) => m.LegalPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
