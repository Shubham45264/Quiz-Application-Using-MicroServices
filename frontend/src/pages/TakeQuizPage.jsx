import { useState } from 'react'
import { getQuizById, submitQuiz } from '../api/client'

export function TakeQuizPage() {
  const [quizId, setQuizId] = useState('1')
  const [loadedId, setLoadedId] = useState(null)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLoad(e) {
    e.preventDefault()
    setError('')
    setScore(null)
    setAnswers({})
    setLoading(true)

    try {
      const data = await getQuizById(quizId)
      setQuestions(data)
      setLoadedId(quizId)
    } catch (err) {
      setQuestions([])
      setLoadedId(null)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleSelect(questionId, option) {
    if (score !== null) return
    setAnswers({ ...answers, [questionId]: option })
  }

  async function handleSubmit() {
    if (Object.keys(answers).length < questions.length) {
      setError('Please answer all questions before submitting.')
      return
    }

    setError('')
    setLoading(true)
    try {
      const result = await submitQuiz(loadedId, answers)
      setScore(Number(result))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">Take Quiz</h1>
        <p className="mt-1 text-sm text-slate-400">
          Enter a quiz ID to load questions and submit your answers.
        </p>
      </div>

      <form onSubmit={handleLoad} className="flex gap-2">
        <input
          type="number"
          min={1}
          value={quizId}
          onChange={(e) => setQuizId(e.target.value)}
          placeholder="Quiz ID"
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Load'}
        </button>
      </form>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 p-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {score !== null && (
        <div className="rounded-xl border border-indigo-500/40 bg-slate-900 p-6 text-center">
          <h2 className="text-lg font-semibold text-white">Your Score</h2>
          <p className="mt-2 text-4xl font-bold text-indigo-400">
            {score} / {questions.length}
          </p>
          <button
            onClick={() => {
              setAnswers({})
              setScore(null)
            }}
            className="mt-4 rounded-lg border border-slate-700 px-4 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
          >
            Retake
          </button>
        </div>
      )}

      {questions.length > 0 && (
        <div className="space-y-4">
          {questions.map((q, index) => {
            const options = [q.option1, q.option2, q.option3, q.option4]
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-800 bg-slate-900 p-5"
              >
                <p className="mb-3 text-sm font-medium text-white">
                  {index + 1}. {q.questionTitle}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {options.map((opt, i) => {
                    const selected = answers[q.id] === opt
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSelect(q.id, opt)}
                        className={`rounded-lg border px-3 py-2 text-left text-sm ${
                          selected
                            ? 'border-indigo-500 bg-indigo-600/20 text-white'
                            : 'border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}

          {score === null && (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              Submit Quiz
            </button>
          )}
        </div>
      )}
    </div>
  )
}
