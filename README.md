# Kambaz Quizzes

CS 5610 Web Development · Fall 2026 · Section 02 · Final Project

For our final project we added a Quizzes section to Kambaz, the Canvas-style learning management system we built in the labs. Faculty can make quizzes with multiple choice, true/false, and fill in the blank questions, preview them, and publish them. Students take the published quizzes, get graded as soon as they submit, and can look back at their last attempt.

## Team

All three of us are in Section 02.

| Name | GitHub | What they worked on |
| --- | --- | --- |
| Ruchira Ravindra Karle | [@ruchirakarle](https://github.com/ruchirakarle) | Quiz list, quiz details page, quiz editor (Details tab), quiz routes on the server |
| Ansh Sumeet Sarin | [@anshsarin13](https://github.com/anshsarin13) | Questions tab and the three question editors |
| Sudaiv Shailesh Shetty | [@SS0739800](https://github.com/SS0739800) | Repo and server setup, MongoDB, taking quizzes, grading, attempts |

## Links

- Client repo: https://github.com/SS0739800/kambaz-quizzes-client
- Server repo: https://github.com/SS0739800/kambaz-quizzes-server
- Live app (Vercel): https://kambaz-quizzes-client-xi.vercel.app
- Design and user document: [DESIGN.md](DESIGN.md)
- API (Render): https://kambaz-quizzes-server-zxtu.onrender.com (free tier, first request can take about 50 seconds to wake up)

## What it does

### As faculty

- The quiz list shows every quiz in the course with whether it's Closed, Available, or Not available until a certain date, plus the due date, points, and number of questions.
- **+ Quiz** makes a new quiz and opens the editor. From the list you can also publish or unpublish a quiz, sort by name, due date, or available date, and delete quizzes.
- The editor has all the settings from the requirements: title, instructions (rich text), quiz type, assignment group, shuffle answers, time limit, multiple attempts and how many, show correct answers, access code, one question at a time, webcam required, lock questions after answering, and the due, available, and until dates.
- On the Questions tab you can add, edit, and delete multiple choice, true/false, and fill in the blank questions. The total points update as you go.
- Preview lets you take the quiz the way a student would and see your score and what you got wrong. Preview answers aren't saved.

### As a student

- You only see published quizzes, and only for courses you're enrolled in.
- If a quiz has an access code, you need to enter it before starting.
- After you submit, you see your score, with right answers in green and wrong ones in red.
- You can retake a quiz only if it allows multiple attempts, and only up to the limit.
- When you come back later, you can see when you took the quiz, what you answered, and your score from your last attempt. You can't change answers you already submitted.
- Your last score also shows under each quiz in the list.

## Built with

| Part | What we used |
| --- | --- |
| Client | Next.js, React, TypeScript, Tailwind CSS, Zustand, react-quill-new for rich text |
| Server | Node.js, Express, TypeScript (run with tsx), express-session |
| Database | MongoDB Atlas with Mongoose |
| Hosting | Vercel for the client, Render for the server |

## Where things are

### Client

```
app/(kambaz)/page.tsx                      landing page with our names and links
app/(kambaz)/courses/[cid]/quizzes/
  page.tsx                                 quiz list
  types.ts                                 Quiz and Question types we all share
  client.ts                                quiz calls to the server
  attemptsClient.ts                        attempt calls (submit, preview, past attempts)
  store.ts                                 Zustand store for quizzes
  RichTextEditor.tsx                       rich text editor
  [qid]/
    page.tsx                               quiz details
    edit/
      page.tsx                             quiz editor (Details and Questions tabs)
      Questions.tsx                        Questions tab
      components/                          the three question editors
```

### Server

```
index.ts                                   registers all the routes
Kambaz/Quizzes/
  dao.ts                                   quiz database calls
  routes.ts                                quiz endpoints
Kambaz/Attempts/
  dao.ts                                   attempt database calls
  routes.ts                                attempt endpoints
  grade.ts                                 grades a set of answers
```

## API

| Method | Route | What it does | Who |
| --- | --- | --- | --- |
| GET | `/api/courses/:courseId/quizzes` | quizzes for a course (students only get published ones) | everyone |
| POST | `/api/courses/:courseId/quizzes` | new quiz with default settings | faculty |
| GET | `/api/quizzes/:quizId` | one quiz with its questions | everyone |
| PUT | `/api/quizzes/:quizId` | save settings, questions, or published status | faculty |
| DELETE | `/api/quizzes/:quizId` | delete a quiz | faculty |
| GET | `/api/quizzes/:quizId/attempts` | your attempts for a quiz, latest last | signed in |
| POST | `/api/quizzes/:quizId/attempts` | submit answers; checks the access code and attempts left, then grades and saves | signed in |
| POST | `/api/quizzes/:quizId/preview` | grade a preview without saving it | faculty |

## Running it locally

You'll need Node.js. Clone both repos into the same folder.

### Server

```bash
cd kambaz-quizzes-server
npm install
```

Make a `.env` file in the server folder:

```
SERVER_ENV=development
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:4000
SESSION_SECRET=pick-any-secret
DATABASE_CONNECTION_STRING=<ask the team for this>
```

Keep the connection string on one line and don't commit it. Our shared database already has the starter data, so there's no need to run a seed.

```bash
npm run dev
```

The server runs on http://localhost:4000.

### Client

In a second terminal:

```bash
cd kambaz-quizzes-client
npm install
```

Make a `.env.local` file in the client folder:

```
NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000
```

```bash
npm run dev
```

Then go to http://localhost:3000. You can sign in as `iron_man` / `stark123` for the faculty side, or sign up a new account as a student.

### If something goes wrong

These are the ones we actually ran into:

- **Requests going to `/undefined/api/...`**: Next isn't reading `.env.local`. It needs to be in the main client folder, not inside `app`. Restart `npm run dev` after adding it.
- **`EADDRINUSE: address already in use :::4000`**: another copy of the server is still running, often in an old terminal. On Windows, `netstat -ano | findstr :4000` shows the process ID, and `taskkill /PID <id> /F` stops it.
- **"Cannot find module" after pulling**: someone added a package. Run `npm install` again.
- **Server can't reach the database**: the connection string probably got cut off or split across lines.

## How we used Git

Everyone worked on their own branch and merged into `main` with pull requests. Before starting work, we pulled the latest `main` into our branch:

```bash
git checkout main
git pull
git checkout <your-branch>
git merge main
```

`.env` and `.env.local` stay out of Git.

## A few notes

- Quizzes and attempts are saved in MongoDB, so nothing is lost when the server restarts.
- Fill in the blank answers ignore capital letters and extra spaces.
- Instructions and question text are saved as HTML from the rich text editor.
