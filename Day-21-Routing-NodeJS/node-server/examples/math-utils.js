export const total = (marks) => marks.reduce((sum, m) => sum + m, 0)

export default function average(marks) {
  return total(marks) / marks.length
}
