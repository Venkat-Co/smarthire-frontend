import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register/register').then(m => m.RegisterComponent) },
  { path: 'jobs', loadComponent: () => import('./pages/job-list/job-list').then(m => m.JobListComponent), canActivate: [authGuard] },
  { path: 'jobs/:id', loadComponent: () => import('./pages/job-detail/job-detail').then(m => m.JobDetailComponent), canActivate: [authGuard] },
  { path: 'create-job', loadComponent: () => import('./pages/create-job/create-job').then(m => m.CreateJobComponent), canActivate: [authGuard] },
  { path: 'my-applications', loadComponent: () => import('./pages/my-applications/my-applications').then(m => m.MyApplicationsComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];
