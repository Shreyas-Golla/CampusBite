import { useState } from 'react'

const roles = [
  { id: 'student', name: 'Student', detail: 'Order your campus favourites', icon: '✿' },
  { id: 'cook', name: 'Cook', detail: 'Manage your kitchen orders', icon: '♨' },
  { id: 'manager', name: 'Manager / Admin', detail: 'Manage your campus service', icon: '⌂' },
]

export default function LoginPage({ onBack, onStudentDashboard, onCookDashboard, onAdminDashboard }) {
  const [role, setRole] = useState('student')
  const [submitted, setSubmitted] = useState(false)

  return <main className="login-page">
    <div className="login-topbar">
      <a href="#home" className="brand" onClick={(event) => { event.preventDefault(); onBack() }} aria-label="CampusBite home"><span className="brand-mark">b<span>·</span></span><span>campus<span className="brand-orange">bite</span><small>GOOD FOOD. GREAT CAMPUS DAYS.</small></span></a>
      <button className="login-back" onClick={onBack}>← <span>Back to CampusBite</span></button>
    </div>
    <section className="login-layout">
      <div className="login-story">
        <span className="hero-kicker"><i /> YOUR CAMPUS, YOUR CRAVINGS</span>
        <h1>A little closer<br/>to <span>something good.</span></h1>
        <p>Sign in to find your place at the table. Fresh campus favourites are just around the corner.</p>
        <div className="login-story-art"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=85" alt="A fresh, colourful meal"/><span>Made with care, served on campus ✿</span></div>
      </div>
      <div className="login-card">
        <span className="eyebrow">WELCOME TO CAMPUSBITE</span>
        <h2>Sign in to your account</h2>
        <p className="login-intro">Choose your account type to get started.</p>
        <div className="role-options" role="radiogroup" aria-label="Account type">
          {roles.map((option) => <button type="button" role="radio" aria-checked={role === option.id} key={option.id} className={`role-option ${role === option.id ? 'role-selected' : ''}`} onClick={() => { setRole(option.id); setSubmitted(false) }}>
            <span className="role-icon">{option.icon}</span><span className="role-copy"><strong>{option.name}</strong><small>{option.detail}</small></span><span className="role-radio" aria-hidden="true"/>
          </button>)}
        </div>
        <form className="login-form" onSubmit={(event) => { event.preventDefault(); if (role === 'student') onStudentDashboard(); else if (role === 'cook') onCookDashboard(); else onAdminDashboard() }}>
          <label htmlFor="login-email">Email address</label>
          <input id="login-email" type="email" autoComplete="username" placeholder="you@campus.edu" required onChange={() => setSubmitted(false)}/>
          <div className="password-label"><label htmlFor="login-password">Password</label><button type="button" onClick={() => alert('Password reset will be available when sign in is connected.')}>Forgot password?</button></div>
          <input id="login-password" type="password" autoComplete="current-password" placeholder="Enter your password" required onChange={() => setSubmitted(false)}/>
          {submitted && <p className="login-demo-message" role="status">Sign in for {roles.find((item) => item.id === role)?.name} accounts will be available when CampusBite authentication is connected.</p>}
          <button className="primary-button login-submit" type="submit">Sign in <span>→</span></button>
        </form>
        <p className="login-signup">New to CampusBite? <button type="button" onClick={() => alert('Account creation will be available when sign in is connected.')}>Create an account</button></p>
        <p className="login-footnote">Prototype sign-in · Email and password are required, but credentials are not yet verified by an authentication service.</p>
      </div>
    </section>
    <footer className="login-footer">© 2026 CampusBite <span>·</span> Good food. Great campus days.</footer>
  </main>
}
