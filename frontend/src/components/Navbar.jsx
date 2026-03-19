import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isAdmin = user?.is_staff

  return (
    <header className="sticky top-0 z-40 h-[60px] bg-white shadow-md dark:bg-[#111827]">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg" />
          <div>
            <Link to="/dashboard" className="text-lg font-semibold text-slate-900 dark:text-white">
              Slot Booking
            </Link>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-300">
              Easy scheduling, modern UI
            </p>
          </div>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d={
                open
                  ? 'M18 6L6 18M6 6l12 12'
                  : 'M4 6h16M4 12h16M4 18h16'
              }
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <nav
          className={`${
            open ? 'block' : 'hidden'
          } absolute right-6 top-full mt-2 w-[calc(100%-3rem)] rounded-2xl bg-white/95 px-4 py-4 shadow-md backdrop-blur-xl dark:bg-[#111827]/90 md:static md:mt-0 md:w-auto md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-0 md:flex`}
        >
          <ul className="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
            <li>
              <Link
                to="/dashboard"
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/my-bookings"
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                My Bookings
              </Link>
            </li>
            {isAdmin && (
              <li>
                <Link
                  to="/admin"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Admin
                </Link>
              </li>
            )}
            <li>
              <ThemeToggle className="w-full rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" />
            </li>
            <li>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
