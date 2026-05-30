import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Page Not Found</h2>
        <p className="mt-3 text-slate-600">The route you are looking for does not exist.</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
