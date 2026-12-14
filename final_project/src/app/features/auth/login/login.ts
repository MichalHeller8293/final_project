import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  // הטופס: שני שדות, שניהם חובה
  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  // הודעת שגיאה מהשרת
  error = signal('');

  // נקרא בלחיצה על "התחברות"
  submit() {
    // אם חסר שדה: מציגים את השגיאות ולא שולחים
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.error.set('');

    this.auth.login(this.form.getRawValue()).subscribe({
      // הצלחה: עוברים לעמוד הבית
      next: () => this.router.navigate(['/home']),
      // שגיאה: 401 = פרטים שגויים, אחרת השרת לא עונה
      error: (err) => {
        if (err.status === 401) {
          this.error.set('שם משתמש או סיסמה שגויים');
        } else {
          this.error.set('אין חיבור לשרת, נסי שוב מאוחר יותר');
        }
      },
    });
  }
}