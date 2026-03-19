import React from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'

export default function CalendarView({ value, onChange }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-3xl bg-white/80 p-5 shadow-soft backdrop-blur dark:bg-slate-900/70">
      <Calendar
        onChange={onChange}
        value={value}
        minDate={new Date()}
        next2Label={null}
        prev2Label={null}
        className="mx-auto w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-inner dark:border-slate-800 dark:bg-slate-900"
      />
    </div>
  )
}
