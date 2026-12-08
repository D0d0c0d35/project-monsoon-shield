import React, { useState } from 'react';
import { Shield, ArrowLeft, AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthViewProps {
  onBackToLanding: () => void;
}

type AuthMode = 'signin' | 'signup' | 'reset';

export const AuthView: React.FC<AuthViewProps> = ({ onBackToLanding }) => {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setError('');
    setMessage('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (mode !== 'reset' && password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signin') {
        const { error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInErr) throw signInErr;
      } else if (mode === 'signup') {
        const { error: signUpErr } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              display_name: displayName.trim() || email.split('@')[0],
            },
          },
        });
        if (signUpErr) throw signUpErr;
        setMessage(
          'Resident account created! Please check your email to verify your address before signing in.'
        );
      } else {
        const { error: resetErr } = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          { redirectTo: window.location.origin }
        );
        if (resetErr) throw resetErr;
        setMessage('Password reset link sent. Please check your email.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Authentication failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: 480 }}>
        <button
          type="button"
          className="btn btn-outline"
          style={{ marginBottom: '1.5rem' }}
          onClick={onBackToLanding}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Public Demo
        </button>

        <div className="panel-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <span className="brand-icon" aria-hidden="true">
              <Shield size={20} />
            </span>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800 }}>
                Project Monsoon Shield
              </h1>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Prototype Portal · Not an official municipal service
              </p>
            </div>
          </div>

          {!isSupabaseConfigured ? (
            <div
              style={{
                padding: '1rem',
                borderRadius: 12,
                backgroundColor: 'var(--risk-mod-bg)',
                color: 'var(--risk-mod)',
                fontSize: '0.9rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                <AlertCircle size={18} aria-hidden="true" />
                Supabase Configuration Required
              </div>
              <p style={{ margin: '0 0 0.5rem' }}>
                To enable authentication and database storage, add{' '}
                <code>VITE_SUPABASE_URL</code> and{' '}
                <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> to your{' '}
                <code>.env.local</code> file (see <code>.env.example</code> and{' '}
                <code>README.md</code>).
              </p>
            </div>
          ) : (
            <>
              <div className="control-group" style={{ marginBottom: '1.25rem' }}>
                <button
                  type="button"
                  className={`pill-btn ${mode === 'signin' ? 'active' : ''}`}
                  onClick={() => {
                    setMode('signin');
                    setError('');
                    setMessage('');
                  }}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className={`pill-btn ${mode === 'signup' ? 'active' : ''}`}
                  onClick={() => {
                    setMode('signup');
                    setError('');
                    setMessage('');
                  }}
                >
                  Create Resident Account
                </button>
                <button
                  type="button"
                  className={`pill-btn ${mode === 'reset' ? 'active' : ''}`}
                  onClick={() => {
                    setMode('reset');
                    setError('');
                    setMessage('');
                  }}
                >
                  Reset Password
                </button>
              </div>

              {error && (
                <div className="error-text" role="alert" style={{ marginBottom: '1rem' }}>
                  {error}
                </div>
              )}

              {message && (
                <div className="success-banner" role="status">
                  <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} aria-hidden="true" />
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {mode === 'signup' && (
                  <div className="form-field" style={{ marginBottom: '1rem' }}>
                    <label htmlFor="auth-name" className="form-label">
                      Display Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      className="form-input"
                      placeholder="e.g., Aarav Sharma"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                    />
                  </div>
                )}

                <div className="form-field" style={{ marginBottom: '1rem' }}>
                  <label htmlFor="auth-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {mode !== 'reset' && (
                  <div className="form-field" style={{ marginBottom: '1.25rem' }}>
                    <label htmlFor="auth-password" className="form-label">
                      Password
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      className="form-input"
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={loading}
                >
                  <Mail size={16} aria-hidden="true" />
                  {loading
                    ? 'Please wait...'
                    : mode === 'signin'
                    ? 'Sign In'
                    : mode === 'signup'
                    ? 'Create Resident Account'
                    : 'Send Reset Link'}
                </button>
              </form>

              <p style={{ marginTop: '1.25rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                New accounts are created with the <strong>Resident</strong> role. Need
                authority access? Sign in as a resident and submit an{' '}
                <strong>Authority Access Request</strong> from your dashboard for admin
                review.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
