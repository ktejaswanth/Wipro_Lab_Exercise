import { Component } from '@angular/core';
import { StudentComponent } from './student/student';

@Component({
  selector: 'app-root',
  imports: [StudentComponent],
  template: `<main class="container"><app-student /></main>`,
})
export class App {}
