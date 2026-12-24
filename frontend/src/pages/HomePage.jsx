export function HomePage({ questions, loading, error, onRefresh, onNavigate }) {
  const categoryCounts = {}
  for (const q of questions) {
    categoryCounts[q.category] = (categoryCounts[q.category] || 0) + 1
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h1 className="text-2xl font-bold text-white">Quiz Application</h1>
        <p className="mt-2 text-sm text-slate-400">
          React frontend connected to Spring Boot microservices (Eureka, API Gateway,
          Question Service, Quiz Service) using OpenFeign and PostgreSQL.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('create')}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Create Quiz
          </button>
          <button
            onClick={() => onNavigate('take')}
            className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-700"
          >
            Take Quiz
          </button>
          <button
            onClick={() => onNavigate('questions')}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            View Questions
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-200">
          <p>Could not connect to backend: {error}</p>
          <button
            onClick={onRefresh}
            className="mt-2 text-xs font-medium text-red-300 underline"
          >
            Try again
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="text-sm font-medium text-slate-400">Total Questions</h2>
          <p className="mt-2 text-3xl font-bold text-white">
            {loading ? '...' : questions.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="text-sm font-medium text-slate-400">By Category</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {Object.keys(categoryCounts).length === 0 ? (
              <span className="text-sm text-slate-500">No data loaded</span>
            ) : (
              Object.entries(categoryCounts).map(([cat, count]) => (
                <span
                  key={cat}
                  className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-200"
                >
                  {cat}: {count}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
        <h2 className="mb-3 text-sm font-semibold text-white">Services</h2>
        <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
          <div>Service Registry (Eureka) — port 8761</div>
          <div>API Gateway — port 8765</div>
          <div>Question Service — port 8080</div>
          <div>Quiz Service — port 8090</div>
        </div>
      </div>
    </div>
  )
}
