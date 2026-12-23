import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Student, StudentApi, errorMessage } from '../student-api';

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule],
  template: `
    <h2>Dashboard</h2>
    @if (error()) {
      <p class="error">{{ error() }}</p>
    }
    <div class="cards">
      <mat-card><mat-card-content>Total students<h1>{{ students().length }}</h1></mat-card-content></mat-card>
      <mat-card><mat-card-content>Average marks<h1>{{ average() }}</h1></mat-card-content></mat-card>
      <mat-card><mat-card-content>Passed<h1>{{ passed() }}</h1></mat-card-content></mat-card>
    </div>
  `,
  styles: `
    .cards { display: flex; gap: 16px; flex-wrap: wrap; }
    mat-card { width: 200px; }
  `,
})
export class Dashboard implements OnInit {
  private readonly api = inject(StudentApi);
  readonly students = signal<Student[]>([]);
  readonly error = signal('');
  readonly passed = computed(() => this.students().filter((s) => s.marks >= 40).length);
  readonly average = computed(() => {
    const list = this.students();
    return list.length ? (list.reduce((sum, s) => sum + s.marks, 0) / list.length).toFixed(1) : '0';
  });

  ngOnInit(): void {
    this.api.getAll().subscribe({
      next: (list) => this.students.set(list),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }
}
