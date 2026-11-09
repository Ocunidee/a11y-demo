import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { BookingStateService } from './booking-state.service';

/**
 * Guards `/confirmation`: redirects to `/sejours` unless `BookingStateService`
 * holds a distinct persisted `confirmed: true` flag (not merely a
 * trip/departure selection), so reloading mid-form on `/reservation` never
 * lands here by mistake, while a completed booking survives a live-coding
 * reload.
 */
export const confirmationGuard: CanActivateFn = () => {
  const bookingState = inject(BookingStateService);
  const router = inject(Router);

  return bookingState.hasConfirmedBooking() ? true : router.parseUrl('/sejours');
};
