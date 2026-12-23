import { runBasics } from './basics';
import { Student } from './student';
import { HostelStudent } from './inheritance';
import { IdCard, Printable } from './interfaces';

runBasics();

console.log('--- Class ---');
const anil = new Student(101, 'Anil Kumar', 'CSE', 82);
console.log(anil.describe(), '| passed:', anil.hasPassed());

console.log('--- Inheritance ---');
const bhavya = new HostelStudent(102, 'Bhavya Sri', 'ECE', 91, 'B-204');
console.log(bhavya.describe());

console.log('--- Interfaces ---');
const cards: Printable[] = [new IdCard('Anil Kumar', { city: 'Vijayawada', pincode: '520001' }), new IdCard('Bhavya Sri', { city: 'Guntur' })];
cards.forEach((card) => card.print());

console.log('--- Array of students ---');
const students: Student[] = [anil, bhavya, new Student(103, 'Charan Teja', 'IT', 35)];
console.table(students.map((s) => ({ id: s.id, name: s.name, department: s.department, marks: s.getMarks(), passed: s.hasPassed() })));
