import { Routes } from '@angular/router'

import { confirmationGuard } from './core/confirmation.guard'
import { reservationGuard } from './core/reservation.guard'
import { SiteLayoutComponent } from './layout/site-layout.component'

export const routes: Routes = [
  // Outside the site layout on purpose: the cheat sheet has no site header/footer.
  {
    path: 'antiseche',
    loadComponent: () =>
      import('./features/antiseche/antiseche.component').then((m) => m.AntisecheComponent),
    title: 'Antisèche accessibilité clavier – La Cordée démo',
  },
  {
    path: '',
    component: SiteLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'sejours',
        pathMatch: 'full',
      },
      {
        path: 'sejours',
        loadComponent: () =>
          import('./features/sejours/sejours.component').then((m) => m.SejoursComponent),
        title: 'La Cordée démo – Tous les séjours',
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
          import('./features/reservation/reservation.component').then(
            (m) => m.ReservationComponent,
          ),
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
]
