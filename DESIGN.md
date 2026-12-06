# Kambaz Quizzes: Design and User Guide

CS 5610 Web Development · Fall 2026 · Section 02 · Final Project

Team: Ruchira Ravindra Karle (@ruchirakarle), Ansh Sumeet Sarin (@anshsarin13), Sudaiv Shailesh Shetty (@SS0739800)

- Live app: https://kambaz-quizzes-client-xi.vercel.app
- API: https://kambaz-quizzes-server-zxtu.onrender.com
- Client repo: https://github.com/SS0739800/kambaz-quizzes-client
- Server repo: https://github.com/SS0739800/kambaz-quizzes-server

## 1. Goals

Kambaz is the Canvas-style learning management system we built in the course labs. Our project adds a Quizzes section to it. We wanted two things:

1. Faculty can build a quiz from start to finish: set it up, add questions, preview it, and publish it.
2. Students can take a published quiz, get graded right away, and look back at their last attempt.

We cover three question types (multiple choice, true/false, and fill in the blank) and two roles (faculty and student), as the requirements ask. We did not add an AI feature. We chose to spend the time on getting the required flows correct and tested.

## 2. Architecture

```
Browser
  Next.js client on Vercel (React, TypeScript, Tailwind, Zustand)
        |
        |  HTTPS, axios with cookies (withCredentials)
        v
  Express server on Render (Node, TypeScript, express-session)
        |
        |  Mongoose
        v
  MongoDB Atlas
```

**Client.** A Next.js App Router app. Quiz screens live under `courses/[cid]/quizzes`. A Zustand store holds the quizzes for the current course so the list, details page, and editor all see the same data. Plain `client.ts` files wrap the HTTP calls so components never build URLs by hand.

**Server.** An Express app with one routes file per area (users, courses, modules, assignments, enrollments, quizzes, attempts). Each area also has a schema, a model, and a DAO, so routes never touch Mongoose directly.

**Database.** MongoDB Atlas. Questions are stored inside the quiz document, because a question never exists outside its quiz and they are always loaded together. Attempts are their own collection, one document per submission, holding the student, the quiz, the answers, the score, and the time.

**Sessions.** Sign-in uses `express-session`. The client and server are on different sites, so the session cookie is set with `sameSite: none` and `secure`, and the server allows exactly one origin (the Vercel URL, from the `CLIENT_URL` environment variable) with credentials.

## 3. Design decisions

- **Grading happens on the server.** The client sends the student's answers and the server compares them with the stored correct answers. This means a student cannot see the right answers in the browser before submitting, and nobody can post a fake score.
- **Roles are checked on the server, not just hidden in the UI.** Creating, editing, deleting, and previewing quizzes return 403 for anyone who is not faculty. Taking a quiz needs a signed-in user (401 otherwise).
- **Attempt rules are enforced by the server.** Wrong access codes and attempts beyond the allowed limit are rejected with 403.
- **Preview is separate from attempts.** Faculty preview uses its own endpoint that grades but saves nothing, so a preview never shows up as a student attempt.
- **Students only see published quizzes** in courses they are enrolled in.
- **Fill in the blank accepts several answers.** A question stores a list of possible answers, and matching ignores extra spaces and letter case.
- **One shared set of types.** `types.ts` on the client and the Mongoose schema on the server use the same field names, so the three of us could work in parallel without breaking each other's screens.
- **Team split.** Ruchira built the quiz list, details page, and Details editor. Ansh built the Questions tab and the three question editors. Sudaiv set up the repos and server, MongoDB, taking quizzes, grading, and attempts.

## 4. User guide

### Sign in

Open the live app and go to **Account > Sign in**. Use an account that is enrolled in a course. Faculty accounts see the editing controls; student accounts do not.

### Faculty

1. Open a course, then **Quizzes**. The list shows each quiz with its availability (Closed, Available, or Not available until a date), due date, points, and number of questions.
2. Click **+ Quiz** to create a quiz. The editor opens.
3. On the **Details** tab, set the title, instructions (rich text), quiz type, assignment group, and options: shuffle answers, time limit, multiple attempts and how many, show correct answers, access code, one question at a time, webcam required, lock questions after answering, and the due, available, and until dates. Save.
4. On the **Questions** tab, add multiple choice, true/false, or fill in the blank questions. Set the points and the correct answer. Total points update as you go. You can edit or delete any question.
5. Click **Preview** to take the quiz as a student would. You see your score and what you got wrong. Nothing is saved.
6. Back on the list, use the publish toggle to make the quiz visible to students (or hide it again). You can sort by name, due date, or available date, and delete quizzes from the menu.

### Student

1. Open a course, then **Quizzes**. You only see published quizzes.
2. Click a quiz, then **Start Quiz**. If it has an access code, enter it first.
3. Answer the questions and submit. You see your score right away, with correct answers in green and wrong ones in red.
4. You can retake a quiz only if it allows multiple attempts, and only up to the limit.
5. When you come back later, the quiz page shows when you last took it, what you answered, and your score. Submitted answers cannot be changed. Your last score also shows in the quiz list.

## 5. Running it locally

Both repos have a README and an `.env.example`. In short: run the server (`npm install`, copy `.env.example` to `.env`, set `DATABASE_CONNECTION_STRING`, `npm run dev`), then the client (`npm install`, set `NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000`, `npm run dev`).

## 6. Known limits

- The Render server is on the free tier and sleeps when idle, so the first request after a quiet period can take about 50 seconds.
- Dates are stored as plain strings and shown in the browser's time zone, so a date can look one day off in some time zones.
