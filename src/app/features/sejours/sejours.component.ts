import { Component, inject } from '@angular/core';

import { TripsDataService } from '../../core/trips-data.service';

@Component({
  selector: 'app-sejours',
  templateUrl: './sejours.component.html',
  styleUrl: './sejours.component.css',
})
export class SejoursComponent {
  private readonly tripsData = inject(TripsDataService);
  protected readonly trips = this.tripsData.getAll();
}
