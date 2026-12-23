import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
})
export class StudentComponent {
  name = 'Anil Kumar';
  department = 'CSE';
  marks = 82;
  photo = 'student.svg';
  editable = false;
  likes = 0;

  like(): void {
    this.likes++;
  }

  toggleEdit(): void {
    this.editable = !this.editable;
  }
}
