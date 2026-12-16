import { Component, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Auth } from '../../../core/services/auth';
import { Bookings } from '../../../core/services/bookings';
import { Trips } from '../../../core/services/trips';
import { Trip, TripQuery } from '../../../models/trip.model';
import { TripCard } from '../../../shared/components/trip-card/trip-card';
import { TripFilters } from '../../../shared/components/trip-filters/trip-filters';

@Component({
  imports: [TripCard, TripFilters],
  selector: 'app-my-trips',
  styleUrl: './my-trips.css',
  templateUrl: './my-trips.html',
})
export class MyTrips {
  private auth = inject(Auth);
  private bookingsService = inject(Bookings);
  private tripsService = inject(Trips);

  // כל הטיולים שהמשתמש רשום אליהם
  trips = signal<Trip[]>([]);

  // מה נבחר בסינון (בהתחלה: כלום)
  query = signal<TripQuery>({});

  loading = signal(true);
  error = signal('');

  // מה שמוצג: הטיולים אחרי סינון ומיון. מתעדכן לבד
  visibleTrips = computed(() => this.filterAndSort(this.trips(), this.query()));

  constructor() {
    const user = this.auth.currentUser();
    if (!user) {
      return; // Home כבר מעביר ל-login
    }

    // 1. ההזמנות הפעילות של המשתמש
    this.bookingsService.getActiveBookings(user.id).subscribe({
      next: (bookings) => {
        if (bookings.length === 0) {
          this.loading.set(false);
          return;
        }

        // 2. בקשה לכל טיול, וחיכיון שכולן יחזרו
        const requests = bookings.map((b) => this.tripsService.getTrip(b.tripId));

        forkJoin(requests).subscribe({
          next: (trips) => {
            this.trips.set(trips);
            this.loading.set(false);
          },
          error: () => this.showError(),
        });
      },
      error: () => this.showError(),
    });
  }

  // TripFilters שלח סינון חדש
  onFilterChange(query: TripQuery) {
    this.query.set(query);
  }

  private showError() {
    this.error.set('לא הצלחנו לטעון את הטיולים שלך מהשרת');
    this.loading.set(false);
  }

  // סינון ומיון אצלנו, בלי השרת
  private filterAndSort(trips: Trip[], q: TripQuery): Trip[] {
    const result = trips.filter((t) => {
      const day = t.date.slice(0, 10); // רק התאריך, בלי השעה

      if (q.destination && !t.destination.toLowerCase().includes(q.destination.toLowerCase())) return false;
      if (q.fromDate && day < q.fromDate) return false;
      if (q.toDate && day > q.toDate) return false;
      if (q.minPrice != null && t.price < q.minPrice) return false;
      if (q.maxPrice != null && t.price > q.maxPrice) return false;
      return true;
    });

    const dir = q.sortDir === 'desc' ? -1 : 1;

    return result.sort((a, b) =>
      q.sortBy === 'price'
        ? (a.price - b.price) * dir
        : a.date.localeCompare(b.date) * dir
    );
  }
}