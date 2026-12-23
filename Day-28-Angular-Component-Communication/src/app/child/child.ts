import { Component, Input } from '@angular/core';
import { Student } from '../student.model';

@Component({
  selector: 'app-child',
  template: `
    @if (student) {
      <div class="card">
        <h3>ChildComponent received</h3>
        <p>ID: {{ student.id }}</p>
        <p>Name: {{ student.name }}</p>
      </div>
    } @else {
      <p>No student selected.</p>
    }
  `,
})
export class ChildComponent {
  @Input() student: Student | null = null;
}
