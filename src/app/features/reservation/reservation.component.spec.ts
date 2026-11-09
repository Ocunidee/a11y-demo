import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BookingStateService } from '../../core/booking-state.service';
import { ReservationComponent } from './reservation.component';

describe('ReservationComponent', () => {
  let bookingState: BookingStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReservationComponent],
      providers: [provideRouter([])],
    });
    bookingState = TestBed.inject(BookingStateService);
    bookingState.selectTrip('mont-blanc-weekend');
    bookingState.selectDeparture('2027-06-19'); // places_restantes: 2
  });

  it('shows the trip, departure and total price for the default single climber', async () => {
    const fixture = TestBed.createComponent(ReservationComponent);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Week-end alpinisme Massif du Mont Blanc');
    expect(compiled.textContent).toContain('390');
  });

  it('shows a capacity error and moves focus to the error summary on submit', async () => {
    const fixture = TestBed.createComponent(ReservationComponent);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const nombreGrimpeursInput = compiled.querySelector<HTMLInputElement>('#nombre-grimpeurs');
    nombreGrimpeursInput!.value = '3';
    nombreGrimpeursInput!.dispatchEvent(new Event('input'));
    nombreGrimpeursInput!.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    const form = compiled.querySelector('form');
    form!.dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();
    await new Promise<void>((resolve) => queueMicrotask(() => resolve()));
    await fixture.whenStable();

    const errorSummary = compiled.querySelector('[role="alert"]');
    expect(errorSummary).toBeTruthy();
    expect(errorSummary?.textContent).toContain('place(s)');
    expect(document.activeElement).toBe(errorSummary);
  });
});
