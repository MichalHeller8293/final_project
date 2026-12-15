import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private auth = inject(Auth);
  private router = inject(Router);

  // המשתמש המחובר, בשביל להציג את השם
  user = this.auth.currentUser;

  // נקרא בלחיצה על Logout
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}