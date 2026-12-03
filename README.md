# Falcon 9 Mission Success

A static React/Vite dashboard for exploring historical Falcon 9 launch and
booster-landing outcomes. The app includes the data and model weights it needs
to run; both are publicly downloadable from the deployed site.

## About the course

Probability for AI is a free, non-credit course based on Stanford's CS109. It
covers probability concepts used in modern AI, including conditional
probability, independence, probabilistic models, maximum likelihood,
logistic regression, data splits, deep learning, and alignment.

## Course completion

Bikram Karmakar completed the course requirements from October 12 to November
23, 2026, and earned the Final Project badge. The certificate confirms
attendance at at least six live sections and completion of every assigned
lesson. This course does not carry Stanford academic credit.

[Verify the certificate](https://pai.stanford.edu/pai1/certificate/cljeel)

## Deploy with GitHub Pages

The GitHub Actions workflow builds and publishes the site on every push to
`main`. In the repository settings, choose **Pages → Build and deployment →
Source: GitHub Actions**. The first deployment will appear in the **Actions**
tab and the Pages settings.

## Run locally

```text
npm ci
npm run dev
```

Run `node tools/check.mjs` to check the course website rules, and `npm run
build` to create the production site.

Dataset references and licenses are listed in [SOURCES.md](./SOURCES.md).
