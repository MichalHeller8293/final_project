import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Home } from './features/home/home';
import { AllTrips } from './features/trips/all-trips/all-trips';
import { MyTrips } from './features/trips/my-trips/my-trips';
import { TripDetails } from './features/trips/trip-details/trip-details';

export const routes: Routes = [
  // כתובת ריקה: מתחילים בהתחברות
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  // המעטפת, והעמודים שמוצגים בתוכה
  {
    path: 'home',
    component: Home,
    children: [
      { path: '', redirectTo: 'all-trips', pathMatch: 'full' },
      { path: 'all-trips', component: AllTrips },
      { path: 'my-trips', component: MyTrips },
      { path: 'trip-details/:id', component: TripDetails },
    ],
  },

  // כל כתובת לא מוכרת: חוזרים להתחברות
  { path: '**', redirectTo: 'login' },
];