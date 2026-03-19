import React, { useEffect, useMemo, useState } from 'react'
import CalendarView from '../components/CalendarView'
import LoadingSpinner from '../components/LoadingSpinner'
import { createSlot, deleteSlot, fetchSlots } from '../services/api'

export default function AdminSlots() {
  const today = new Date()
  const [selectedDate, setSelectedDate] = useState(today)
  const [page, setPage] = useState(1)
  const [slots, setSlots] = useState([])
  const [pagination, setPagination] = useState({})
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const formattedDate = useMemo(() => selectedDate.toISOString().split('T')[0], [selectedDate])

  const loadSlots = async () => {
    setLoading(true)
    setError(null)

    try {
      const { data } = await fetchSlots({ date: formattedDate, page })
      setSlots(data.results || data)
      setPagination({ next: data.next, previous: data.previous })
    } catch (err) {
      setError('Unable to load slots.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSlots()
  }, [formattedDate, page])

  const handleCreate = async (e) => {
    e.preventDefault()
    const form = e.target
    const date = form.date.value
    const time = form.time.value

    setActionLoading(true)
    setError(null)
    setSuccess(null)

    try {
      await createSlot({ date, time })
      setSuccess('Slot created successfully.')
      loadSlots()
      form.reset()
    } catch (err) {
      setError(err?.response?.data?.detail || 'Unable to create slot.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleDelete = async (slotId) => {
    setActionLoading(true)
    setError(null)
    setSuccess(null)

    try {
      await deleteSlot(slotId)
      setSuccess('Slot deleted successfully.')
      loadSlots()
    } catch (err) {
      setError('Unable to delete slot.')
    } finally {
      setActionLoading(false)
    }
  }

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
    <main className="min-h-[calc(100vh-72px)]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">Admin: Manage Slots</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Create and remove slots for specific dates.
            </p>
          </div>
        </div>

        {(error || success) && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {success && (
              <div className="rounded-2xl bg-emerald-50 px-6 py-4 text-emerald-700 shadow-soft dark:bg-emerald-900/30 dark:text-emerald-200">
                {success}
              </div>
            )}
            {error && (
              <div className="rounded-2xl bg-rose-50 px-6 py-4 text-rose-700 shadow-soft dark:bg-rose-900/30 dark:text-rose-200">
                {error}
              </div>
            )}
          </div>
        )}

        <div className="mt-10 grid gap-6 xl:grid-cols-3">
          <div className="xl:col-span-1">
            <div className="rounded-3xl bg-white/70 p-6 shadow-soft backdrop-blur dark:bg-slate-900/60">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Pick a date</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Choose a date to create or view slots.
              </p>
              <div className="mt-6">
                <CalendarView value={selectedDate} onChange={setSelectedDate} />
              </div>
            </div>
          </div>

          <div className="xl:col-span-2 space-y-6">
            <section className="rounded-3xl bg-white/70 p-6 shadow-soft dark:bg-slate-900/60">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Create a slot</h2>
              <form
                className="mt-6 grid gap-4 md:grid-cols-3"
                onSubmit={handleCreate}
              >
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Date</span>
                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50"
                    type="date"
                    name="date"
                    defaultValue={formattedDate}
                    required
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Time</span>
                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50"
                    type="time"
                    name="time"
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="h-fit rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {actionLoading ? 'Saving…' : 'Create slot'}
                </button>
              </form>
            </section>

            <section className="rounded-3xl bg-white/70 p-6 shadow-soft dark:bg-slate-900/60">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    Slots on {formattedDate}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Manage existing slots for the selected date.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={!pagination.previous}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!pagination.next}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="mt-6">
                {loading ? (
                  <LoadingSpinner label="Loading slots..." />
                ) : slots.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 px-6 py-8 text-slate-600 shadow-soft dark:bg-slate-900/40 dark:text-slate-300">
                    No slots found for this date.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {slots.map((slot) => (
                      <div
                        key={slot.id}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{slot.date}</p>
                            <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-50">
                              {slot.time}
                            </h3>
                          </div>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                            {slot.is_booked ? 'Booked' : 'Available'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(slot.id)}
                          disabled={actionLoading}
                          className="mt-6 w-full rounded-xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
