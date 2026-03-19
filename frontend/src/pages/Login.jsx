import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login, guestLogin } from '../services/api'
import { AuthContext } from '../context/AuthContext'
import ThemeToggle from '../components/ThemeToggle'

export default function Login() {
  const { login: doLogin } = useContext(AuthContext)
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { data } = await login(form)
      doLogin(data.access, data.user)
      navigate('/dashboard')
    } catch (err) {
      const apiError =
        err?.response?.data?.detail ||
        err?.response?.data?.non_field_errors?.[0] ||
        err?.response?.data?.email?.[0] ||
        err?.response?.data?.password?.[0]

      setError(apiError || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const handleGuest = async () => {
    setLoading(true)
    setError(null)

    try {
      const { data } = await guestLogin()
      doLogin(data.access, data.user)
      navigate('/dashboard')
    } catch (err) {
      const apiError =
        err?.response?.data?.detail ||
        err?.response?.data?.non_field_errors?.[0] ||
        JSON.stringify(err?.response?.data)

      setError(apiError || 'Unable to start guest session.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 transition-colors duration-300">
      <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-4 pb-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Log in to manage your bookings.</p>
          </div>
          <ThemeToggle className="hidden rounded-lg bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 md:inline-flex" />
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Email
            </label>
            <input
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50"
              name="email"
              value={form.email}
              onChange={onChange}
              type="email"
              required
              autoComplete="username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Password
            </label>
            <input
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50"
              name="password"
              value={form.password}
              onChange={onChange}
              type="password"
              required
              autoComplete="current-password"
            />
          </div>

          {error && <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:bg-rose-900/40 dark:text-rose-200">{error}</div>}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>

          <button
            type="button"
            onClick={handleGuest}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
            disabled={loading}
          >
            {loading ? 'Starting guest session...' : 'Continue as Guest'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Don't have an account?{' '}
          <Link className="font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-300" to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
