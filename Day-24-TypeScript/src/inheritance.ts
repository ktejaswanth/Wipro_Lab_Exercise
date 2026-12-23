import { Student } from './student';

export class HostelStudent extends Student {
  constructor(id: number, name: string, department: string, marks: number, public room: string) {
    super(id, name, department, marks);
  }

  override describe(): string {
    return `${super.describe()}, room ${this.room}`;
  }
}
