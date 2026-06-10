# RoleMatch Studio

RoleMatch Studio is a deployable career recommendation website built for a resume portfolio. It matches a user's interests, strengths, education stage, and work preferences to recommended career paths, then explains the result with match scores and a learning roadmap.

## Features

- Interactive career profile with interests, skill sliders, education stage, and work environment.
- Explainable recommendation engine with weighted scoring.
- Career cards with match percentages, role summaries, and skill tags.
- Skill-shape radar visualization.
- Dynamic roadmap for the top career match.
- Downloadable career plan.
- Local profile persistence with `localStorage`.
- Dependency-free static deployment.

## Run Locally

Open `index.html` directly in a browser, or run:

```bash
npm start
```

The local server runs at `http://localhost:4173` unless a `PORT` environment variable is provided.

## Test

```bash
npm test
```

## Deploy

This is a static site. Deploy the repository root to:

- Netlify: drag the folder into Netlify Drop or connect the repo.
- Vercel: import the repo and keep the default static settings.
- GitHub Pages: publish from the root branch folder.

No build step is required. If a host asks for a build command, use:

```bash
npm run build
```

Use `.` as the publish directory.

## Resume Description

Built a responsive career recommendation web app using HTML, CSS, and JavaScript. Implemented a client-side weighted scoring engine, interactive profile controls, radar visualization, explainable career matches, local persistence, and downloadable action plans. Prepared the project for static deployment on Netlify, Vercel, or GitHub Pages.
