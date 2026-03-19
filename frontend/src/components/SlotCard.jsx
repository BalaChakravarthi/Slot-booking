import React from 'react'

export default function SlotCard({ slot, onBook, disabled }) {
  const statusClass = slot.is_booked
    ? 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/40 dark:text-rose-200'
    : 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-200'

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-gray-800">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-300">{slot.date}</p>
          <h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
            {slot.time}
          </h3>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClass}`}
        >
          {slot.is_booked ? 'Booked' : 'Available'}
        </span>
      </div>

      <button
        className={`mt-6 w-full rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 ${
          slot.is_booked || disabled
            ? 'cursor-not-allowed bg-slate-400 dark:bg-slate-700'
            : 'bg-blue-600 hover:bg-blue-700'
        }`}
        onClick={() => onBook(slot.id)}
        disabled={slot.is_booked || disabled}
      >
        {slot.is_booked ? 'Booked' : 'Book Now'}
      </button>
    </div>
  )
}
