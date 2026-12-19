# Fake News Detector · Frontend ML Simulation

An interactive React prototype for exploring how a news-credibility interface might present classification, sentiment and source-verification results.

**Important:** the displayed model metadata, sample scores and predictions are simulated using browser-side mock data. They do not represent trained models, measured accuracy or verified fact-checking.

`React` · `JavaScript` · `Tailwind CSS` · `Create React App`

## Engineering map

| Path | Purpose |
| --- | --- |
| [`src/MLEnhancedFakeNewsDetector.jsx`](src/MLEnhancedFakeNewsDetector.jsx) | Mock model metadata, sample articles, and interactive results interface |
| [`src/App.js`](src/App.js) | React application |
| [`src/App.test.js`](src/App.test.js) | Existing frontend test scaffold |
| [`package.json`](package.json) | Dependencies and start/build/test scripts |

## Run locally

```bash
npm ci
npm start
```

Open `http://localhost:3000`. Use `npm run build` for the bundle and `npm test` for the existing frontend tests.

[Hosted demo](https://mini-project-fake-news-detector.vercel.app) is a UI demonstration, not an authoritative misinformation assessment.

## Contributing

Review the implementation before proposing changes. Keep changes scoped to mock scenarios, UI behavior, or reproducible evaluation for a future real model, include a reproducible example or validation step, and submit a pull request against the default branch. Never commit credentials or real user data.
