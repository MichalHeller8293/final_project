import { Service, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../api.config';
import { Trip, TripData, TripPage, TripQuery } from '../../models/trip.model';
import { Tag } from '../../models/tag.model';

@Service()
export class Trips {
  private http = inject(HttpClient);

  // רשימת טיולים, עם סינון, מיון ועמודים
  getTrips(query: TripQuery = {}, page = 1, pageSize = 10): Observable<TripPage> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);

    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value);
      }
    }

    return this.http.get<TripPage>(`${API_URL}/trips`, { params });
  }

  // טיול אחד לפי המזהה שלו
  getTrip(id: number): Observable<Trip> {
    return this.http.get<Trip>(`${API_URL}/trips/${id}`);
  }

  // הוספת טיול חדש. השרת מחזיר את הטיול שנוצר, עם id
  addTrip(trip: TripData): Observable<Trip> {
    return this.http.post<Trip>(`${API_URL}/trips`, trip);
  }

  // עדכון טיול קיים. השרת מחזיר את הטיול המעודכן
  updateTrip(id: number, trip: TripData): Observable<Trip> {
    return this.http.put<Trip>(`${API_URL}/trips/${id}`, trip);
  }

  // מחיקת טיול. השרת לא מחזיר תוכן
  deleteTrip(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/trips/${id}`);
  }
    // כל התגיות במערכת, בשביל טופס הטיול
  getTags(): Observable<Tag[]> {
    return this.http.get<Tag[]>(`${API_URL}/tags`);
  }
}