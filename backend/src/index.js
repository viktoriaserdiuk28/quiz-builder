const express = require("express");
const cors = require("cors");
const sequelize = require("./db");
const Quiz = require("../models/Quiz.js");
const Question = require("../models/Question.js");
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

app.get("/quizzes", async (req, res) => {
  try {
    const quiz = await Quiz.findAll({
      include: [{ model: Question, as: "questions" }],
    });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: "Error getting all quizzes" });
  }
});

app.post("/quizzes", async (req, res) => {
  console.log(req.body);
  const { title, questions } = req.body;
  try {
    const newQuiz = await Quiz.create(
      {
        title,
        questions: questions,
      },
      {
        include: [{ model: Question, as: "questions" }],
      },
    );
    res.json(newQuiz);
  } catch (err) {
    res.status(500).json({ error: "Error creating" });
  }
});

app.get("/quizzes/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await Quiz.findOne({
      where: { id: id },
      include: [{ model: Question, as: "questions" }],
    });

    if (!result) {
      return res.status(404).json({ error: "Quiz not found" });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Error getting a quiz" });
  }
});

app.delete("/quizzes/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await Quiz.destroy({
      where: { id: id },
    });

    if (!result) {
      return res.status(404).json({ error: "Quiz not found" });
    }
    res.json({ message: "Quiz deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting a quiz" });
  }
});

async function run_db() {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully");

    await sequelize.sync();
    console.log("All models were synchronized successfully");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

run_db();
