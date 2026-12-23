import { Component, signal } from '@angular/core';
import { ChildComponent } from '../child/child';
import { StudentCard } from '../student-card/student-card';
import { Student } from '../student.model';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent, StudentCard],
  template: `
    <h2>ParentComponent</h2>
    <div class="grid">
      @for (s of students; track s.id) {
        <app-student-card [student]="s" (selected)="onSelected($event)" />
      }
    </div>
    <app-child [student]="current()" />
  `,
})
export class ParentComponent {
  readonly students: Student[] = [
    { id: 101, name: 'Anil Kumar', department: 'CSE', marks: 82 },
    { id: 102, name: 'Bhavya Sri', department: 'ECE', marks: 91 },
    { id: 103, name: 'Charan Teja', department: 'IT', marks: 67 },
  ];
  readonly current = signal<Student | null>(null);

  onSelected(student: Student): void {
    this.current.set(student);
  }
}
