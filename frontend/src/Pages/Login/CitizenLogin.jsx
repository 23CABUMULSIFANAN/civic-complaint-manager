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
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!values.email.trim() || !values.password) {
      setError('Please enter both your email and password.')
      return
    }

    const payload = {
      email: values.email.trim(),
      password: values.password,
    }

    setIsSubmitting(true)

    try {
      const response = await post(Login, payload)

      if (response?.token || response?.message?.toLowerCase().includes('successful')) {
        
        if (response?.token) {
          localStorage.setItem('token', response.token)
        }

        toast.success('Login successful!')
      
        navigate('/')
      } else {
        const msg = response?.message || 'Invalid email or password.'
        setError(msg)
        toast.error(msg)
      }
    } catch (err) {
      console.error('Login error:', err)
      const errorMessage =
        err?.response?.data?.message || err?.message || 'Login failed. Please try again.'
      setError(errorMessage)
      toast.error(errorMessage)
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
            />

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