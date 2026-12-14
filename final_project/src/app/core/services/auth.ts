import { Service, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../api.config';
import { User, LoginData, RegisterData } from '../../models/user.model';

// שירות אחד לכל האפליקציה: יודע מי מחובר
@Service()
export class Auth {
  // שליחת בקשות לשרת
  private http = inject(HttpClient);

  // המשתמש המחובר (null = אף אחד)
  private user = signal<User | null>(null);

  // לקריאה בלבד, בשביל העמודים
  currentUser = this.user.asReadonly();
  isLoggedIn = computed(() => this.user() !== null);
  isAdmin = computed(() => this.user()?.role === 'Admin');

  // התחברות: שולח לשרת ושומר את המשתמש
  login(data: LoginData): Observable<User> {
    return this.http.post<User>(`${API_URL}/login`, data).pipe(
      tap((user) => this.user.set(user))
    );
  }

  // הרשמה: שולח לשרת ושומר את המשתמש
  register(data: RegisterData): Observable<User> {
    return this.http.post<User>(`${API_URL}/users`, data).pipe(
      tap((user) => this.user.set(user))
    );
  }

  // התנתקות: מוחק את המשתמש
  logout(): void {
    this.user.set(null);
  }
}