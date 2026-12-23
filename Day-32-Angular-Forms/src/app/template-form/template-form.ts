import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { StudentApi, errorMessage } from '../student-api';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule],
  templateUrl: './template-form.html',
})
export class TemplateForm {
  private readonly api = inject(StudentApi);
  readonly message = signal('');
  student = { studentName: '', email: '', department: '', marks: null as number | null };

  submit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.api.create({ ...this.student, marks: this.student.marks ?? 0 }).subscribe({
      next: (saved) => {
        this.message.set(`Saved with id ${saved.studentId}`);
        form.resetForm();
      },
      error: (e) => this.message.set(errorMessage(e)),
    });
  }
}
