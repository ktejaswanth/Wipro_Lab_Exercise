// Class with properties, constructor and methods
export class Student {
  constructor(
    public readonly id: number,
    public name: string,
    public department: string,
    private marks: number,
  ) {}

  getMarks(): number {
    return this.marks;
  }

  hasPassed(): boolean {
    return this.marks >= 40;
  }

  describe(): string {
    return `${this.id} ${this.name} (${this.department}) marks: ${this.marks}`;
  }
}
