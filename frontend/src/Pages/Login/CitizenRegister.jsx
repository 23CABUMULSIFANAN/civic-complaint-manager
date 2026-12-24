import { useState } from 'react'
import './CitizenRegister.css'
import { Link, useNavigate } from 'react-router-dom'
import { Citizen_Login, Citizen_Register } from '../../helper/frontend_urlHepler'
import { post } from '../../helper/apiHelper'
import { UserRegister } from '../../helper/urlHelper'
import { toast } from 'sonner'

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  terms: false,
}

const CitizenRegister = () => {
  const navigate = useNavigate("")
  const [values, setValues] = useState(initialValues)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setError('')
    setFieldErrors((current) => ({ ...current, [name]: '' }))
  }


  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setFieldErrors({})

    const requiredFieldErrors = {
      fullName: values.fullName.trim() ? '' : 'Enter full name.',
      email: values.email.trim() ? '' : 'Enter email.',
      phone: values.phone.trim() ? '' : 'Enter phone number.',
      password: values.password ? '' : 'Enter password.',
      confirmPassword: values.confirmPassword ? '' : 'Enter confirm password.',
    }
    if (Object.values(requiredFieldErrors).some(Boolean)) {
      setFieldErrors(requiredFieldErrors)
      return;
    }

    if (values.password.length < 8) {
      setError('Your password must be at least 8 characters.');
      return;
    }

    if (values.password !== values.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!values.terms) {
      setError('Please agree to the Terms and Privacy Policy.');
      return;
    }

    const payload = {
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      password: values.password,
      confirm_password: values.confirmPassword,
    };
    try {
      const response = await post(UserRegister, payload);

      if (response?.message?.toLowerCase() === "registration successful") {
        toast.success("Registration successful!");
        navigate(Citizen_Login);
      } else {
        // Handles cases where API returns 200 OK but with a different message
        toast.error(response?.message || "Unexpected response from server.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      const errorMessage = err?.response?.data?.message || err?.message || "Something went wrong";
      toast.error(errorMessage);
      setError(errorMessage);
    }
  };


  return (
    <main className="register-page">
      <section className="register-form-panel">
        <a className="register-brand" href="#top" aria-label="CleanStreet home">
          <span className="register-brand-mark" aria-hidden="true"><span /></span>
          <span>Clean<span>Street</span></span>
        </a>
        <div className="register-card">
          <div className="register-heading">
            <p className="register-kicker">Citizen registration</p>
            <h1>Create Your Account</h1>
            <p>Join us in making our streets cleaner and healthier.</p>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="register-field"><label htmlFor="fullName">Full Name</label><input id="fullName" name="fullName" value={values.fullName} onChange={handleChange} placeholder="Your full name" autoComplete="name" aria-invalid={Boolean(fieldErrors.fullName)} aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined} />{fieldErrors.fullName && <p className="register-message register-field-error" id="fullName-error" role="alert">{fieldErrors.fullName}</p>}</div>
            <div className="register-field"><label htmlFor="email">Email Address</label><input id="email" name="email" type="email" value={values.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'email-error' : undefined} />{fieldErrors.email && <p className="register-message register-field-error" id="email-error" role="alert">{fieldErrors.email}</p>}</div>
            <div className="register-field"><label htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" value={values.phone} onChange={handleChange} placeholder="(555) 000-0000" autoComplete="tel" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? 'phone-error' : undefined} />{fieldErrors.phone && <p className="register-message register-field-error" id="phone-error" role="alert">{fieldErrors.phone}</p>}</div>
            <div className="register-field"><label htmlFor="password">Password</label><div className="register-password"><input id="password" name="password" type={showPassword ? 'text' : 'password'} value={values.password} onChange={handleChange} placeholder="At least 8 characters" autoComplete="new-password" aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? 'password-error' : undefined} /><button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div>{fieldErrors.password && <p className="register-message register-field-error" id="password-error" role="alert">{fieldErrors.password}</p>}</div>
            <div className="register-field"><label htmlFor="confirmPassword">Confirm Password</label><div className="register-password"><input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} value={values.confirmPassword} onChange={handleChange} placeholder="Repeat your password" autoComplete="new-password" aria-invalid={Boolean(fieldErrors.confirmPassword)} aria-describedby={fieldErrors.confirmPassword ? 'confirmPassword-error' : undefined} /><button type="button" onClick={() => setShowConfirmPassword((current) => !current)} aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}>{showConfirmPassword ? 'Hide' : 'Show'}</button></div>{fieldErrors.confirmPassword && <p className="register-message register-field-error" id="confirmPassword-error" role="alert">{fieldErrors.confirmPassword}</p>}</div>
            <label className="terms-label"><input name="terms" type="checkbox" checked={values.terms} onChange={handleChange} /><span>I agree to the <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</span></label>
            {error && <p className="register-message" id="err" role="status" >{error}</p>}
            <button className="register-submit" type="submit">Create Account <span aria-hidden="true">→</span></button>
          </form>
          <p className="signin-prompt">Already have an account? <Link to={Citizen_Login}>Sign In</Link></p>
        </div>
      </section>
      <section className="register-visual" aria-labelledby="community-heading">
        <a className="visual-brand" href="#top"><span className="register-brand-mark" aria-hidden="true"><span /></span><span>Clean<span>Street</span></span></a>
        <div className="community-copy"><p className="community-kicker">Together, we can</p><h2 id="community-heading">Be Part of a Cleaner Community</h2><p>Your small action can create a big difference. Report issues and help improve your neighbourhood.</p></div>
        <div className="city-scene" aria-hidden="true"><div className="sun" /><div className="hill hill-back" /><div className="hill hill-front" /><div className="road" /><div className="tree tree-one"><i /><b /></div><div className="tree tree-two"><i /><b /></div><div className="building building-one" /><div className="building building-two" /></div>
        <p className="visual-footer"><span className="status-dot" /> Small actions. Lasting change.</p>
      </section>
    </main>
  )
}

export default CitizenRegister
