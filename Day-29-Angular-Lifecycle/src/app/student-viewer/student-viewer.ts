import {
  AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck,
  Input, OnChanges, OnDestroy, OnInit, SimpleChanges, signal,
} from '@angular/core';

@Component({
  selector: 'app-student-viewer',
  template: `
    <div class="card">
      <h3>Department: {{ department }}</h3>
      <ul>
        @for (name of records(); track $index) {
          <li>{{ name }}</li>
        }
      </ul>
      <p>Seconds on screen: {{ seconds() }}</p>
      <ng-content />
    </div>
  `,
})
export class StudentViewer
  implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy
{
  @Input() department = 'CSE';

  readonly records = signal<string[]>([]);
  readonly seconds = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['department'];
    if (change) {
      console.log(`ngOnChanges: ${change.previousValue ?? '(none)'} -> ${change.currentValue}`);
      this.load();
    }
  }

  ngOnInit(): void {
    console.log('ngOnInit: loading students and starting timer');
    this.load();
    this.timer = setInterval(() => this.seconds.update((s) => s + 1), 1000);
  }

  ngDoCheck(): void {
    console.log('ngDoCheck');
  }

  ngAfterContentInit(): void {
    console.log('ngAfterContentInit');
  }

  ngAfterContentChecked(): void {
    console.log('ngAfterContentChecked');
  }

  ngAfterViewInit(): void {
    console.log('ngAfterViewInit');
  }

  ngAfterViewChecked(): void {
    console.log('ngAfterViewChecked');
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
    console.log('ngOnDestroy: timer cleared');
  }

  private load(): void {
    const data: Record<string, string[]> = {
      CSE: ['Anil Kumar', 'Divya Rani'],
      ECE: ['Bhavya Sri', 'Eswar Rao'],
    };
    this.records.set(data[this.department] ?? []);
  }
}
