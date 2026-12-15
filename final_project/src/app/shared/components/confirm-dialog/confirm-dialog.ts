import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-confirm-dialog',
  styleUrl: './confirm-dialog.css',
  templateUrl: './confirm-dialog.html',
})
export class ConfirmDialog {
  // השאלה שמוצגת. אם ההורה לא נותן, מוצג "האם אתה בטוח?"
  message = input('האם אתה בטוח?');

  // התשובה של המשתמשת
  confirmed = output<void>();
  cancelled = output<void>();
}