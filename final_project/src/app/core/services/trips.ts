import { Service, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../api.config';
import { TripPage, TripQuery } from '../../models/trip.model';

@Service()
export class Trips {
  private http = inject(HttpClient);

  getTrips(query: TripQuery = {}, page = 1, pageSize = 10): Observable<TripPage> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);

    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value);
      }
    }

    return this.http.get<TripPage>(`${API_URL}/trips`, { params });
  }
}