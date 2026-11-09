import { TestBed } from '@angular/core/testing';

import type { Trip } from '../../core/trip.model';
import { TripTabsComponent } from './trip-tabs.component';

const TRIP: Trip = {
  id: 'test-trip',
  nom: 'Séjour test',
  activite: 'Alpinisme',
  region: 'Massif du Mont Blanc',
  format: 'Stage',
  niveau: 'Intermédiaire',
  duree_jours: 2,
  prix_euros: 100,
  nouveaute: false,
  description: '',
  itineraire: ['Jour 1', 'Jour 2'],
  equipement_propose: [{ nom: 'Casque', prix_location_euros: 5 }],
  images: [],
  avis: [{ auteur: 'Alex', note: 5, commentaire: 'Super !' }],
  departs: [],
};

describe('TripTabsComponent', () => {
  it('shows the itinéraire panel by default and switches on click', async () => {
    const fixture = TestBed.createComponent(TripTabsComponent);
    fixture.componentRef.setInput('trip', TRIP);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#panel-itineraire')?.hasAttribute('hidden')).toBe(false);
    expect(compiled.querySelector('#panel-equipement')?.hasAttribute('hidden')).toBe(true);

    const equipementTab = compiled.querySelector<HTMLButtonElement>('#tab-equipement');
    equipementTab?.click();
    await fixture.whenStable();

    expect(compiled.querySelector('#panel-equipement')?.hasAttribute('hidden')).toBe(false);
    expect(equipementTab?.getAttribute('aria-selected')).toBe('true');
  });

  it('moves selection with ArrowRight and wraps around', async () => {
    const fixture = TestBed.createComponent(TripTabsComponent);
    fixture.componentRef.setInput('trip', TRIP);
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.onTabKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }), 0);
    await fixture.whenStable();
    expect(component['selectedTabId']()).toBe('equipement');

    component.onTabKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }), 1);
    await fixture.whenStable();
    expect(component['selectedTabId']()).toBe('avis');

    component.onTabKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }), 2);
    await fixture.whenStable();
    expect(component['selectedTabId']()).toBe('itineraire');
  });
});
