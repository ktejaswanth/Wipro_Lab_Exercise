import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student, StudentService } from '../student.service';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
})
export class StudentComponent {
  // the injector creates the service and hands it to the component
  private readonly service = inject(StudentService);

  readonly students = this.service.getStudents();
  form = { id: 0, name: '', department: '', marks: 0 };
  found: Student | undefined;
  searchId = 101;

  save(): void {
    if (!this.form.name || !this.form.department) return;
    const { id, ...rest } = this.form;
    if (id) this.service.updateStudent({ id, ...rest });
    else this.service.addStudent(rest);
    this.reset();
  }

  edit(student: Student): void {
    this.form = { ...student };
  }

  remove(id: number): void {
    this.service.deleteStudent(id);
  }

  find(): void {
    this.found = this.service.getStudentById(Number(this.searchId));
  }

  reset(): void {
    this.form = { id: 0, name: '', department: '', marks: 0 };
  }
}
