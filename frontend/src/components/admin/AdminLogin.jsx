import { ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { api, saveAdminAuth } from '../../utils/api'
import Field from '../Field'

function AdminLogin({ onLogin }) {
  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  const [error, setError] = useState('')

  const [submitting, setSubmitting] = useState(false)

  const submitLogin = async (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const auth = await api.login(form)
      if (auth.user.role !== 'admin') {
        setError('Admin access required.')
        return
      }
      saveAdminAuth(auth)
      onLogin(auth)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="admin-login">
      <form className="auth-card" onSubmit={submitLogin}>
        <span className="brand-mark">S</span>
        <h1>Admin Login</h1>
        <Field label="Admin email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} required />
        <Field
          label="Password"
          type="password"
          value={form.password}
          onChange={(password) => setForm({ ...form, password })}
          required
        />
        {error && <p className="form-alert">{error}</p>}
        <button className="button button-primary full" type="submit">
          <ShieldCheck size={18} /> {submitting ? 'Checking...' : 'Enter Admin Panel'}
        </button>
      </form>
    </div>
  )
}

export default AdminLogin
