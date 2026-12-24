import { useState, useEffect } from 'react'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { CreateQuizPage } from './pages/CreateQuizPage'
import { TakeQuizPage } from './pages/TakeQuizPage'
import { QuestionBankPage } from './pages/QuestionBankPage'
import { getAllQuestions } from './api/client'

export default function App() {
  const [page, setPage] = useState('home')
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadQuestions() {
    setLoading(true)
    setError('')
    try {
      const data = await getAllQuestions()
      setQuestions(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadQuestions()
  }, [])

  const categories = [...new Set(questions.map((q) => q.category))]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar page={page} setPage={setPage} />

      <main className="mx-auto max-w-5xl px-4 py-8">
        {page === 'home' && (
          <HomePage
            questions={questions}
            loading={loading}
            error={error}
            onRefresh={loadQuestions}
            onNavigate={setPage}
          />
        )}

        {page === 'create' && (
          <CreateQuizPage
            categories={categories}
            onGoToTakeQuiz={() => setPage('take')}
          />
        )}

        {page === 'take' && <TakeQuizPage />}

        {page === 'questions' && (
          <QuestionBankPage
            questions={questions}
            loading={loading}
            error={error}
            onRefresh={loadQuestions}
          />
        )}
      </main>
    </div>
  )
}
