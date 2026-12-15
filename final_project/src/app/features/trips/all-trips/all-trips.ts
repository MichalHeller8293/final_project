import { Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Trips } from '../../../core/services/trips';
import { Auth } from '../../../core/services/auth';
import { Trip, TripData, TripQuery } from '../../../models/trip.model';
import { Tag } from '../../../models/tag.model';
import { TripCard } from '../../../shared/components/trip-card/trip-card';
import { TripFilters } from '../../../shared/components/trip-filters/trip-filters';
import { ConfirmDialog } from '../../../shared/components/confirm-dialog/confirm-dialog';
import { TripForm } from '../trip-form/trip-form';

@Component({
  imports: [TripCard, TripFilters, TripForm, ConfirmDialog],
  selector: 'app-all-trips',
  styleUrl: './all-trips.css',
  templateUrl: './all-trips.html',
})
export class AllTrips {
  private tripsService = inject(Trips);
  private auth = inject(Auth);

  // רשימת הטיולים, סינון ועמודים
  trips = signal<Trip[]>([]);
  error = signal('');
  query = signal<TripQuery>({});
  page = signal(0);
  totalPages = signal(0);
  loading = signal(false);
  hasMore = computed(() => this.page() < this.totalPages());

  // ניהול טיולים (אדמין)
  isAdmin = this.auth.isAdmin;
  tags = signal<Tag[]>([]);
  formOpen = signal(false);
  editingTrip = signal<Trip | null>(null);
  tripToDelete = signal<Trip | null>(null);

  constructor() {
    this.loadPage(1);

    // רק אדמין צריכה את התגיות, בשביל הטופס
    if (this.isAdmin()) {
      this.tripsService.getTags().subscribe((tags) => this.tags.set(tags));
    }
  }

  // ----- סינון ועמודים -----

  onFilterChange(query: TripQuery) {
    this.query.set(query);
    this.loadPage(1);
  }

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
        this.showError(err);
        this.loading.set(false);
      },
    });
  }

  // ----- הוספה ועריכה -----

  openAddForm() {
    this.editingTrip.set(null);
    this.formOpen.set(true);
  }

  openEditForm(trip: Trip) {
    this.editingTrip.set(trip);
    this.formOpen.set(true);
  }

  closeForm() {
    this.formOpen.set(false);
    this.editingTrip.set(null);
  }

  saveTrip(data: TripData) {
    const editing = this.editingTrip();
    const request = editing
      ? this.tripsService.updateTrip(editing.id, data)
      : this.tripsService.addTrip(data);

    request.subscribe({
      next: () => {
        this.closeForm();
        this.loadPage(1);
      },
      error: (err: HttpErrorResponse) => this.showError(err),
    });
  }

  // ----- מחיקה -----

  askDelete(trip: Trip) {
    this.tripToDelete.set(trip);
  }

  cancelDelete() {
    this.tripToDelete.set(null);
  }

  confirmDelete() {
    const trip = this.tripToDelete();
    if (!trip) {
      return;
    }

    this.tripsService.deleteTrip(trip.id).subscribe({
      next: () => {
        this.tripToDelete.set(null);
        this.loadPage(1);
      },
      error: (err: HttpErrorResponse) => {
        this.tripToDelete.set(null);
        this.showError(err);
      },
    });
  }

  // הודעת השגיאה מהשרת, או הודעה כללית
  private showError(err: HttpErrorResponse) {
    this.error.set(err.error?.message ?? 'משהו השתבש מול השרת. נסו שוב');
  }
}