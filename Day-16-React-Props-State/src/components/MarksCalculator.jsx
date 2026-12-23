import { useState } from 'react'

const SUBJECTS = ['Maths', 'Java', 'DBMS']
const PASS_MARK = 40

function MarksCalculator() {
  const [marks, setMarks] = useState(['', '', ''])
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function handleChange(index, value) {
    setMarks(marks.map((m, i) => (i === index ? value : m)))
    setResult(null)
  }

  function calculate(event) {
    event.preventDefault()
    const numbers = marks.map(Number)
    if (marks.includes('') || numbers.some((n) => n < 0 || n > 100)) {
      setError('Enter marks between 0 and 100 for every subject')
      return
    }
    setError('')
    const total = numbers.reduce((sum, n) => sum + n, 0)
    setResult({
      total,
      average: (total / numbers.length).toFixed(2),
      // a student passes only when every subject is passed
      passed: numbers.every((n) => n >= PASS_MARK),
    })
  }

  return (
    <form className="card" onSubmit={calculate}>
      <h2>Marks calculator</h2>
      {SUBJECTS.map((subject, i) => (
        <label key={subject}>
          {subject}{' '}
          <input type="number" name={subject} value={marks[i]} onChange={(e) => handleChange(i, e.target.value)} />
        </label>
      ))}
      <button type="submit">Calculate</button>
      {error && <p className="error">{error}</p>}
      {result && (
        <p>
          Total: {result.total}, Average: {result.average}, Result:{' '}
          <span className={result.passed ? 'pass' : 'fail'}>{result.passed ? 'Pass' : 'Fail'}</span>
        </p>
      )}
    </form>
  )
}

export default MarksCalculator
