import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { LogIn, ShieldCheck, UserPlus } from 'lucide-react'
import Field from '../components/Field'
import PageShell from '../components/PageShell'
import { api } from '../utils/api'
import { validateAuth } from '../utils/validation'

function AuthPage({ currentUser, mode, onAuth }) {
  const login = mode === 'login'
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const redirectTo = location.state?.from || '/'

  if (currentUser) {
    return <Navigate to="/" replace />
  }

  const submitAuth = async (event) => {
    event.preventDefault()
    setError('')

    const validationError = validateAuth(form, login)
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)

    try {
      const payload = {
        ...form,
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
      }
      const auth = login ? await api.login(payload) : await api.register(payload)
      onAuth(auth)
      navigate(redirectTo, { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageShell
      kicker={login ? 'Welcome back' : 'Create account'}
      title={login ? 'User Login' : 'User Registration'}
      text="Access saved bookings, payment updates, and event planner conversations."
    >
      <div className="auth-layout">
        <form className="auth-card" onSubmit={submitAuth}>
          <h2>{login ? 'Login to StarVnt' : 'Register for StarVnt'}</h2>
          {!login && <Field label="Full name" value={form.name} onChange={(name) => setForm({ ...form, name })} required />}
          <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} required />
          <Field
            label="Password"
            type="password"
            value={form.password}
            onChange={(password) => setForm({ ...form, password })}
            minLength={6}
            required
          />
          {!login && (
            <Field
              label="Phone number"
              value={form.phone}
              onChange={(phone) => setForm({ ...form, phone })}
              inputMode="tel"
              required
            />
          )}
          {error && <p className="form-alert">{error}</p>}
          <button className="button button-primary full" type="submit">
            {login ? <LogIn size={18} /> : <UserPlus size={18} />}
            {submitting ? 'Please wait...' : login ? 'Login' : 'Create Account'}
          </button>
          <p className="switch-link">
            {login ? 'New here?' : 'Already registered?'}{' '}
            <Link to={login ? '/register' : '/login'}>{login ? 'Create an account' : 'Login instead'}</Link>
          </p>
        </form>
        <div className="auth-aside">
          <ShieldCheck size={30} />
          <h3>Secure booking workspace</h3>
          <p>Track quotes, invoices, planner calls, Razorpay payments, and notification preferences in one place.</p>
        </div>
      </div>
    </PageShell>
  )
}

export default AuthPage
