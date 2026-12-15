const { DataTypes } = require("sequelize");
const sequelize = require("../src/db");
const Quiz = sequelize.define(
  "Quiz",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "quizzes",
    timestamps: false,
  },
);

module.exports = Quiz;
