import { Injectable, signal } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  department: string;
  marks: number;
}

// one shared instance for the whole application
@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly students = signal<Student[]>([
    { id: 101, name: 'Anil Kumar', department: 'CSE', marks: 82 },
    { id: 102, name: 'Bhavya Sri', department: 'ECE', marks: 91 },
  ]);

  getStudents() {
    return this.students.asReadonly();
  }

  getStudentById(id: number): Student | undefined {
    return this.students().find((s) => s.id === id);
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const id = Math.max(100, ...this.students().map((s) => s.id)) + 1;
    this.students.update((list) => [...list, { id, ...student }]);
  }

  updateStudent(updated: Student): void {
    this.students.update((list) => list.map((s) => (s.id === updated.id ? updated : s)));
  }

  deleteStudent(id: number): void {
    this.students.update((list) => list.filter((s) => s.id !== id));
  }
}
