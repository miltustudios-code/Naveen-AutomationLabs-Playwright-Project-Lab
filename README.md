# Naveen AutomationLabs · Playwright Project Lab

GitHub Pages export of published site version 3, prepared 3 December 2026.
Concept demo by Miltu Studios for Naveen’s review; not an endorsed course or certification service.

## Publish on GitHub Pages — no build required

1. Extract this ZIP on your computer.
2. Create a public repository (suggested name: `Naveen-Playwright-Lab`).
3. Open **Add file → Upload files**. Open the extracted folder and upload everything **inside** it, including the `downloads`, `evidence` and `tools` folders. `index.html` must be at the repository root. Do not upload just the ZIP or put the enclosing folder at the root.
4. Commit the uploaded files to `main`.
5. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and **Save**.
6. Wait for the Pages deployment to complete and use the URL GitHub provides. Usually: `https://YOUR-USERNAME.github.io/Naveen-Playwright-Lab/`.

Include `.nojekyll` if your file picker shows it. There are no Jekyll-specific filenames in the site, so a browser upload that omits this empty file still works. `package.json` does not require a GitHub Actions build.

## Included

- Complete interactive site, learning map, six mission briefs, working checkout investigation, editable test, hints, local evidence review, instructor preview and build proposal.
- `downloads/naveen-checkout-lab.zip`: runnable Node + Playwright exercise, including its own HTTP server, reference solution, checker and CI example.
- `downloads/execution-evidence.zip`: previously recorded execution artifacts and source.
- `evidence/`: genuine recorded starter/reference runs and reportingLabs reports.
- `tools/trace/`: bundled Playwright Trace Viewer.
- `order-engine.mjs`: shared response logic used by this static browser preview.

## GitHub Pages behavior

GitHub Pages hosts static files and does not run the original `/api/orders` server endpoint. This export calls the same scenario engine in the browser, including normal, delayed, wrong-total and service-error responses. Those browser responses are simulations, not network HTTP requests or verified assessment results. The interface labels this distinction.

The downloadable exercise is unchanged and runs real HTTP requests against its included Node server. Its deliberate starter failure is part of the exercise. Recorded reports and traces remain recorded evidence, not the current visitor’s results. Five of the six missions are proposed briefs; the checkout mission is the implemented exercise.

Notes, code, diagnoses and imported evidence persist in local browser storage. There are no central learner accounts, cohort database, authenticated instructor records or hosted code execution. All assets and links support repository subpaths. External teaching links and Google Fonts need internet access; system fonts are the fallback.

## Preview or check locally

Use Node.js 22+ for the optional engine checks:

```sh
npm run check
```

To serve the website without installation:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/`. Use a local server rather than opening `index.html` directly, because modules and downloadable project JSON use browser HTTP access.

For the real Playwright exercise, extract `downloads/naveen-checkout-lab.zip` and follow its own README. It requires Node.js, npm dependencies and a Playwright browser installation.

## Provenance and notices

Original hosted demo: https://naveen-playwright-project-lab.samirchief99.chatgpt.site/
Published source commit: b0b670b95039ff6aa3c7f9a79a5da8be45c5bc7e

This export changes hosting paths and the browser preview’s service adapter; it preserves the downloadable local exercise and original recorded artifacts. Playwright licence and notice files are included. reportingLabs attribution is retained in its reports and downloadable exercise. Naveen’s paid content is not copied; public resources are linked.
