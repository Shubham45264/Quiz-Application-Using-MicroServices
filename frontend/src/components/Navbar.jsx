export function Navbar({ page, setPage }) {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'create', label: 'Create Quiz' },
    { id: 'take', label: 'Take Quiz' },
    { id: 'questions', label: 'Questions' },
  ]

  return (
    <header className="border-b border-slate-800 bg-slate-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <button
          onClick={() => setPage('home')}
          className="text-lg font-bold text-white"
        >
          Quiz App
        </button>

        <nav className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setPage(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                page === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
