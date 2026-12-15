async function createQuiz(newQuiz) {
  const res = await fetch("http://localhost:5000/quizzes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newQuiz),
  });

  return res.json();
}

async function getAllQuizzes() {
  const res = await fetch("http://localhost:5000/quizzes");
  return res.json();
}

async function getQuizById(id) {
  const res = await fetch(`http://localhost:5000/quizzes/${id}`);
  return res.json();
}

async function deleteQuiz(id) {
  const res = await fetch(`http://localhost:5000/quizzes/${id}`, {
    method: "DELETE",
  });

  return res.json();
}

export { createQuiz, getAllQuizzes, getQuizById, deleteQuiz };
