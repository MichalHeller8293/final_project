import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Trips } from '../../../core/services/trips';
import { Trip } from '../../../models/trip.model';

@Component({
  imports: [DatePipe],
  selector: 'app-all-trips',
  styleUrl: './all-trips.css',
  templateUrl: './all-trips.html',
})
export class AllTrips {
  private tripsService = inject(Trips);

  trips = signal<Trip[]>([]);
  error = signal('');

  constructor() {
    this.tripsService.getTrips().subscribe({
      next: (page) => this.trips.set(page.items),
      error: () => this.error.set('לא הצלחנו לטעון את הטיולים מהשרת'),
    });
  }
}