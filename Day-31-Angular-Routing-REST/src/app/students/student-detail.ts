import { Component, OnInit, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student, StudentApi, errorMessage } from '../student-api';

@Component({
  selector: 'app-student-detail',
  imports: [RouterLink],
  template: `
    @if (student(); as s) {
      <div class="card">
        <h2>{{ s.studentName }}</h2>
        <p>ID: {{ s.studentId }}</p>
        <p>Department: {{ s.department }}</p>
        <p>Email: {{ s.email }}</p>
        <p>Marks: {{ s.marks }}</p>
      </div>
    } @else if (error()) {
      <p class="error">{{ error() }}</p>
    } @else {
      <p>Loading...</p>
    }
    <a routerLink="/students">Back to list</a>
  `,
})
export class StudentDetail implements OnInit {
  // filled from the :id route parameter
  readonly id = input.required<string>();

  private readonly api = inject(StudentApi);
  readonly student = signal<Student | null>(null);
  readonly error = signal('');

  ngOnInit(): void {
    this.api.getById(Number(this.id())).subscribe({
      next: (s) => this.student.set(s),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }
}
