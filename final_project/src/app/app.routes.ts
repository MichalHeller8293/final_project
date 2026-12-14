import { Routes } from '@angular/router';
import { AllTrips } from './features/trips/all-trips/all-trips';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Home } from './features/home/home';

export const routes: Routes = [
  { path: '', component: AllTrips },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'home', component: Home },
];