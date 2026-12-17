import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Trips } from '../../../core/services/trips';
import { Auth } from '../../../core/services/auth';
import { Bookings } from '../../../core/services/bookings';
import { Trip } from '../../../models/trip.model';
import { Booking } from '../../../models/booking.model';
import { imageForDestination } from '../../../shared/trip-image';

@Component({
  imports: [DatePipe, RouterLink, ReactiveFormsModule],
  selector: 'app-trip-details',
  styleUrl: './trip-details.css',
  templateUrl: './trip-details.html',
})
export class TripDetails {
  private route = inject(ActivatedRoute);
  private tripsService = inject(Trips);
  private auth = inject(Auth); 
  private bookingsService = inject(Bookings); 

  // ה-id מהכתובת, למשל 5 מתוך /home/trip-details/5
  private tripId = Number(this.route.snapshot.paramMap.get('id'));

  trip = signal<Trip | null>(null);
  error = signal('');

  // אם לטיול אין תמונה, בוחרים תמונה לפי היעד
  imageSrc = computed(() => this.trip()?.imageUrl || imageForDestination(this.trip()?.destination ?? ''));

  // אם קובץ התמונה לא נמצא, מציגים את תמונת ברירת המחדל
  useDefaultImage(event: Event) {
    (event.target as HTMLImageElement).src = '/images/default-trip.svg';
  }

  //  ההזמנה של המשתמש לטיול הזה (null = לא רשום)
  myBooking = signal<Booking | null>(null);
  bookingError = signal('');
  busy = signal(false);

  //  מספר האנשים להרשמה, בין 1 ל-10
  people = new FormControl(1, {
    nonNullable: true,
    validators: [Validators.required, Validators.min(1), Validators.max(10)],
  });

  constructor() {
    this.loadTrip();
    this.loadMyBooking(); 
  }

  // טעינת הטיול (מה שהיה קודם ב-constructor)
  private loadTrip() {
    this.tripsService.getTrip(this.tripId).subscribe({
      next: (trip) => this.trip.set(trip),
      error: (err: HttpErrorResponse) =>
        this.error.set(err.error?.message ?? 'לא הצלחנו לטעון את הטיול מהשרת'),
    });
  }

  //  האם המשתמש כבר רשום לטיול הזה?
  private loadMyBooking() {
    const user = this.auth.currentUser();
    if (!user) {
      return;
    }

    this.bookingsService.getActiveBookings(user.id).subscribe({
      next: (bookings) =>
        this.myBooking.set(bookings.find((b) => b.tripId === this.tripId) ?? null),
      error: (err: HttpErrorResponse) => this.showBookingError(err),
    });
  }

  //  לחיצה על "הרשם"
  register() {
    const user = this.auth.currentUser();
    if (!user || this.people.invalid) {
      this.people.markAsTouched();
      return;
    }

    this.busy.set(true);
    this.bookingError.set('');

    this.bookingsService
      .addBooking({ userId: user.id, tripId: this.tripId, people: this.people.value })
      .subscribe({
        next: (booking) => {
          this.myBooking.set(booking);
          this.busy.set(false);
          this.loadTrip(); // מספר הרשומים השתנה
        },
        error: (err: HttpErrorResponse) => this.showBookingError(err),
      });
  }

  //  לחיצה על "בטל הרשמה"
  cancel() {
    const booking = this.myBooking();
    if (!booking) {
      return;
    }

    this.busy.set(true);
    this.bookingError.set('');

    this.bookingsService.cancelBooking(booking.id).subscribe({
      next: () => {
        this.myBooking.set(null);
        this.people.setValue(1);
        this.busy.set(false);
        this.loadTrip(); // מספר הרשומים השתנה
      },
      error: (err: HttpErrorResponse) => this.showBookingError(err),
    });
  }

  //  הודעת השגיאה שהשרת שלח, למשל "נשארו רק 2 מקומות"
  private showBookingError(err: HttpErrorResponse) {
    this.bookingError.set(err.error?.message ?? 'הפעולה נכשלה, נסי שוב');
    this.busy.set(false);
  }
}