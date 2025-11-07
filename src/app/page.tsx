import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <header className="rounded-2xl border bg-white p-8 shadow-sm">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight">Study Tracker</h1>
            <p className="max-w-2xl text-gray-600">
              Plan, focus, and reflect. Log sessions, manage subjects, and keep a
              steady streak with the Pomodoro timer.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pomodoro"
              className="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-black"
            >
              Start Pomodoro
            </Link>
            <Link
              href="/sessions"
              className="inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-100"
            >
              Log a session
            </Link>
          </div>
        </div>
      </header>

      {/* Quick actions */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/sessions"
          className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <div className="mb-2 text-sm font-medium text-gray-500">Track</div>
          <h2 className="mb-1 text-xl font-semibold">Sessions</h2>
          <p className="text-gray-600">Add focused study, view history, and totals.</p>
        </Link>
        <Link
          href="/subjects"
          className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <div className="mb-2 text-sm font-medium text-gray-500">Organize</div>
          <h2 className="mb-1 text-xl font-semibold">Subjects</h2>
          <p className="text-gray-600">Manage subjects and keep your work balanced.</p>
        </Link>
        <Link
          href="/pomodoro"
          className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <div className="mb-2 text-sm font-medium text-gray-500">Focus</div>
          <h2 className="mb-1 text-xl font-semibold">Pomodoro</h2>
          <p className="text-gray-600">Run cycles with breaks and auto-log sessions.</p>
        </Link>
      </section>

      {/* Tips */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-lg font-semibold">Get started</h3>
        <ul className="list-disc space-y-1 pl-5 text-gray-700">
          <li>Create your subjects (e.g., Math, Physics, Languages).</li>
          <li>Use Pomodoro to focus; enable auto-log to capture sessions.</li>
          <li>Review totals and keep a consistent weekly goal.</li>
        </ul>
      </section>
    </div>
  );
}


