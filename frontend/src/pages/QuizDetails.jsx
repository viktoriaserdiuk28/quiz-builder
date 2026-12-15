import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getQuizById } from "../services/quizService";
import "./QuizDetails.css";
function QuizDetails() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  useEffect(() => {
    getQuizById(id).then(setQuiz);
  }, [id]);
  return (
    <div>
      {quiz && (
        <div className="quiz-details-container">
          <h2>Quiz details</h2>
          <div className="quiz-details-info">
            <p>Title: {quiz.title}</p>
            {quiz.questions.map((question, index) => (
              <div key={question.id}>
                <p>
                  Question {index + 1}: {question.question}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default QuizDetails;
