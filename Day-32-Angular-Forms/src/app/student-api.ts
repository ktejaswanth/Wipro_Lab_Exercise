import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

export type NewStudent = Omit<Student, 'studentId'>;

// calls the Spring Boot API (/api is forwarded by proxy.conf.json)
@Injectable({ providedIn: 'root' })
export class StudentApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/students';

  getAll() {
    return this.http.get<Student[]>(this.url);
  }

  getById(id: number) {
    return this.http.get<Student>(`${this.url}/${id}`);
  }

  create(student: NewStudent) {
    return this.http.post<Student>(this.url, student);
  }

  update(id: number, student: NewStudent) {
    return this.http.put<Student>(`${this.url}/${id}`, student);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

export function errorMessage(error: HttpErrorResponse): string {
  if (error.error?.fieldErrors) return Object.values(error.error.fieldErrors).join(', ');
  if (error.error?.message) return error.error.message;
  return 'Cannot reach the server. Is the Spring Boot application running?';
}
