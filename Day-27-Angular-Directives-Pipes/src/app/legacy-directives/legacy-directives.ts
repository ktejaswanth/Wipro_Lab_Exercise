import { Component } from '@angular/core';
import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';

// the older structural directives, kept to compare with @if, @for and @switch
@Component({
  selector: 'app-legacy-directives',
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault],
  template: `
    <div class="card">
      <h3>*ngIf, *ngFor, *ngSwitch</h3>
      <button (click)="show = !show">Show / hide</button>
      <ul *ngIf="show; else hidden">
        <li *ngFor="let course of courses; let i = index">{{ i + 1 }}. {{ course }}</li>
      </ul>
      <ng-template #hidden><p>List is hidden.</p></ng-template>

      <div [ngSwitch]="courses.length">
        <p *ngSwitchCase="3">Three courses this semester</p>
        <p *ngSwitchDefault>Course count changed</p>
      </div>
    </div>
  `,
})
export class LegacyDirectives {
  show = true;
  courses = ['Java Programming', 'Database Systems', 'Web Technologies'];
}
