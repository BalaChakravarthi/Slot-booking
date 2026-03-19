import React from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'

export default function CalendarCard({ value, onChange }) {
  return (
    <div className="mx-auto w-[350px] rounded-2xl bg-white p-5 shadow-lg dark:bg-gray-800">
      <h2 className="text-center text-lg font-semibold text-slate-900 dark:text-slate-50">
        Select Date
      </h2>
      <p className="mt-1 text-center text-sm text-slate-600 dark:text-slate-300">
        Choose a date to view available slots.
      </p>

      <div className="mt-6">
        <Calendar
          onChange={onChange}
          value={value}
          minDate={new Date()}
          next2Label={null}
          prev2Label={null}
          className="mx-auto w-full rounded-xl border border-slate-200 bg-white p-4 shadow-inner dark:border-slate-700 dark:bg-gray-900"
        />
      </div>
    </div>
  )
}
