import { Component } from '@angular/core';
import { TemplateForm } from './template-form/template-form';
import { ReactiveForm } from './reactive-form/reactive-form';

@Component({
  selector: 'app-root',
  imports: [TemplateForm, ReactiveForm],
  template: `
    <main class="container">
      <app-template-form />
      <app-reactive-form />
    </main>
  `,
})
export class App {}
