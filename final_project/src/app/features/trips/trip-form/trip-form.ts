import { Component, ElementRef, computed, effect, input, output, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Trip, TripData } from '../../../models/trip.model';
import { Tag } from '../../../models/tag.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-trip-form',
  styleUrl: './trip-form.css',
  templateUrl: './trip-form.html',
})
export class TripForm {
  // הטיול לעריכה. null = הוספת טיול חדש
  trip = input<Trip | null>(null);
  // כל התגיות במערכת, כדי להציג אותן לבחירה
  tags = input<Tag[]>([]);

  // מה שהטופס שולח להורה
  save = output<TripData>();
  cancel = output<void>();

  isEdit = computed(() => this.trip() !== null);

  // הפניה לאלמנט ה-form ב-HTML (מסומן שם ב-#formElement)
  private formElement = viewChild<ElementRef<HTMLFormElement>>('formElement');

  form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    destination: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    date: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    durationDays: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(60)],
    }),
    price: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(100000)],
    }),
    maxPeople: new FormControl(10, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(500)],
    }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(1000)] }),
    imageUrl: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(500)] }),
    tagIds: new FormControl<number[]>([], { nonNullable: true }),
  });

  constructor() {
    // כל פעם שהטיול או התגיות משתנים: ממלאים את הטופס, או מנקים אותו
    effect(() => {
      const trip = this.trip();
      const tags = this.tags();

      if (trip) {
        this.form.setValue({
          name: trip.name,
          destination: trip.destination,
          date: trip.date.substring(0, 10),
          durationDays: trip.durationDays,
          price: trip.price,
          maxPeople: trip.maxPeople,
          description: trip.description ?? '',
          imageUrl: trip.imageUrl ?? '',
          tagIds: tags.filter((tag) => trip.tags.includes(tag.name)).map((tag) => tag.id),
        });
      } else {
        this.form.reset();
      }
    });

    // גלילה אוטומטית לטופס: כשהטופס מופיע, או כשבוחרים טיול אחר לעריכה
    effect(() => {
      this.trip();
      this.formElement()?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // סימון או ביטול סימון של תגית
  toggleTag(tagId: number, checked: boolean) {
    const current = this.form.controls.tagIds.value;
    const updated = checked ? [...current, tagId] : current.filter((id) => id !== tagId);
    this.form.controls.tagIds.setValue(updated);
  }

  // לחיצה על "שמור"
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.save.emit({
      ...value,
      description: value.description || null,
      imageUrl: value.imageUrl || null,
    });
  }
}