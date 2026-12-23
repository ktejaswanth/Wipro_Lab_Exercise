import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import LoginForm from './components/LoginForm.jsx'
import RegistrationForm, { validate } from './components/RegistrationForm.jsx'

afterEach(cleanup)

describe('login form', () => {
  it('asks for both fields', () => {
    const onLogin = vi.fn()
    render(<LoginForm onLogin={onLogin} />)

    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(screen.getByText('Enter username and password')).toBeTruthy()
    expect(onLogin).not.toHaveBeenCalled()
  })

  it('sends what was typed', () => {
    const onLogin = vi.fn()
    render(<LoginForm onLogin={onLogin} />)

    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'admin' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(onLogin).toHaveBeenCalledWith('admin', 'secret')
  })
})

describe('registration form', () => {
  it('validates name, email and department', () => {
    expect(Object.keys(validate({ studentName: 'A', email: 'x', department: '' }))).toEqual([
      'studentName',
      'email',
      'department',
    ])
  })

  it('does not submit invalid data', () => {
    const onRegister = vi.fn()
    render(<RegistrationForm onRegister={onRegister} />)

    fireEvent.click(screen.getByRole('button', { name: 'Register' }))

    expect(screen.getByText('Enter a valid email')).toBeTruthy()
    expect(onRegister).not.toHaveBeenCalled()
  })
})
