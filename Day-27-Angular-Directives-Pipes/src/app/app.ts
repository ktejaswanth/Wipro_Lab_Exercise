import { Component } from '@angular/core';
import { StudentList } from './student-list/student-list';
import { LegacyDirectives } from './legacy-directives/legacy-directives';

@Component({
  selector: 'app-root',
  imports: [StudentList, LegacyDirectives],
  template: `
    <main class="container">
      <app-student-list />
      <app-legacy-directives />
    </main>
  `,
})
export class App {}
