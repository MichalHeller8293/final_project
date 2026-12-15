import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Trips } from '../../../core/services/trips';
import { Trip } from '../../../models/trip.model';

const DEFAULT_IMAGE = '/images/default-trip.svg';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-trip-details',
  styleUrl: './trip-details.css',
  templateUrl: './trip-details.html',
})
export class TripDetails {
  private route = inject(ActivatedRoute);
  private tripsService = inject(Trips);

  trip = signal<Trip | null>(null);
  error = signal('');

  // אם לטיול אין תמונה, מציגים את תמונת ברירת המחדל
  imageSrc = computed(() => this.trip()?.imageUrl || DEFAULT_IMAGE);

  constructor() {
    // ה-id מהכתובת, למשל 5 מתוך /home/trip-details/5
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.tripsService.getTrip(id).subscribe({
      next: (trip) => this.trip.set(trip),
      error: (err: HttpErrorResponse) =>
        this.error.set(err.error?.message ?? 'לא הצלחנו לטעון את הטיול מהשרת'),
    });
  }
}