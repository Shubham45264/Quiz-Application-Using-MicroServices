const BASE_URL = '/api'

async function callApi(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  const text = await res.text()
  let data = text
  try {
    data = JSON.parse(text)
  } catch {
    // response is plain text (e.g. "Quiz created with ID: 1")
  }

  if (!res.ok) {
    throw new Error(typeof data === 'string' && data ? data : `Request failed (${res.status})`)
  }

  return data
}

export function getAllQuestions() {
  return callApi(`${BASE_URL}/question-service/question/allQuestions`)
}

export function addQuestion(question) {
  return callApi(`${BASE_URL}/question-service/question/add`, {
    method: 'POST',
    body: JSON.stringify(question),
  })
}

export function createQuiz(title, categoryName, numQuestions) {
  return callApi(`${BASE_URL}/quiz-service/quiz/create`, {
    method: 'POST',
    body: JSON.stringify({
      title,
      categoryName,
      numQuestions: Number(numQuestions),
    }),
  })
}

export function getQuizById(id) {
  return callApi(`${BASE_URL}/quiz-service/quiz/get/${id}`)
}

export function submitQuiz(id, answers) {
  const payload = Object.entries(answers).map(([questionId, selected]) => ({
    id: Number(questionId),
    response: selected,
  }))

  return callApi(`${BASE_URL}/quiz-service/quiz/submit/${id}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
