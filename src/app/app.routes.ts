import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: '', redirectTo: 'signin', pathMatch: 'full' },
  { path: 'signin', loadComponent: () => import('./login/login').then((m) => m.Login) },
  { path: 'user/settings', loadComponent: () => import('./settings/settings').then((m) => m.Settings) },
];
