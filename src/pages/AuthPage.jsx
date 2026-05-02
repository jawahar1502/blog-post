import React, { useState } from 'react';
import './AuthPage.css';

export default function AuthPage({ setPage }) {
  const [mode, setMode] = useState('login');
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = () => {
    // Demo: just navigate to feed
    setPage('feed');
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-glow left" />
      <div className="auth-bg-glow right" />

      <div className="auth-card">
        <div className="auth-logo">✦ Luminary</div>
        <div className="auth-subtitle">
          {mode === 'login'
            ? 'Welcome back, creator'
            : 'Join 50,000+ writers today'}
        </div>

        {/* Social */}
        <button className="social-btn">
          <span>𝔾</span> Continue with Google
        </button>
        <button className="social-btn">
          <span>🐙</span> Continue with GitHub
        </button>

        <div className="auth-divider">
          <div className="auth-divider-line" />
          <span className="auth-divider-text">or continue with email</span>
          <div className="auth-divider-line" />
        </div>

        {mode === 'signup' && (
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input
              className="input-field"
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
        )}

        <div className="input-group">
          <label className="input-label">Email Address</label>
          <input
            className="input-field"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>
          <div className="input-row">
            <input
              className="input-field"
              type={showPw ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={{ paddingRight: '44px' }}
            />
            <button
              className="input-eye"
              onClick={() => setShowPw(!showPw)}
              type="button"
            >
              {showPw ? '🙈' : '👁'}
            </button>
          </div>
        </div>

        {mode === 'login' && (
          <div className="forgot-link">Forgot password?</div>
        )}

        <button
          className="btn-primary auth-submit"
          onClick={handleSubmit}
        >
          {mode === 'login' ? 'Sign In →' : 'Create Account →'}
        </button>

        {mode === 'signup' && (
          <div className="auth-terms">
            By signing up you agree to our{' '}
            <span className="auth-link">Terms</span> and{' '}
            <span className="auth-link">Privacy Policy</span>.
          </div>
        )}

        <div className="auth-switch">
          {mode === 'login' ? (
            <>
              Don't have an account?{' '}
              <span className="auth-link" onClick={() => setMode('signup')}>
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <span className="auth-link" onClick={() => setMode('login')}>
                Sign in
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
