import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Citizen_Register } from '../../helper/frontend_urlHepler'
import { post } from '../../helper/apiHelper'

import { Login, } from '../../helper/urlHelper'
import './CitizenLogin.css'

const initialValues = {
  email: '',
  password: '',
}

const CitizenLogin = () => {
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setError('')
    setFieldErrors((current) => ({ ...current, [name]: '' }))
  }

 const handleSubmit = async (event) => {
  event.preventDefault()
  setError('')
  setFieldErrors({})

  const requiredFieldErrors = {
    email: values.email.trim() ? '' : 'Enter email.',
    password: values.password ? '' : 'Enter password.',
  }
  if (Object.values(requiredFieldErrors).some(Boolean)) {
    setFieldErrors(requiredFieldErrors)
    return
  }

  const payload = {
    email: values.email.trim(),
    password: values.password,
    role: 'citizen',
  }

  setIsSubmitting(true)

  try {
    const response = await post(Login, payload)

    localStorage.setItem('token', response.access)
    localStorage.setItem('refresh', response.refresh)
    localStorage.setItem('role', response.role)

    toast.success(response.message || 'Login successful!')
    navigate('/user/dashboard')
  } catch (err) {
    const msg = err.message || 'Login failed. Please try again.'
    setError(msg)
    toast.error(msg)
  } finally {
    setIsSubmitting(false)
  }
}

  return (
    <main className="login-page">
      {/* Left Visual Section */}
      <section className="login-visual" aria-label="CleanStreet introduction">
        <div className="visual-content">
          <a className="brand" href="/" aria-label="CleanStreet home">
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>
              Clean<span>Street</span>
            </span>
          </a>

          <div className="visual-copy">
            <p className="eyebrow">A cleaner city starts with you</p>
            <h1>
              Make your street
              <br />
              <em>matter.</em>
            </h1>
            <p className="visual-description">
              Report local issues, follow progress, and help your community thrive.
            </p>
          </div>

          <div className="community-note">
            <span className="status-dot" aria-hidden="true" />
            <span>
              <strong>2,418</strong> issues resolved this month
            </span>
          </div>
        </div>

        <div className="visual-shape shape-one" aria-hidden="true" />
        <div className="visual-shape shape-two" aria-hidden="true" />
      </section>

      {/* Right Login Form Section */}
      <section className="login-panel">
        <div className="login-card">
          <div className="mobile-brand brand">
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>
              Clean<span>Street</span>
            </span>
          </div>

          <div className="form-heading">
            <p className="form-kicker">Citizen portal</p>
            <h2>Welcome back</h2>
            <p>Sign in to keep your neighborhood moving forward.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            />
            {fieldErrors.email && (
              <p className="login-field-error" id="email-error" role="alert">
                {fieldErrors.email}
              </p>
            )}

            <div className="password-label">
              <label htmlFor="password">Password</label>
              <a href="/forgot-password">Forgot password?</a>
            </div>

            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={values.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? 'password-error' : undefined}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="login-field-error" id="password-error" role="alert">
                {fieldErrors.password}
              </p>
            )}

            {error && (
              <p className="login-message" role="status">
                {error}
              </p>
            )}

            <button className="submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign in'} <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="register-prompt">
            New to CleanStreet? <Link to={Citizen_Register}>Create an account</Link>
          </p>

          <div className="secure-note">
            <span aria-hidden="true">⌁</span> Your information is secure and private
          </div>
        </div>
      </section>
    </main>
  )
}

export default CitizenLogin