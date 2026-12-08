import { Routes, Route, Link } from 'react-router-dom'
import { Calendar, Clock, Globe, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react'

function Placeholder({ title, description }: { title: string; description?: string }) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col">
      <header className="border-b border-zinc-200 bg-white px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Calendar className="h-4 w-4" aria-hidden="true" />
          </span>
          SlotWise
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-zinc-600">
          <Link to="/dashboard" className="hover:text-zinc-900">
            Dashboard
          </Link>
          <Link to="/sign-in" className="hover:text-zinc-900">
            Sign in
          </Link>
        </nav>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20">
          Route ready
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 max-w-md text-sm text-zinc-500">
          {description ?? 'This page is scaffolded and ready for feature implementation.'}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
        >
          Back to Home
        </Link>
      </main>
    </div>
  )
}

function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <header className="border-b border-zinc-200/80 bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Calendar className="h-5 w-5" aria-hidden="true" />
            </span>
            SlotWise
          </Link>
          <nav className="flex items-center gap-3">
            <Link
              to="/sign-in"
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/dashboard"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              Open Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-3.5 py-1 text-xs font-medium text-blue-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Time-zone smart scheduling · Zero double bookings
          </div>

          <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-900">
            Scheduling made <span className="text-blue-600">simple &amp; accurate.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-zinc-600">
            Publish your availability, share a clean booking link, and let guests book in their own
            time zone—with automatic DST handling, buffers, and instant calendar invites.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              Open Dashboard
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/shantanu"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
            >
              Preview Booking Page
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 pb-20">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-semibold text-zinc-900">IANA Time Zones &amp; DST</h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                All slots stored in UTC and rendered accurately in your guest&apos;s local time
                zone.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-semibold text-zinc-900">Zero Double Bookings</h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Server-enforced constraints ensure two guests can never claim the same slot.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-semibold text-zinc-900">Buffers &amp; Rules</h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Configure minimum notice, before/after buffers, daily limits, and date overrides.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500">
        SlotWise · Built by Team SlotWise
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sign-in" element={<Placeholder title="Sign In" />} />
      <Route path="/sign-up" element={<Placeholder title="Sign Up" />} />
      <Route path="/dashboard" element={<Placeholder title="Dashboard" />} />
      <Route path="/event-types" element={<Placeholder title="Event Types" />} />
      <Route path="/event-types/:id" element={<Placeholder title="Edit Event Type" />} />
      <Route path="/availability" element={<Placeholder title="Availability" />} />
      <Route path="/bookings" element={<Placeholder title="Bookings" />} />
      <Route path="/:username" element={<Placeholder title="Public Profile" />} />
      <Route path="/:username/:slug" element={<Placeholder title="Book Meeting" />} />
      <Route path="/booking/:id" element={<Placeholder title="Booking Confirmation" />} />
      <Route path="/booking/:token/cancel" element={<Placeholder title="Cancel Booking" />} />
      <Route
        path="/booking/:token/reschedule"
        element={<Placeholder title="Reschedule Booking" />}
      />
      <Route
        path="*"
        element={
          <Placeholder
            title="404 — Page Not Found"
            description="The page you requested does not exist."
          />
        }
      />
    </Routes>
  )
}
