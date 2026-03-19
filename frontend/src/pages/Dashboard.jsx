import React, { useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CalendarCard from '../components/CalendarCard'
import SlotCard from '../components/SlotCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { fetchMyBookings, fetchSlots, bookSlot } from '../services/api'
import { AuthContext } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const today = new Date()
  const [selectedDate, setSelectedDate] = useState(today)
  const [page, setPage] = useState(1)
  const [slots, setSlots] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({})

  const selectedDateString = useMemo(
    () => selectedDate.toISOString().split('T')[0],
    [selectedDate],
  )

  const loadData = async () => {
    setLoading(true)
    setError(null)

    try {
      const [slotsResp, bookingsResp] = await Promise.all([
        fetchSlots({ date: selectedDateString, page }),
        fetchMyBookings(),
      ])

      setSlots(slotsResp.data.results || slotsResp.data)
      setPagination({ next: slotsResp.data.next, previous: slotsResp.data.previous })
      setBookings(bookingsResp.data?.results || bookingsResp.data || [])
    } catch (err) {
      setError('Unable to load data. Please refresh or log in again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()

    const interval = setInterval(() => {
      loadData()
    }, 10000)

    return () => clearInterval(interval)
  }, [page, selectedDateString])

  const handleBook = async (slotId) => {
    setActionLoading(true)
    setError(null)
    setMessage(null)

    try {
      await bookSlot(slotId)
      setMessage('Slot booked successfully.')
      await loadData()
    } catch (err) {
      setError(err?.response?.data?.detail || 'Unable to book slot.')
    } finally {
      setActionLoading(false)
    }
  }

  const displayName = user?.first_name ? user.first_name : user?.username || 'Guest'

  const pageFromUrl = (url) => {
    try {
      const params = new URL(url).searchParams
      return Number(params.get('page')) || 1
    } catch {
      return null
    }
  }

  const handlePrev = () => {
    const prev = pageFromUrl(pagination.previous)
    if (prev) setPage(prev)
  }

  const handleNext = () => {
    const next = pageFromUrl(pagination.next)
    if (next) setPage(next)
  }

  return (
    <main className="min-h-[calc(100vh-60px)] bg-slate-50 dark:bg-gray-900">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 py-10">
        <header className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">
            Welcome back, {displayName}
          </h1>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
            Pick a date to view available slots.
          </p>
        </header>

        {(message || error) && (
          <div className="grid gap-4 md:grid-cols-2">
            {message && (
              <div className="rounded-2xl bg-emerald-50 px-6 py-4 text-emerald-700 shadow-md dark:bg-emerald-900/30 dark:text-emerald-200">
                {message}
              </div>
            )}
            {error && (
              <div className="rounded-2xl bg-rose-50 px-6 py-4 text-rose-700 shadow-md dark:bg-rose-900/30 dark:text-rose-200">
                {error}
              </div>
            )}
          </div>
        )}

        <div className="grid gap-6 xl:grid-cols-[1.05fr_1.5fr]">
          <div className="flex flex-col items-center">
            <CalendarCard value={selectedDate} onChange={setSelectedDate} />
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/my-bookings')}
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-gray-800 dark:text-slate-100 dark:hover:bg-gray-700"
              >
                My bookings
              </button>
              {user?.is_staff && (
                <button
                  type="button"
                  onClick={() => navigate('/admin')}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-gray-800 dark:text-slate-100 dark:hover:bg-gray-700"
                >
                  Admin
                </button>
              )}
            </div>
          </div>

          <section>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                  Available slots
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                  Showing slots for {selectedDateString}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={!pagination.previous}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-gray-800 dark:text-slate-100 dark:hover:bg-gray-700"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!pagination.next}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-gray-800 dark:text-slate-100 dark:hover:bg-gray-700"
                >
                  Next
                </button>
              </div>
            </div>

            <div className="mt-6">
              {loading ? (
                <LoadingSpinner label="Loading slots..." />
              ) : slots.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 px-6 py-8 text-slate-600 shadow-md dark:bg-gray-800 dark:text-slate-200">
                  No slots available for the selected date.
                </div>
              ) : (
                <div className="grid w-full gap-6 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
                  {slots.map((slot) => (
                    <SlotCard
                      key={slot.id}
                      slot={slot}
                      onBook={handleBook}
                      disabled={actionLoading}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="mt-10">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">My bookings</h2>
              {bookings.length === 0 ? (
                <div className="mt-4 rounded-2xl bg-slate-50 px-6 py-8 text-slate-600 shadow-md dark:bg-gray-800 dark:text-slate-200">
                  You haven’t booked any slots yet.
                </div>
              ) : (
                <div className="mt-4 grid w-full gap-6 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-gray-800"
                    >
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Booked on
                      </p>
                      <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                        {new Date(booking.booked_at).toLocaleString()}
                      </p>
                      <div className="mt-4 rounded-2xl bg-slate-50 p-4 dark:bg-gray-900">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                          Slot
                        </p>
                        <p className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                          {booking.slot.date} at {booking.slot.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
