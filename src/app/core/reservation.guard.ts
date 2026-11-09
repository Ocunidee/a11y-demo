import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { BookingStateService } from './booking-state.service';

/**
 * Guards `/reservation`: redirects to `/sejours` unless `BookingStateService`
 * holds a valid, still-existing trip + departure selection (re-validated
 * against `TripsDataService`, not just "something is present" in storage).
 * A full reload during live coding stays on `/reservation` since the
 * selection survives in `sessionStorage`.
 */
export const reservationGuard: CanActivateFn = () => {
  const bookingState = inject(BookingStateService);
  const router = inject(Router);

  return bookingState.hasValidSelection() ? true : router.parseUrl('/sejours');
};
