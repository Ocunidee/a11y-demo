import { Component, ElementRef, afterRenderEffect, computed, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormField, applyEach, email, form, max, min, required, submit, validate } from '@angular/forms/signals';

import { BookingStateService } from '../../core/booking-state.service';
import type { PersistedClimber } from '../../core/demo-storage.model';
import type { TripNiveau } from '../../core/trip.model';
import { IconComponent } from '../../shared/icon/icon.component';
import { createEmptyClimber, type ReservationFormModel } from './booking-form.model';

const MAX_CLIMBERS = 3;

/**
 * Booking form (topic 6), shipped already fixed. Signal Forms
 * (`@angular/forms/signals`) drives a model with 1-3 climber blocks, each
 * with its own `fieldset`/`legend`, native radio group (niveau) and
 * checkboxes (gear rental, sourced from the trip's own `equipement_propose`
 * list). Capacity is validated against the chosen departure's
 * `places_restantes`, the total price is computed, and submitting with
 * errors moves focus to an error summary (WCAG 3.3.1, 3.3.2, 4.1.2, 4.1.3,
 * 2.4.3).
 */
@Component({
  selector: 'app-reservation',
  imports: [FormField, RouterLink, IconComponent],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css',
})
export class ReservationComponent {
  private readonly bookingState = inject(BookingStateService);
  private readonly router = inject(Router);

  private readonly errorSummary = viewChild<ElementRef<HTMLElement>>('errorSummary');

  protected readonly trip = this.bookingState.trip;
  protected readonly departure = this.bookingState.departure;

  protected readonly niveaux: TripNiveau[] = ['Débutant', 'Intermédiaire', 'Confirmé'];

  protected readonly model = signal<ReservationFormModel>(this.buildInitialModel());

  protected readonly submitted = signal(false);

  private readonly shouldFocusErrorSummary = signal(false);

  protected readonly errorCount = computed(() => this.collectErrorMessages().length);

  constructor() {
    afterRenderEffect(() => {
      if (!this.shouldFocusErrorSummary()) {
        return;
      }
      const summary = this.errorSummary();
      if (summary) {
        summary.nativeElement.focus();
        this.shouldFocusErrorSummary.set(false);
      }
    });
  }

  protected readonly reservationForm = form(this.model, (path) => {
    required(path.nombreGrimpeurs, { message: 'Indique le nombre de grimpeurs.' });
    min(path.nombreGrimpeurs, 1, { message: 'Il faut au moins 1 grimpeur.' });
    max(path.nombreGrimpeurs, MAX_CLIMBERS, { message: `Maximum ${MAX_CLIMBERS} grimpeurs.` });

    validate(path.nombreGrimpeurs, ({ value }) => {
      const departure = this.departure();
      if (departure && value() > departure.places_restantes) {
        return {
          kind: 'capacity',
          message: `Il ne reste que ${departure.places_restantes} place(s) pour cette date, réduis le nombre de grimpeurs ou modifie la date.`,
        };
      }
      return undefined;
    });

    applyEach(path.climbers, (climber) => {
      required(climber.prenom, { message: 'Le prénom est obligatoire.' });
      required(climber.niveau, { message: 'Choisis un niveau.' });
    });

    required(path.contact.nom, { message: 'Le nom est obligatoire.' });
    required(path.contact.email, { message: "L'adresse e-mail est obligatoire." });
    email(path.contact.email, {
      message: 'Indique une adresse e-mail valide, par exemple nom@exemple.fr.',
    });
    validate(path.contact.consentement, ({ value }) =>
      value()
        ? undefined
        : { kind: 'required', message: 'Tu dois accepter les conditions pour continuer.' },
    );
  });

  protected readonly totalPrice = computed(() => {
    const departure = this.departure();
    const currentModel = this.model();
    if (!departure) {
      return 0;
    }
    const climbersTotal = departure.prix * currentModel.climbers.length;
    const gearTotal = currentModel.climbers.reduce(
      (sum, climber) =>
        sum +
        climber.equipement
          .filter((item) => item.selectionne)
          .reduce((itemSum, item) => itemSum + item.prixLocationEuros, 0),
      0,
    );
    return climbersTotal + gearTotal;
  });

  onNombreGrimpeursChange(): void {
    const trip = this.trip();
    const current = this.model();
    const target = current.nombreGrimpeurs;
    const climbers = [...current.climbers];

    while (climbers.length < target && climbers.length < MAX_CLIMBERS) {
      climbers.push(createEmptyClimber(trip?.equipement_propose ?? []));
    }
    while (climbers.length > target) {
      climbers.pop();
    }

    this.model.update((m) => ({ ...m, climbers }));
  }

  onSubmit(): void {
    this.submitted.set(true);
    submit(this.reservationForm, async () => {
      this.saveToBookingState();
      this.bookingState.confirm();
      await this.router.navigateByUrl('/confirmation');
    });

    if (this.reservationForm().invalid()) {
      this.shouldFocusErrorSummary.set(true);
    }
  }

  protected collectErrorMessages(): string[] {
    if (!this.submitted()) {
      return [];
    }
    const messages: string[] = [];
    for (const error of this.reservationForm.nombreGrimpeurs().errors()) {
      if (error.message) {
        messages.push(error.message);
      }
    }
    for (let index = 0; index < this.reservationForm.climbers.length; index++) {
      const climberField = this.reservationForm.climbers[index];
      for (const error of climberField.prenom().errors()) {
        if (error.message) {
          messages.push(`Grimpeur ${index + 1} : ${error.message}`);
        }
      }
      for (const error of climberField.niveau().errors()) {
        if (error.message) {
          messages.push(`Grimpeur ${index + 1} : ${error.message}`);
        }
      }
    }
    for (const error of this.reservationForm.contact.nom().errors()) {
      if (error.message) {
        messages.push(error.message);
      }
    }
    for (const error of this.reservationForm.contact.email().errors()) {
      if (error.message) {
        messages.push(error.message);
      }
    }
    for (const error of this.reservationForm.contact.consentement().errors()) {
      if (error.message) {
        messages.push(error.message);
      }
    }
    return messages;
  }

  private saveToBookingState(): void {
    const currentModel = this.model();
    const climbers: PersistedClimber[] = currentModel.climbers.map((climber, index) => ({
      id: `grimpeur-${index + 1}`,
      prenom: climber.prenom,
      niveau: climber.niveau || null,
      equipementSelectionne: climber.equipement
        .filter((item) => item.selectionne)
        .map((item) => item.nom),
    }));
    this.bookingState.setClimbers(climbers);
    this.bookingState.setContact({ ...currentModel.contact });
  }

  private buildInitialModel(): ReservationFormModel {
    const trip = this.trip();
    const equipementPropose = trip?.equipement_propose ?? [];
    return {
      nombreGrimpeurs: 1,
      climbers: [createEmptyClimber(equipementPropose)],
      contact: { nom: '', email: '', telephone: '', consentement: false },
    };
  }
}
