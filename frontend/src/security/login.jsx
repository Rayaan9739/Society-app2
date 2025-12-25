import { useState } from 'react'
import '../App.css'

// Sign In screen – “Welcome back…” on the left, sign-in card on the right
export function SignInScreen({ onSwitchToSignUp, onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage(`Signed in as ${email}`)
    if (onLoginSuccess) {
      onLoginSuccess()
    }
  }

  const handleGoToSignUp = () => {
    if (onSwitchToSignUp) onSwitchToSignUp()
  }

  return (
    <div className="app-root">
      <div className="auth-page">
        <div className="auth-bg-grid" />

        <div className="auth-inner">
          {/* LEFT PANEL */}
          <div className="auth-left">
            <p className="auth-eyebrow">Welcome</p>
            <h1 className="auth-title">
              Welcome
              <br />
              back<span className="auth-dots">...</span>
            </h1>
            <p className="auth-subtitle">
              Sign in to continue and manage
              <br />
              your dashboard.
            </p>
          </div>

          {/* RIGHT: SIGN IN CARD */}
          <div className="auth-right">
            <div className="auth-card">
              <div className="auth-card-header">
                <h2 className="auth-card-title">Sign in to continue</h2>
                <button className="auth-close" type="button" aria-label="Close">
                  ×
                </button>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="field-label" htmlFor="signin-username">
                    Username
                  </label>
                  <div className="input-wrapper">
                    <span className="input-icon">@</span>
                    <input
                      id="signin-username"
                      type="text"
                      placeholder="Enter your username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="field-label" htmlFor="signin-password">
                    Password
                  </label>
                  <div className="input-wrapper">
                    <span className="input-icon">🔒</span>
                    <input
                      id="signin-password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="input-addon-button"
                      tabIndex={-1}
                    >
                      Show
                    </button>
                  </div>
                </div>

                <label className="checkbox-row">
                  <input type="checkbox" defaultChecked />
                  <span>
                    I agree with <strong>terms and conditions.</strong>
                  </span>
                </label>

                {message && (
                  <p className="feedback-text success-text">{message}</p>
                )}

                <button className="primary-btn" type="submit">
                  Log In
                </button>

                <p className="auth-footer-text">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    className="link-button"
                    onClick={handleGoToSignUp}
                  >
                    Sign up
                  </button>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Create Account screen – same theme, fields like the mobile design
export function CreateAccountScreen({ onSwitchToSignIn }) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (password !== confirmPassword) {
      setMessage('Passwords do not match')
      return
    }
    setMessage(`Account created for ${fullName || email}`)
  }

  const handleGoToSignIn = () => {
    if (onSwitchToSignIn) onSwitchToSignIn()
  }

  return (
    <div className="app-root">
      <div className="auth-page">
        <div className="auth-bg-grid" />

        <div className="auth-inner">
          {/* LEFT PANEL */}
          <div className="auth-left">
            <p className="auth-eyebrow">Create account</p>
            <h1 className="auth-title">
              Create your
              <br />
              account
            </h1>
            <p className="auth-subtitle">
              It just takes a few minutes to
              <br />
              get started.
            </p>
          </div>

          {/* RIGHT: CREATE ACCOUNT CARD */}
          <div className="auth-right">
            <div className="auth-card auth-card--light">
              <div className="auth-card-header">
                <h2 className="auth-card-title">Create Account</h2>
                <button className="auth-close" type="button" aria-label="Close">
                  ×
                </button>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="field-label" htmlFor="signup-fullname">
                    Full Name
                  </label>
                  <div className="input-wrapper input-wrapper--light">
                    <span className="input-icon">👤</span>
                    <input
                      id="signup-fullname"
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="field-label" htmlFor="signup-email">
                    Email
                  </label>
                  <div className="input-wrapper input-wrapper--light">
                    <span className="input-icon">📧</span>
                    <input
                      id="signup-email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="field-label" htmlFor="signup-password">
                    Password
                  </label>
                  <div className="input-wrapper input-wrapper--light">
                    <span className="input-icon">🔒</span>
                    <input
                      id="signup-password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="field-label" htmlFor="signup-confirm">
                    Confirm Password
                  </label>
                  <div className="input-wrapper input-wrapper--light">
                    <span className="input-icon">🔒</span>
                    <input
                      id="signup-confirm"
                      type="password"
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {message && (
                  <p className="feedback-text success-text">{message}</p>
                )}

                <button className="primary-btn signup-btn" type="submit">
                  SIGN UP →
                </button>

                <p className="auth-footer-text">
                  Already have an account?{' '}
                  <button
                    type="button"
                    className="link-button"
                    onClick={handleGoToSignIn}
                  >
                    Sign in
                  </button>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}