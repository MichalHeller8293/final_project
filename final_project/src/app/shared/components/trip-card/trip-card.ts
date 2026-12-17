import { Component, computed, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Trip } from '../../../models/trip.model';
import { imageForDestination } from '../../trip-image';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-trip-card',
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard {
  // הטיול מגיע מהקומפוננטה שמשתמשת בכרטיס. חובה לתת אותו
  trip = input.required<Trip>();

  // האם להציג כפתורי עריכה ומחיקה. ברירת מחדל: לא
  showAdminActions = input(false);

  // הודעות להורה: לחצו "ערוך" או "מחק" על הטיול הזה
  edit = output<Trip>();
  remove = output<Trip>();

  // אם לטיול יש תמונה נציג אותה, ואם לא נבחר תמונה לפי היעד
  imageSrc = computed(() => this.trip().imageUrl || imageForDestination(this.trip().destination));

  // אם קובץ התמונה לא נמצא, מציגים את תמונת ברירת המחדל
  useDefaultImage(event: Event) {
    (event.target as HTMLImageElement).src = '/images/default-trip.svg';
  }

  // לטיול עם נרשמים אסור לערוך או למחוק
  hasRegistrations = computed(() => this.trip().registeredCount > 0);
}