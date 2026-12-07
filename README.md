# Бағдар · Ақпараттық жүйелер

[Live demo](https://bagdar-learning-demo.qz-lab.workers.dev/) · Kazakh-language information systems learning platform.

Choose **Студент**, **Оқытушы**, or **Әкімші**, then select **Кіру**. The role buttons load demo credentials. No account registration is needed: a browser-specific guest session keeps one visitor's work separate from another's.

- Eight lessons and 16 study points. Each point links to a video, an encyclopedia entry, and a book chapter or official guide.
- Lesson progress, graded multiple-choice questions, and attempt history.
- One C++ practice exercise: edit a function, run tests, submit a solution, and receive teacher feedback. This is a restricted teaching evaluator, not a general-purpose compiler.
- Teacher assignments and review. The administrator view only shows aggregate demo metrics.

## Run locally

Requires Node.js 22.13 or newer.

```sh
npm test
npm run dev
```

Open `http://127.0.0.1:5173`. Local development uses SQLite. The hosted demo uses Cloudflare Workers and D1.

## Deploy a separate demo

```sh
npx wrangler login
npm run deploy
```

The script builds a Worker, creates or reuses the `bagdar-learning-demo` D1 database in your own account, applies migrations, and deploys to a `workers.dev` URL. A new database contains only the schema, not anyone else's data. Only use fictional data in this demo.

Курстарға жүйені жобалау, деректер қоры, веб, API, тестілеу және рұқсаттар кіреді. Бұл оқу демонстрациясы, университеттің ресми платформасы емес.
