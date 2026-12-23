import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../student.model';

// reusable card: receives a student and reports when it is selected
@Component({
  selector: 'app-student-card',
  template: `
    <div class="card">
      <h3>{{ student.name }}</h3>
      <p>{{ student.department }} | marks {{ student.marks }}</p>
      <button (click)="selected.emit(student)">Select</button>
    </div>
  `,
})
export class StudentCard {
  @Input({ required: true }) student!: Student;
  @Output() selected = new EventEmitter<Student>();
}
