import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentApi, errorMessage } from '../student-api';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule],
  template: `
    <form class="card" (ngSubmit)="save()">
      <h2>Add student</h2>
      <input name="studentName" [(ngModel)]="student.studentName" placeholder="Name" required />
      <input name="department" [(ngModel)]="student.department" placeholder="Department" required />
      <input name="email" type="email" [(ngModel)]="student.email" placeholder="Email" required />
      <input name="marks" type="number" [(ngModel)]="student.marks" placeholder="Marks" min="0" max="100" />
      <button type="submit">Save</button>
      <p class="error">{{ error() }}</p>
    </form>
  `,
})
export class AddStudent {
  private readonly api = inject(StudentApi);
  private readonly router = inject(Router);

  student = { studentName: '', department: '', email: '', marks: 0 };
  readonly error = signal('');

  save(): void {
    this.api.create(this.student).subscribe({
      next: () => this.router.navigate(['/students']),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }
}
