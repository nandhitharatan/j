# My Java Lab

A small personal study website for the supplied OOPS Using Java lab manual. It includes all 10 experiments, a separate page for every manual program, line-by-line learning comments, a Hide Code / Show Code study control, and a local Java compiler/runner.

## Start it

1. Make sure a JDK is installed and both javac and java work in PowerShell.
2. Open PowerShell in this folder.
3. Run: npm start
4. Open http://127.0.0.1:3000.

The compiler runs only on 127.0.0.1, uses temporary files, and stops compilation after 10 seconds and running programs after 6 seconds. Some manual examples are intentionally preserved as printed, including examples that produce compiler errors because of issues in the original manual.

## Share with friends on GitHub Pages (free static study site)

This repository includes a GitHub Pages workflow. It deploys the pages from public/ and automatically disables Compile and Run, because GitHub Pages cannot run Java server-side code.

1. Create a new GitHub repository for this project and push this folder to its main branch.
2. In GitHub, open Settings, then Pages.
3. Under Build and deployment, set Source to GitHub Actions.
4. Push to main. The Deploy static site to GitHub Pages workflow will publish the site.

The deployed URL will be https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/.

## Optional Vercel deployment with online Java execution

Vercel can use api/run.js with Judge0 for online Java compilation. See .env.example for the required private environment variables. Do not publish the API key in GitHub.
