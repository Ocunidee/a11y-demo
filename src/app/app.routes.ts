import { Routes } from '@angular/router';

import { confirmationGuard } from './core/confirmation.guard';
import { reservationGuard } from './core/reservation.guard';
import { SiteLayoutComponent } from './layout/site-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: SiteLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
        title: 'La Cordée démo',
      },
      {
        path: 'sejours',
        loadComponent: () =>
          import('./features/sejours/sejours.component').then((m) => m.SejoursComponent),
        title: 'Séjours – La Cordée démo',
      },
      {
        path: 'sejours/:id',
        loadComponent: () =>
          import('./features/sejour-detail/sejour-detail.component').then(
            (m) => m.SejourDetailComponent,
          ),
        title: 'Séjour – La Cordée démo',
      },
      {
        path: 'reservation',
        loadComponent: () =>
          import('./features/reservation/reservation.component').then((m) => m.ReservationComponent),
        canActivate: [reservationGuard],
        title: 'Réservation – La Cordée démo',
      },
      {
        path: 'compte',
        loadComponent: () =>
          import('./features/compte/compte.component').then((m) => m.CompteComponent),
        title: 'Mon compte – La Cordée démo',
      },
      {
        path: 'antiseche',
        loadComponent: () =>
          import('./features/antiseche/antiseche.component').then((m) => m.AntisecheComponent),
        title: 'Antisèche – La Cordée démo',
      },
      {
        path: 'confirmation',
        loadComponent: () =>
          import('./features/confirmation/confirmation.component').then(
            (m) => m.ConfirmationComponent,
          ),
        canActivate: [confirmationGuard],
        title: 'Confirmation – La Cordée démo',
      },
      {
        path: '**',
        loadComponent: () =>
          import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
        title: 'Page introuvable – La Cordée démo',
      },
    ],
  },
];
