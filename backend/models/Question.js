const { DataTypes } = require("sequelize");
const sequelize = require("../src/db");
const Quiz = require("./Quiz");
const Question = sequelize.define(
  "Question",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    type: {
      type: DataTypes.ENUM("boolean", "input", "checkbox"),
      allowNull: false,
    },
    question: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    options: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    correctAnswer: {
      type: DataTypes.JSON,
      allowNull: false,
    },
  },
  {
    tableName: "questions",
    timestamps: false,
  },
);
Quiz.hasMany(Question, {
  foreignKey: "quizId",
  as: "questions",
  onDelete: "CASCADE",
});
Question.belongsTo(Quiz, {
  foreignKey: "quizId",
  as: "quiz",
});
module.exports = Question;
