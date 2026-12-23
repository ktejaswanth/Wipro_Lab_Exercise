import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Student {
  id: number;
  name: string;
  department: string;
  marks: number;
  fee: number;
  joined: Date;
}

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, NgClass, NgStyle, UpperCasePipe, LowerCasePipe, DatePipe, CurrencyPipe, DecimalPipe],
  templateUrl: './student-list.html',
  styles: `
    .top { color: #15803d; font-weight: 600; }
    .low { color: #b91c1c; }
  `,
})
export class StudentList {
  readonly departments = ['All', 'CSE', 'ECE', 'IT'];
  readonly department = signal('All');

  readonly students: Student[] = [
    { id: 101, name: 'Anil Kumar', department: 'CSE', marks: 82, fee: 45000, joined: new Date(2024, 6, 15) },
    { id: 102, name: 'Bhavya Sri', department: 'ECE', marks: 91.456, fee: 42000, joined: new Date(2024, 6, 16) },
    { id: 103, name: 'Charan Teja', department: 'IT', marks: 36, fee: 40000, joined: new Date(2024, 7, 1) },
    { id: 104, name: 'Divya Rani', department: 'CSE', marks: 74, fee: 45000, joined: new Date(2024, 7, 3) },
  ];

  readonly filtered = computed(() =>
    this.department() === 'All' ? this.students : this.students.filter((s) => s.department === this.department()),
  );
}
