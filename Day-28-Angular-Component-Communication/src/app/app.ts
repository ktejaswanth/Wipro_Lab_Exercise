import { Component } from '@angular/core';
import { ParentComponent } from './parent/parent';

@Component({
  selector: 'app-root',
  imports: [ParentComponent],
  template: `<main class="container"><app-parent /></main>`,
})
export class App {}
