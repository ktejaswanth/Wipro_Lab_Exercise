import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student, StudentApi, errorMessage } from '../student-api';

@Component({
  selector: 'app-student-list',
  imports: [RouterLink],
  template: `
    <h1>Students</h1>
    @if (loading()) {
      <p>Loading...</p>
    } @else if (error()) {
      <p class="error">{{ error() }}</p>
    } @else {
      <table>
        <tr><th>Name</th><th>Department</th><th>Marks</th></tr>
        @for (s of students(); track s.studentId) {
          <tr>
            <td><a [routerLink]="['/students', s.studentId]">{{ s.studentName }}</a></td>
            <td>{{ s.department }}</td>
            <td>{{ s.marks }}</td>
          </tr>
        } @empty {
          <tr><td colspan="3">No students yet.</td></tr>
        }
      </table>
    }
  `,
})
export class StudentList implements OnInit {
  private readonly api = inject(StudentApi);
  readonly students = signal<Student[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.api.getAll().subscribe({
      next: (list) => {
        this.students.set(list);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(errorMessage(e));
        this.loading.set(false);
      },
    });
  }
}
