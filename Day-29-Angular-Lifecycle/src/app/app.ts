import { Component, signal } from '@angular/core';
import { StudentViewer } from './student-viewer/student-viewer';

@Component({
  selector: 'app-root',
  imports: [StudentViewer],
  template: `
    <main class="container">
      <h1>Lifecycle methods</h1>
      <p>Open the browser console to see the order.</p>
      <button (click)="toggleDepartment()">Change department</button>
      <button (click)="visible.set(!visible())">{{ visible() ? 'Destroy' : 'Create' }} component</button>
      @if (visible()) {
        <app-student-viewer [department]="department()">
          <small>Projected content</small>
        </app-student-viewer>
      }
    </main>
  `,
})
export class App {
  readonly department = signal('CSE');
  readonly visible = signal(true);

  toggleDepartment(): void {
    this.department.update((d) => (d === 'CSE' ? 'ECE' : 'CSE'));
  }
}
