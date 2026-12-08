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
    path: '**',
    redirectTo: '',
  },
];
