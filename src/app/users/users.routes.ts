import { Routes } from '@angular/router';

export const usersRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./feature/users-page.component').then((m) => m.UsersPageComponent),
    title: 'Customers'
  }
];

