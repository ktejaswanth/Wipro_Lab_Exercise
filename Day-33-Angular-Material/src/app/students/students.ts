import { AfterViewInit, Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { NewStudent, Student, StudentApi, errorMessage } from '../student-api';
import { ConfirmDialog } from './confirm-dialog';
import { StudentDialog } from './student-dialog';

@Component({
  selector: 'app-students',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './students.html',
  styles: `
    table { width: 100%; }
    .top { display: flex; gap: 16px; align-items: center; }
    .error { color: #b91c1c; }
  `,
})
export class Students implements OnInit, AfterViewInit {
  private readonly api = inject(StudentApi);
  private readonly dialog = inject(MatDialog);

  readonly columns = ['studentId', 'studentName', 'department', 'email', 'marks', 'actions'];
  readonly source = new MatTableDataSource<Student>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.load();
  }

  ngAfterViewInit(): void {
    this.source.paginator = this.paginator;
    this.source.sort = this.sort;
  }

  filter(value: string): void {
    this.source.filter = value.trim().toLowerCase();
    this.source.paginator?.firstPage();
  }

  openForm(student?: Student): void {
    this.dialog
      .open(StudentDialog, { data: student ?? null, width: '420px' })
      .afterClosed()
      .subscribe((value?: NewStudent) => {
        if (!value) return;
        const request = student ? this.api.update(student.studentId, value) : this.api.create(value);
        request.subscribe({ next: () => this.load(), error: (e) => this.error.set(errorMessage(e)) });
      });
  }

  remove(student: Student): void {
    this.dialog
      .open(ConfirmDialog, { data: student.studentName })
      .afterClosed()
      .subscribe((yes) => {
        if (!yes) return;
        this.api.delete(student.studentId).subscribe({
          next: () => this.load(),
          error: (e) => this.error.set(errorMessage(e)),
        });
      });
  }

  private load(): void {
    this.api.getAll().subscribe({
      next: (list) => {
        this.source.data = list;
        this.error.set('');
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(errorMessage(e));
        this.loading.set(false);
      },
    });
  }
}
