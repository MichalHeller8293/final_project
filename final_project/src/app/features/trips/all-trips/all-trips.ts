import { Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Trips } from '../../../core/services/trips';
import { Trip, TripQuery } from '../../../models/trip.model';
import { TripCard } from '../../../shared/components/trip-card/trip-card';
import { TripFilters } from '../../../shared/components/trip-filters/trip-filters';

@Component({
  imports: [TripCard, TripFilters],
  selector: 'app-all-trips',
  styleUrl: './all-trips.css',
  templateUrl: './all-trips.html',
})
export class AllTrips {
  private tripsService = inject(Trips);

  trips = signal<Trip[]>([]);
  error = signal('');
  query = signal<TripQuery>({});
  page = signal(0);
  totalPages = signal(0);
  loading = signal(false);

  // יש עוד טיולים להביא, אם עוד לא הגענו לעמוד האחרון
  hasMore = computed(() => this.page() < this.totalPages());

  constructor() {
    this.loadPage(1);
  }

  // הטופס שלח סינון חדש: מתחילים מעמוד 1
  onFilterChange(query: TripQuery) {
    this.query.set(query);
    this.loadPage(1);
  }

  // לחיצה על "טען עוד": מביאים את העמוד הבא
  loadMore() {
    this.loadPage(this.page() + 1);
  }

  private loadPage(page: number) {
    this.loading.set(true);
    this.error.set('');

    this.tripsService.getTrips(this.query(), page).subscribe({
      next: (result) => {
        if (page === 1) {
          this.trips.set(result.items);
        } else {
          this.trips.update((current) => [...current, ...result.items]);
        }
        this.page.set(result.page);
        this.totalPages.set(result.totalPages);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(err.error?.message ?? 'לא הצלחנו לטעון את הטיולים מהשרת');
        this.loading.set(false);
      },
    });
  }
}