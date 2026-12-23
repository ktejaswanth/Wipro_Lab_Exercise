import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Student } from '../student-api';

@Component({
  selector: 'app-student-dialog',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Update student' : 'Add student' }}</h2>
    <form [formGroup]="form" (ngSubmit)="save()">
      <mat-dialog-content>
        <mat-form-field>
          <mat-label>Name</mat-label>
          <input matInput formControlName="studentName" />
          <mat-error>At least 3 letters</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Department</mat-label>
          <input matInput formControlName="department" />
          <mat-error>Department is required</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Email</mat-label>
          <input matInput formControlName="email" />
          <mat-error>Enter a valid email</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Marks</mat-label>
          <input matInput type="number" formControlName="marks" />
          <mat-error>0 to 100</mat-error>
        </mat-form-field>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button matButton type="button" mat-dialog-close>Cancel</button>
        <button matButton="filled" type="submit">Save</button>
      </mat-dialog-actions>
    </form>
  `,
  styles: `mat-form-field { width: 100%; }`,
})
export class StudentDialog {
  readonly data = inject<Student | null>(MAT_DIALOG_DATA);
  private readonly ref = inject(MatDialogRef<StudentDialog>);

  readonly form = inject(FormBuilder).nonNullable.group({
    studentName: [this.data?.studentName ?? '', [Validators.required, Validators.minLength(3)]],
    department: [this.data?.department ?? '', Validators.required],
    email: [this.data?.email ?? '', [Validators.required, Validators.email]],
    marks: [this.data?.marks ?? 0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.ref.close(this.form.getRawValue());
  }
}
