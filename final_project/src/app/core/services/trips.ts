import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TripPage } from '../../models/trip.model';

const API_URL = 'https://localhost:7071/api';

@Service()
export class Trips {
  private http = inject(HttpClient);

  getTrips(page = 1, pageSize = 10): Observable<TripPage> {
    return this.http.get<TripPage>(`${API_URL}/trips`, {
      params: { page, pageSize },
    });
  }
}