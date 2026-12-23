import { useState } from 'react'

const EMPTY = { studentName: '', department: '', email: '', marks: '' }

function StudentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || EMPTY)
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    const ok = await onSave({ ...form, marks: Number(form.marks) })
    setSaving(false)
    if (ok && !initial) setForm(EMPTY)
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{initial ? 'Update student' : 'Register student'}</h2>
      <input name="studentName" placeholder="Name" value={form.studentName} onChange={handleChange} required />
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="marks" type="number" min="0" max="100" placeholder="Marks" value={form.marks} onChange={handleChange} required />
      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : initial ? 'Update' : 'Register'}
      </button>
      {onCancel && (
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  )
}

export default StudentForm
