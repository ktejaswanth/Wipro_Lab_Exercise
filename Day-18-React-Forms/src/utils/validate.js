export const DEPARTMENTS = ['CSE', 'ECE', 'EEE', 'IT', 'MECH']

// roll number: 10 digits, e.g. 2300031001
const ROLL = /^\d{10}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validate(student) {
  const errors = {}
  if (!student.name.trim()) errors.name = 'Student name is required'
  if (!student.rollNumber.trim()) errors.rollNumber = 'Roll number is required'
  else if (!ROLL.test(student.rollNumber)) errors.rollNumber = 'Roll number must be 10 digits'
  if (!student.email.trim()) errors.email = 'Email is required'
  else if (!EMAIL.test(student.email)) errors.email = 'Enter a valid email'
  if (!student.department) errors.department = 'Select a department'
  if (!student.gender) errors.gender = 'Select gender'
  return errors
}
