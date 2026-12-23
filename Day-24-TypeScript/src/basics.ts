export function runBasics(): void {
  console.log('--- Variables and data types ---');
  const college: string = 'KL University';
  let year: number = 3;
  const isActive: boolean = true;
  let grade: 'A' | 'B' | 'C' = 'A';
  const record: [string, number] = ['Anil', 82]; // tuple
  console.log(college, year, isActive, grade, record);

  console.log('--- Arrays ---');
  const marks: number[] = [82, 91, 67, 35];
  marks.push(74);
  console.log('marks:', marks);
  console.log('passed:', marks.filter((m) => m >= 40));
  console.log('total:', marks.reduce((sum, m) => sum + m, 0));

  console.log('--- Functions ---');
  console.log(average(marks).toFixed(2));
  console.log(greet('Anil'));
  console.log(greet('Bhavya', 'Good morning'));

  console.log('--- Loops and conditions ---');
  for (let i = 0; i < marks.length; i++) {
    console.log(`Student ${i + 1}: ${marks[i]} -> ${gradeOf(marks[i])}`);
  }
  let count = 3;
  while (count > 0) {
    console.log('countdown', count--);
  }
}

function average(values: number[]): number {
  return values.length === 0 ? 0 : values.reduce((a, b) => a + b, 0) / values.length;
}

function greet(name: string, greeting: string = 'Hello'): string {
  return `${greeting}, ${name}`;
}

function gradeOf(mark: number): string {
  if (mark >= 75) return 'Distinction';
  else if (mark >= 40) return 'Pass';
  return 'Fail';
}
