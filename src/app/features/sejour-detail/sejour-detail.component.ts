import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { TripsDataService } from '../../core/trips-data.service';

@Component({
  selector: 'app-sejour-detail',
  templateUrl: './sejour-detail.component.html',
})
export class SejourDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tripsData = inject(TripsDataService);

  protected readonly trip = this.tripsData.getById(this.route.snapshot.paramMap.get('id') ?? '');
}
