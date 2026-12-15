import { useState } from "react";
import CreateQuestion from "../components/CreateQuestion";
import { createQuiz } from "../services/quizService";
import "./CreateQuiz.css";
function CreateQuiz() {
  const [questions, setQuestions] = useState([]);
  const [title, setTitle] = useState("");

  function handleAddNewQuestion(newQuestion) {
    setQuestions((previous) => [...previous, newQuestion]);
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || questions.length === 0) {
      return;
    }

    const newQuiz = {
      title,
      questions,
    };
    createQuiz(newQuiz);
  }
  return (
    <>
      <div className="create-quiz-container">
        <p>Create new quiz</p>

        <div className="create-quiz-title">
          <label>Enter title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
          />
        </div>

        <CreateQuestion handleAddNewQuestion={handleAddNewQuestion} />
        <form onSubmit={handleSubmit} className="create-quiz-form">
          <button type="submit">Create quiz</button>
        </form>
      </div>
      <div className="create-quiz-data-container">
        <p className="create-quiz-data-main">Added questions:</p>
        {questions.map((question, index) => (
          <div key={index} className="create-quiz-data">
            <p>Question: {question.question}</p>
            <p>Type: {question.type}</p>
            <p>Answer: {question.correctAnswer}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default CreateQuiz;
