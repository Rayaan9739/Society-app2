import React, { useState } from 'react'
import { SignInScreen, CreateAccountScreen } from './security/login'
import { HomePage } from './HomePage'

export function App() {
  const [mode, setMode] = useState('signin')

  if (mode === 'home') {
    return <HomePage onLogout={() => setMode('signin')} />
  }

  if (mode === 'signup') {
    return (
      <CreateAccountScreen onSwitchToSignIn={() => setMode('signin')} />
    )
  }

  return (
    <SignInScreen
      onSwitchToSignUp={() => setMode('signup')}
      onLoginSuccess={() => setMode('home')}
    />
  )
}

export default App
