import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentApi, errorMessage } from '../student-api';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
})
export class ReactiveForm {
  private readonly api = inject(StudentApi);
  readonly message = signal('');

  readonly form = inject(FormBuilder).nonNullable.group({
    studentName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    department: ['', [Validators.required, Validators.pattern('[A-Z]{2,5}')]],
    marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  invalid(name: 'studentName' | 'email' | 'department' | 'marks'): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.api.create(this.form.getRawValue()).subscribe({
      next: (saved) => {
        this.message.set(`Saved with id ${saved.studentId}`);
        this.form.reset();
      },
      error: (e) => this.message.set(errorMessage(e)),
    });
  }
}
