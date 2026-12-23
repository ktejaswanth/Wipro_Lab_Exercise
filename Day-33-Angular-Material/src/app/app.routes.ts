import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Students } from './students/students';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'students', component: Students },
  { path: '**', redirectTo: '' },
];
