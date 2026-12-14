import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../../../models/trip.model';

// תמונה מתיקיית public. הסלאש בהתחלה חשוב: הכתובת תמיד מהשורש של האתר
const DEFAULT_IMAGE = '/images/default-trip.svg';

@Component({
  imports: [RouterLink],
  selector: 'app-trip-card',
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard {
  // הטיול מגיע מהקומפוננטה שמשתמשת בכרטיס. חובה לתת אותו
  trip = input.required<Trip>();

  // אם לטיול יש תמונה נציג אותה, ואם לא נציג את תמונת ברירת המחדל
  imageSrc = computed(() => this.trip().imageUrl || DEFAULT_IMAGE);
}