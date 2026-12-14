import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TripQuery } from '../../../models/trip.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-trip-filters',
  styleUrl: './trip-filters.css',
  templateUrl: './trip-filters.html',
})
export class TripFilters {
  // הדרך של הקומפוננטה לשלוח את הסינון החוצה, להורה
  filterChange = output<TripQuery>();

  // הטופס: שדה אחד לכל אפשרות סינון ומיון
  filterForm = new FormGroup({
    destination: new FormControl('', { nonNullable: true }),
    fromDate: new FormControl('', { nonNullable: true }),
    toDate: new FormControl('', { nonNullable: true }),
    minPrice: new FormControl<number | null>(null),
    maxPrice: new FormControl<number | null>(null),
    sortBy: new FormControl<'date' | 'price'>('date', { nonNullable: true }),
    sortDir: new FormControl<'asc' | 'desc'>('asc', { nonNullable: true }),
  });

  // לחיצה על "סנן": שולחים את מה שנבחר
  applyFilter() {
    const value = this.filterForm.getRawValue();

    this.filterChange.emit({
      ...value,
      minPrice: value.minPrice ?? undefined,
      maxPrice: value.maxPrice ?? undefined,
    });
  }

  // לחיצה על "נקה": מחזירים את הטופס להתחלה ושולחים "בלי סינון"
  clearFilter() {
    this.filterForm.reset();
    this.applyFilter();
  }
}