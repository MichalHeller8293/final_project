import { Component, inject, signal } from '@angular/core';
import {
  ReactiveFormsModule, FormGroup, FormControl, Validators,
  AbstractControl, ValidationErrors,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';

// ולידטור לכל הטופס: הסיסמה ואימות הסיסמה זהים
function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const verify = group.get('verifyPassword')?.value;
  return password === verify ? null : { mismatch: true };
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private auth = inject(Auth);
  private router = inject(Router);

  // הטופס עם כל הוולידציות מהדרישות
  form = new FormGroup(
    {
      name: new FormControl('', { nonNullable: true, validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
        Validators.pattern(/^[A-Za-z0-9_]+$/),
      ] }),
      firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      password: new FormControl('', { nonNullable: true, validators: [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/[A-Za-z]/),
        Validators.pattern(/[0-9]/),
      ] }),
      verifyPassword: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    },
    { validators: passwordsMatch }
  );

  // הודעת שגיאה מהשרת
  error = signal('');

  // נקרא בלחיצה על "הרשמה"
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.error.set('');
    const value = this.form.getRawValue();

    // שולחים לשרת רק את מה שהוא צריך (בלי אימות הסיסמה)
    this.auth.register({
      name: value.name,
      password: value.password,
      firstName: value.firstName,
      lastName: value.lastName,
    }).subscribe({
      next: () => this.router.navigate(['/home']),
      // 409 = השם כבר תפוס
      error: (err) => {
        if (err.status === 409) {
          this.error.set('שם המשתמש כבר קיים');
        } else {
          this.error.set('ההרשמה נכשלה, נסי שוב');
        }
      },
    });
  }
}