# Kambaz Quizzes

**CS 5610 · Web Development · Fall 2026 · Final Project**

Kambaz Quizzes adds a **Quizzes** section to Kambaz, the course's learning management system inspired by Canvas. Faculty can create, edit, preview, and publish quizzes with three question types. Students can take published quizzes, get graded automatically, and review their last attempt.

## Team

| Name | Section | GitHub | Main area |
| --- | --- | --- | --- |
| Ruchira Ravindra Karle | CS 5610 · Section __ | [@ruchirakarle](https://github.com/ruchirakarle) | Quiz list, quiz details, quiz editor (Details tab), quiz API routes |
| Ansh Sumeet Sarin | CS 5610 · Section __ | [@anshsarin13](https://github.com/anshsarin13) | Questions tab and the three question editors |
| Sudaiv Shailesh Shetty | CS 5610 · Section __ | [@SS0739800](https://github.com/SS0739800) | Project setup, server integration, taking quizzes and grading |

## Links

- **Client repository:** https://github.com/SS0739800/kambaz-quizzes-client
- **Server repository:** https://github.com/SS0739800/kambaz-quizzes-server
- **Live app (Vercel):** _add after deployment_
- **API server (Render):** _add after deployment_

## Features

### Faculty

- See all quizzes for a course, with availability (Closed, Available, or Not available until a date), due date, points, and number of questions.
- Create a quiz with **+ Quiz**, then edit it, publish or unpublish it, sort the list (by name, due date, or available date), or delete it.
- Edit quiz settings: title, rich text instructions, quiz type, assignment group, shuffle answers, time limit, multiple attempts and how many, show correct answers, access code, one question at a time, webcam required, lock questions after answering, and due, available, and until dates.
- Add, edit, and delete questions of three types: **multiple choice**, **true/false**, and **fill in the blank**. Total points update automatically.
- Preview a quiz the way students see it: answer it, see the score and which questions were wrong. Preview answers are not saved.

### Students

- See only published quizzes for the courses they are enrolled in.
- Start a quiz, answer the questions, and submit.
- See their score, with correct answers marked green and wrong answers marked red.
- Enter the access code when a quiz has one.
- Retake a quiz only if multiple attempts are allowed, up to the limit.
- Come back later to see when they took the quiz, their answers, and their score from the last attempt. Past answers cannot be changed.
- See their last score under each quiz in the quiz list.

## Tech stack

| Part | Technology |
| --- | --- |
| Client | Next.js, React, TypeScript, Tailwind CSS, Zustand, react-quill-new (rich text) |
| Server | Node.js, Express, TypeScript (tsx), express-session |
| Database | MongoDB Atlas with Mongoose |
| Hosting | Vercel (client), Render (server) |

## Project structure

### Client (quiz files)

```
app/(kambaz)/page.tsx                      Project landing page
app/(kambaz)/courses/[cid]/quizzes/
  page.tsx                                 Quiz list
  types.ts                                 Shared Quiz and Question types
  client.ts                                Quiz API calls to the server
  attemptsClient.ts                        Attempt API calls (submit, preview, last attempts)
  store.ts                                 Zustand store for quizzes
  RichTextEditor.tsx                       Rich text editor component
  [qid]/
    page.tsx                               Quiz details
    edit/
      page.tsx                             Quiz editor (Details and Questions tabs)
      Questions.tsx                        Questions tab
      components/                          Multiple choice, true/false, and fill in the blank editors
```

### Server (quiz files)

```
index.ts                                   Registers all routes
Kambaz/Quizzes/
  dao.ts                                   Quiz database functions
  routes.ts                                Quiz API routes
Kambaz/Attempts/
  dao.ts                                   Attempt database functions
  routes.ts                                Attempt API routes
  grade.ts                                 Grades a quiz from a set of answers
```

## API routes

| Method | URL | Description | Who can use it |
| --- | --- | --- | --- |
| GET | `/api/courses/:courseId/quizzes` | List a course's quizzes (students get published ones only) | Everyone |
| POST | `/api/courses/:courseId/quizzes` | Create a quiz with default settings | Faculty |
| GET | `/api/quizzes/:quizId` | Get one quiz with its questions | Everyone |
| PUT | `/api/quizzes/:quizId` | Update a quiz's settings, questions, or published status | Faculty |
| DELETE | `/api/quizzes/:quizId` | Delete a quiz | Faculty |
| GET | `/api/quizzes/:quizId/attempts` | The signed-in user's attempts for a quiz (the last one is the latest) | Signed-in users |
| POST | `/api/quizzes/:quizId/attempts` | Submit answers; the server checks the access code and attempt limit, grades, and saves | Signed-in users |
| POST | `/api/quizzes/:quizId/preview` | Grade a faculty preview without saving it | Faculty |

## Running locally

You need Node.js and npm. Clone both repositories into the same folder.

### 1. Server

```bash
cd kambaz-quizzes-server
npm install
```

Create a `.env` file in the server folder:

```
SERVER_ENV=development
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:4000
SESSION_SECRET=<any secret phrase>
DATABASE_CONNECTION_STRING=<MongoDB Atlas connection string, on one line>
```

Ask a teammate for the team's connection string, and never commit it. The team database already has data loaded, so don't run any seed script.

Start it:

```bash
npm run dev
```

The server runs at http://localhost:4000.

### 2. Client

In a second terminal:

```bash
cd kambaz-quizzes-client
npm install
```

Create a `.env.local` file in the client folder:

```
NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000
```

Start it:

```bash
npm run dev
```

Open http://localhost:3000. Sign in as a faculty user (for example `iron_man`) or sign up as a new faculty or student user.

### Troubleshooting

- **Requests go to `/undefined/api/...`:** the client isn't reading `.env.local`. Make sure the file is directly inside the client folder, then restart `npm run dev`.
- **`EADDRINUSE: address already in use :::4000`:** another server is already running. Stop it with Ctrl + C, or on Windows run `netstat -ano | findstr :4000` and `taskkill /PID <number> /F`.
- **"Cannot find module" after pulling:** run `npm install` again, since a teammate may have added a package.
- **Server can't connect to the database:** check that `DATABASE_CONNECTION_STRING` in `.env` is complete and on one line.

## How we work with Git

Each person works on their own branch and merges into `main` through a pull request.

```bash
git checkout main
git pull
git checkout <your-branch>
git merge main
```

Never commit `.env` or `.env.local` files.

## Notes

- All data, including quizzes and attempts, is saved in MongoDB, so nothing is lost when the server restarts.
- Fill in the blank answers are compared ignoring capital letters and extra spaces.
- Quiz instructions and question text are saved as HTML from the rich text editor.
