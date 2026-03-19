import React, { useEffect, useState } from 'react'
import { fetchMyBookings } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)

      try {
        const { data } = await fetchMyBookings()
        setBookings(data?.results || data || [])
      } catch (err) {
        setError('Unable to load bookings. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return (
    <main className="min-h-[calc(100vh-72px)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <h1 className="mb-4 text-3xl font-semibold text-slate-900 dark:text-slate-50">My Bookings</h1>

        {loading ? (
          <LoadingSpinner label="Loading bookings..." />
        ) : error ? (
          <div className="rounded-2xl bg-rose-50 px-6 py-8 text-rose-700 shadow-soft dark:bg-rose-900/30 dark:text-rose-200">
            {error}
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl bg-slate-50 px-6 py-8 text-slate-600 shadow-soft dark:bg-slate-900/30 dark:text-slate-300">
            You have no bookings yet. Book a slot to see it here.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Booked on</p>
                <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-50">
                  {new Date(booking.booked_at).toLocaleString()}
                </p>
                <div className="mt-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Slot</p>
                  <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-50">
                    {booking.slot.date} at {booking.slot.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
