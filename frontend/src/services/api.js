const API_BASE_URL = 'http://localhost:8000';


export async function generateQuiz(url) {
  const response = await fetch(`${API_BASE_URL}/generate_quiz`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to generate quiz');
  }

  return response.json();
}


export async function getQuizHistory() {
  const response = await fetch(`${API_BASE_URL}/history`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to fetch quiz history');
  }

  return response.json();
}


export async function getQuizDetail(quizId) {
  const response = await fetch(`${API_BASE_URL}/quiz/${quizId}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to fetch quiz details');
  }

  return response.json();
}


export async function deleteQuiz(quizId) {
  const response = await fetch(`${API_BASE_URL}/quiz/${quizId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to delete quiz');
  }

  return response.json();
}

