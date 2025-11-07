export default function SessionsPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Study Sessions</h1>
        <p className="text-gray-600">
          Session tracking will live here soon. For now, consider this a
          placeholder.
        </p>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Coming soon</h2>
        <ul className="list-disc space-y-1 pl-5 text-gray-700">
          <li>Log study sessions with subject, duration, and notes.</li>
          <li>See totals, streaks, and insights at a glance.</li>
          <li>Filter and edit previous sessions.</li>
        </ul>
      </section>
    </div>
  );
}
