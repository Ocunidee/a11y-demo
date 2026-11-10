import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BookingStateService } from '../../core/booking-state.service';
import { CompteComponent } from './compte.component';

describe('CompteComponent', () => {
  let bookingState: BookingStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CompteComponent],
      providers: [provideRouter([])],
    });
    bookingState = TestBed.inject(BookingStateService);
  });

  it('shows the empty-state message when there is no confirmed booking', async () => {
    const fixture = TestBed.createComponent(CompteComponent);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Tu n'as pas encore de réservation confirmée.");
  });

  it('shows the confirmed trip, departure and total price once a booking is confirmed', async () => {
    bookingState.selectTrip('mont-blanc-weekend');
    bookingState.selectDeparture('2027-06-19'); // places_restantes: 2, prix: 390
    bookingState.setClimbers([
      { id: 'grimpeur-1', prenom: 'Camille', niveau: 'Débutant', equipementSelectionne: [] },
    ]);
    bookingState.confirm();

    const fixture = TestBed.createComponent(CompteComponent);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Week-end alpinisme Massif du Mont Blanc');
    expect(compiled.textContent).toContain('2027-06-19');
    expect(compiled.textContent).toContain('390');
    expect(compiled.textContent).not.toContain("Tu n'as pas encore de réservation confirmée.");

    const image = compiled.querySelector<HTMLImageElement>('.reservation-card-media img');
    expect(image).toBeTruthy();
    expect(image?.alt).toBeTruthy();

    const viewTripLink = compiled.querySelector<HTMLAnchorElement>('a.button--primary');
    expect(viewTripLink).toBeTruthy();
    expect(viewTripLink?.textContent).toContain('Voir le séjour');
    expect(viewTripLink?.getAttribute('href')).toBe('/sejours/mont-blanc-weekend');
  });
});
