import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_URL } from '../api.config';
import { Booking, BookingData } from '../../models/booking.model';

// שירות אחד לכל האפליקציה: הרשמה, ביטול והזמנות של משתמש
@Service()
export class Bookings {
  private http = inject(HttpClient);

  // ההזמנות הפעילות של משתמש (בלי המבוטלות)
  getActiveBookings(userId: number): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${API_URL}/bookings`, { params: { userId } }).pipe(
      map((bookings) => bookings.filter((b) => b.status === 'Active'))
    );
  }

  // הרשמה לטיול
  addBooking(data: BookingData): Observable<Booking> {
    return this.http.post<Booking>(`${API_URL}/bookings`, data);
  }

  // ביטול הרשמה
  cancelBooking(id: number): Observable<Booking> {
    return this.http.delete<Booking>(`${API_URL}/bookings/${id}`);
  }
}