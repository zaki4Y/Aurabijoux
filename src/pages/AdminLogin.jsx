import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';
import AdminShell from '../components/admin/AdminShell';
import AdminField from '../components/admin/AdminField';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const redirectMessage = location.state?.message;
  const redirectTo = location.state?.from || '/admin';

  const handleLogin = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        showToast('Welcome back to the atelier', 'success');
        navigate(redirectTo, { replace: true });
      } else {
        setErrorMessage(data.error || 'Those credentials do not match our records.');
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrorMessage(
        'Cannot reach the atelier server. Make sure the backend is running on port 4242.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AdminShell>
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="grid overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 shadow-[0_50px_140px_-70px_rgba(0,0,0,1)] lg:grid-cols-[1.05fr_1fr]"
        >
          {/* Brand panel */}
          <div className="relative min-h-[260px] overflow-hidden sm:min-h-[320px] lg:min-h-[660px]">
            <img
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&h=1600&fit=crop&crop=center"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950/40 to-transparent" />

            <div className="relative flex h-full flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary-300/70">
                  Private atelier access
                </p>
                <h1 className="mt-4 font-serif text-4xl tracking-tight text-bone sm:text-5xl">
                  Aura
                </h1>
                <div className="mt-5 h-px w-16 bg-gradient-to-r from-primary-500 to-transparent" />
              </div>

              <div className="mt-14 hidden max-w-sm sm:block">
                <p className="font-serif text-2xl italic leading-snug text-bone/90 lg:text-3xl">
                  “Every piece begins with a story.”
                </p>
                <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-bone/40">
                  Curate the collection · Est. 2025
                </p>
              </div>
            </div>
          </div>

          {/* Form panel */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative bg-ink-900/85 p-8 sm:p-10 lg:p-12"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

            <motion.div variants={item}>
              <p className="admin-label">Administration</p>
              <h2 className="mt-4 font-serif text-3xl text-bone sm:text-4xl">
                Welcome back.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-bone/45">
                Sign in to curate the Aura collection.
              </p>
            </motion.div>

            {(redirectMessage || errorMessage) && (
              <motion.div
                variants={item}
                role={errorMessage ? 'alert' : 'status'}
                className={`mt-6 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                  errorMessage
                    ? 'border-semantic-error/35 bg-semantic-error/10 text-[#E7B8B8]'
                    : 'border-primary-500/30 bg-primary-500/10 text-primary-200'
                }`}
              >
                {errorMessage || redirectMessage}
              </motion.div>
            )}

            <form className="mt-8 space-y-6" onSubmit={handleLogin}>
              <motion.div variants={item}>
                <AdminField id="admin-username" label="Username" required>
                  <input
                    id="admin-username"
                    type="text"
                    name="username"
                    autoComplete="username"
                    autoFocus
                    required
                    placeholder="Your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="admin-input"
                  />
                </AdminField>
              </motion.div>

              <motion.div variants={item}>
                <AdminField id="admin-password" label="Password" required>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      autoComplete="current-password"
                      required
                      placeholder="Your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="admin-input pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showPassword}
                      className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full p-2 text-bone/35 transition-colors duration-300 hover:text-primary-300 focus-visible:text-primary-300 focus-visible:ring-offset-ink-900"
                    >
                      {showPassword ? (
                        <svg
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M3 3l18 18M10.6 10.7a2 2 0 002.8 2.8M9.9 5.2A10.5 10.5 0 0112 5c5 0 9 4.5 9 7a10.7 10.7 0 01-2.2 3.1M6.2 6.7C4 8.2 3 10.1 3 12c0 2.5 4 7 9 7a10.6 10.6 0 004.3-.9"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
                          />
                          <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
                        </svg>
                      )}
                    </button>
                  </div>
                </AdminField>
              </motion.div>

              <motion.div variants={item}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="admin-cta w-full"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" />
                      Signing in…
                    </>
                  ) : (
                    <>
                      Enter the atelier
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h14m-6-6l6 6-6 6"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </motion.div>
            </form>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-bone/40 transition-colors duration-300 hover:text-primary-300 focus-visible:ring-offset-ink-900"
              >
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M19 12H5m6-6l-6 6 6 6"
                  />
                </svg>
                Return to boutique
              </Link>
              <p className="text-[10px] uppercase tracking-[0.18em] text-bone/25">
                Authorised personnel only
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </AdminShell>
  );
};

export default AdminLogin;
