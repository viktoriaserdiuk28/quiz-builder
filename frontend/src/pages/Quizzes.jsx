import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllQuizzes, deleteQuiz } from "../services/quizService";
import "./Quizzes.css";
function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  useEffect(() => {
    getAllQuizzes().then(setQuizzes);
  }, []);

  async function handleDeleteQuiz(id) {
    await deleteQuiz(id);
    setQuizzes((quizzes) => quizzes.filter((quiz) => quiz.id !== id));
  }
  return (
    <div className="quizzes-component">
      <h1>All quizzes:</h1>

      <Link to="/create" className="quizzes-text">
        Add new quiz
      </Link>

      <div className="quizzes-cards">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="quizzes-card">
            <h2>Title: {quiz.title}</h2>
            <p>Number of questions: {quiz.questions.length}</p>
            <div className="quizzes-actions">
              <Link to={`/quizzes/${quiz.id}`} className="quizzes-link">
                Details
              </Link>
              <button onClick={() => handleDeleteQuiz(quiz.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Quizzes;
