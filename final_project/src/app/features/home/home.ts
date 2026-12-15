import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Auth } from '../../core/services/auth';
import { Header } from './header/header';

@Component({
  imports: [Header, RouterOutlet],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private auth = inject(Auth);
  private router = inject(Router);

  constructor() {
    // מי שלא מחובר (למשל אחרי רענון) חוזר להתחברות
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
    }
  }
}