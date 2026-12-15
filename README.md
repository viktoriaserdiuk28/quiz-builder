# Quiz Builder

## Technologies

- JavaScript
- React
- Node.js
- Express.js
- Sequelize ORM
- SQLite
- HTML5
- CSS3

## Features

- Create quizzes with a title
- Add multiple questions to a quiz
- Support Boolean and Input question types
- View all created quizzes
- View quiz details and questions
- Delete quizzes

## Installation

1. Clone the repository:
   `git clone https://github.com/viktoriaserdiuk28/quiz-builder.git`

2. Navigate to the project directory:
   `cd quiz-builder`

3. Install dependencies:

- Backend:
  - `cd backend`
  - `npm install`
- Frontend:
  - `cd ../frontend`
  - `npm install`

4. Start the project in separate terminals:

- Backend:
  - `cd quiz-builder/backend`
  - `npm run dev`
- Frontend:
  - `cd quiz-builder/frontend`
  - `npm run dev`

## Database Setup

The project uses SQLite with Sequelize ORM. The database file (db.sqlite) is included in the repository, so no additional database setup is required.

## Creating a Sample Quiz

1. Start both the backend and frontend.
2. Navigate to the quiz creation page.
3. Enter a quiz title.
4. Add at least one question.
5. Select a question type (Boolean or Input).
6. Enter the correct answer.
7. Submit the form to create the quiz.
8. Navigate to the quizzes page to view your new quiz.
