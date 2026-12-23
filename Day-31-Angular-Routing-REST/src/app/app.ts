import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="bar">
      <a routerLink="/home" routerLinkActive="active">Home</a>
      <a routerLink="/students" routerLinkActive="active">Students</a>
      <a routerLink="/add-student" routerLinkActive="active">Add student</a>
    </nav>
    <main class="container"><router-outlet /></main>
  `,
})
export class App {}
