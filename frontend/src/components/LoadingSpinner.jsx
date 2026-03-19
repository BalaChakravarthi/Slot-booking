import React from 'react'

export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/80 p-6 text-slate-600 shadow-soft backdrop-blur dark:bg-slate-900/50 dark:text-slate-200">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}
