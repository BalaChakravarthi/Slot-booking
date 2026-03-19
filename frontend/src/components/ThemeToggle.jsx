import React from 'react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={
        className ||
        'inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-gray-800 dark:text-slate-100 dark:hover:bg-gray-700'
      }
    >
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
