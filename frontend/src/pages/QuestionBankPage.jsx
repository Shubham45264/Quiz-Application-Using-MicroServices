import { useState } from 'react'
import { addQuestion } from '../api/client'

const INITIAL_FORM = {
  questionTitle: '',
  option1: '',
  option2: '',
  option3: '',
  option4: '',
  rightAnswer: '',
  difficultyLevel: 'Easy',
  category: 'Java',
}

export function QuestionBankPage({ questions, loading, error, onRefresh }) {
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(INITIAL_FORM)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')
  const [formError, setFormError] = useState('')

  const categories = ['All', ...new Set(questions.map((q) => q.category))]
  const filtered =
    categoryFilter === 'All'
      ? questions
      : questions.filter((q) => q.category === categoryFilter)

  function handleChange(field, value) {
    setForm({ ...form, [field]: value })
  }

  async function handleAdd(e) {
    e.preventDefault()
    setFormError('')
    setStatusMsg('')
    setSaving(true)

    try {
      await addQuestion(form)
      setStatusMsg('Question added successfully.')
      setForm(INITIAL_FORM)
      setShowForm(false)
      onRefresh()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-white">Question Bank</h1>
        <div className="flex gap-2">
          <button
            onClick={onRefresh}
            className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
          >
            Refresh
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
          >
            {showForm ? 'Cancel' : 'Add Question'}
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-3 text-sm text-emerald-200">
          {statusMsg}
        </div>
      )}

      {(error || formError) && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 p-3 text-sm text-red-200">
          {formError || error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-5"
        >
          <h2 className="text-sm font-semibold text-white">Add New Question</h2>

          <input
            type="text"
            value={form.questionTitle}
            onChange={(e) => handleChange('questionTitle', e.target.value)}
            placeholder="Question title"
            required
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
          />

          <div className="grid gap-2 sm:grid-cols-2">
            {['option1', 'option2', 'option3', 'option4'].map((opt, idx) => (
              <input
                key={opt}
                type="text"
                value={form[opt]}
                onChange={(e) => handleChange(opt, e.target.value)}
                placeholder={`Option ${idx + 1}`}
                required
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
              />
            ))}
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <input
              type="text"
              value={form.rightAnswer}
              onChange={(e) => handleChange('rightAnswer', e.target.value)}
              placeholder="Right answer (exact text)"
              required
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
            />
            <select
              value={form.difficultyLevel}
              onChange={(e) => handleChange('difficultyLevel', e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <input
              type="text"
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
              placeholder="Category"
              required
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`rounded-md px-3 py-1 text-xs font-medium ${
              categoryFilter === cat
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-slate-400">Loading questions...</p>
      ) : filtered.length === 0 ? (
        <p className="text-sm text-slate-400">No questions found.</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((q) => (
            <div
              key={q.id}
              className="rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                <span>
                  #{q.id} · {q.category}
                </span>
                <span>{q.difficultyLevel}</span>
              </div>
              <p className="mb-2 text-sm font-medium text-white">
                {q.questionTitle}
              </p>
              <p className="text-xs text-slate-400">
                Options: {q.option1} | {q.option2} | {q.option3} | {q.option4}
              </p>
              <p className="mt-1 text-xs text-emerald-400">
                Answer: {q.rightAnswer}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
