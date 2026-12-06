# Kambaz Quizzes (client)

Final project for CS 5610 Web Development, Fall 2026, Section 02.

We picked the Kambaz Quizzes option, so this repo is our Kambaz app from the labs with a Quizzes section added to each course. It works a lot like Quizzes in Canvas. Faculty build quizzes with multiple choice, true/false, and fill in the blank questions, and students take them and get graded right away.

The server code is in a separate repo: [kambaz-quizzes-server](https://github.com/SS0739800/kambaz-quizzes-server)

Live app: _coming soon_
API: _coming soon_

## Team

- Ruchira Ravindra Karle ([@ruchirakarle](https://github.com/ruchirakarle)) – quiz list, quiz details page, quiz editor (Details tab), quiz routes on the server
- Ansh Sumeet Sarin ([@anshsarin13](https://github.com/anshsarin13)) – Questions tab and the three question editors
- Sudaiv Shailesh Shetty ([@SS0739800](https://github.com/SS0739800)) – repo and server setup, MongoDB, taking quizzes, grading, attempts

All three of us are in Section 02.

## What you can do

If you sign in as **faculty**, you can:

- add a quiz with + Quiz and fill in its settings (time limit, attempts, access code, dates, and the rest)
- write the instructions and questions with a rich text editor
- publish or unpublish a quiz, sort the list, or delete a quiz
- preview a quiz to see what students see. Preview answers get graded but aren't saved.

If you sign in as a **student**, you can:

- enroll in a course and see its published quizzes
- take a quiz (with the access code, if it has one) and see your score right after, with right answers in green and wrong ones in red
- retake it if the quiz allows more than one attempt
- come back later and see your last attempt and score. You can't change answers you already submitted.

## Running it locally

You'll need Node.js. Clone this repo and the server repo into the same folder, then start the server first (its README has the steps).

Then in this folder:

```bash
npm install
```

Make a `.env.local` file next to `package.json` with:

```
NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000
```

and start it:

```bash
npm run dev
```

The app is at http://localhost:3000. You can sign in as `iron_man` / `stark123` to try the faculty side, or sign up a new account and pick Student.

## Where the quiz code is

Everything for quizzes is under `app/(kambaz)/courses/[cid]/quizzes/`:

- `page.tsx` – the quiz list
- `[qid]/page.tsx` – quiz details
- `[qid]/edit/page.tsx` – the editor, with `Questions.tsx` and the question editors in `components/`
- `client.ts` and `attemptsClient.ts` – calls to the server
- `store.ts` – Zustand store
- `types.ts` – the Quiz and Question types we all share

The landing page with our names and links is `app/(kambaz)/page.tsx`.

## Things that tripped us up

- If sign-in requests go to `/undefined/api/...`, Next isn't picking up `.env.local`. Make sure it's in the main client folder (not inside `app`) and restart `npm run dev`.
- After pulling someone else's changes, run `npm install` again. We hit a "Cannot find module" error from a package one of us had added.

## Built with

Next.js, React, TypeScript, Tailwind, Zustand, react-quill-new, and on the server side Node, Express, and MongoDB.
