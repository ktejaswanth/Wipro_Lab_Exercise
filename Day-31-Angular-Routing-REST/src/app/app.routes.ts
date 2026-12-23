import { Routes } from '@angular/router';
import { Home } from './home/home';
import { StudentList } from './students/student-list';
import { StudentDetail } from './students/student-detail';
import { AddStudent } from './students/add-student';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home },
  { path: 'students', component: StudentList },
  { path: 'students/:id', component: StudentDetail },
  { path: 'add-student', component: AddStudent },
  { path: '**', redirectTo: 'home' },
];
