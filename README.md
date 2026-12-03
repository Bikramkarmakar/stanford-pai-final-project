# Falcon 9 Mission Success

An interactive dashboard I built to explore how often Falcon 9 launches reach orbit and land their boosters, using historical launch data from 2010 to 2020. It's a static React/Vite app. The data and model weights it needs are bundled with it, and both are publicly downloadable from the deployed site.

## What it does

You set a mission profile (landing target, payload mass ratio, booster reuse flight, and Block version), and the dashboard shows the estimated chance of full success, orbit only, or no orbit. Under the hood are two linked logistic regression models, one for reaching orbit and one for landing the booster, fitted on 90 missions. The intervals shown are the 5th to 95th percentile across 200 bootstrap refits.

I kept the last 18 missions out of fitting and used them as a test set, scored with Brier score and log-loss. The two-stage model did not clearly beat a simple baseline there. The dataset is small, so this is a learning project and not a launch forecast, and it shouldn't be used for launch operations.

## About the course

I built this as my final project for Probability for AI, a free, non-credit Stanford course based on CS109. It covers the probability behind modern AI: conditional probability, independence, probabilistic models, maximum likelihood, logistic regression, data splits, deep learning, and alignment.

## Course completion

I completed the course from October 12 to November 23, 2026. I attended at least six live sections, finished every assigned lesson, and earned the Final Project badge.

[Verify the certificate](https://pai.stanford.edu/pai1/certificate/cljeel)

## Deploy with GitHub Pages

A GitHub Actions workflow builds and publishes the site on every push to `main`. To turn it on, open the repository settings, go to **Pages → Build and deployment**, and set **Source** to **GitHub Actions**. The first deployment will show up in the **Actions** tab and in the Pages settings.

## Run locally

```text
npm ci
npm run dev
```

Run `node tools/check.mjs` to check the course website rules, and `npm run build` to create the production site.

Dataset references and licenses are listed in [SOURCES.md](./SOURCES.md).
