import { useState } from "react";
import "./CreateQuestion.css";
function CreateQuestion({ handleAddNewQuestion }) {
  const [question, setQuestion] = useState("");
  const [quizType, setQuizType] = useState("boolean");
  const [radioAnswer, setRadioAnswer] = useState("");
  const [inputAnswer, setInputAnswer] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (
      !question.trim() ||
      (quizType === "boolean" && !radioAnswer) ||
      (quizType === "input" && !inputAnswer.trim())
    ) {
      return;
    }

    const newQuestion = {
      question: question,
      type: quizType,
      options: null,
      correctAnswer: quizType === "boolean" ? radioAnswer : inputAnswer.trim(),
    };

    handleAddNewQuestion(newQuestion);

    setQuestion("");
    setRadioAnswer("");
    setInputAnswer("");
  }

  function handleTypeChange(e) {
    setQuizType(e.target.value);
    setQuestion("");
    setRadioAnswer("");
    setInputAnswer("");
  }

  return (
    <div className="create-question-container">
      <form onSubmit={handleSubmit} className="create-question-form">
        <div>
          <label>Choose question type</label>
          <select value={quizType} onChange={handleTypeChange}>
            <option value="boolean">Boolean</option>
            <option value="input">Input</option>
          </select>
        </div>
        <div>
          {quizType === "boolean" ? (
            <div className="create-question-choice">
              <div className="enter-question">
                <label>Enter question</label>
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
              </div>
              <div>
                <label>Choose correct answer</label>
              </div>
              <div className="radio-button-choice">
                <input
                  type="radio"
                  name="radio"
                  value="true"
                  checked={radioAnswer === "true"}
                  onChange={(e) => setRadioAnswer(e.target.value)}
                />
                <label>True</label>

                <input
                  type="radio"
                  name="radio"
                  value="false"
                  checked={radioAnswer === "false"}
                  onChange={(e) => setRadioAnswer(e.target.value)}
                />
                <label>False</label>
              </div>
            </div>
          ) : quizType === "input" ? (
            <div className="create-question-choice">
              <div className="enter-question">
                <label>Enter question</label>
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
              </div>
              <div className="create-question-input">
                <label>Enter answer</label>
                <input
                  type="text"
                  value={inputAnswer}
                  onChange={(e) => setInputAnswer(e.target.value)}
                />
              </div>
            </div>
          ) : (
            ""
          )}
        </div>

        <button type="submit">Add question</button>
      </form>
    </div>
  );
}

export default CreateQuestion;
