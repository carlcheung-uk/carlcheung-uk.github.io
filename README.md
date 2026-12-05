# Carl Cheung

**[Visit the site](https://carlcheung-uk.github.io/)**: personal website of Carl Cheung.

Static HTML, CSS, and JavaScript. It is served from the domain root. There is no app build and no tracker.

## Add LinkedIn

Open `js/main.js` and set the profile URL:

```js
const LINKEDIN_URL = "#";
```

Replace `#` with the full LinkedIn URL. The contact button will open it in a new tab. If the value is `#` or empty, the LinkedIn button is hidden.

## Preview locally

From this folder, start a simple static file server and open the site in your browser.

## Publish on GitHub Pages

1. Push this folder to the `main` branch of `carlcheung-uk/carlcheung-uk.github.io`.
2. In the repository settings, set Pages to deploy with GitHub Actions.
3. The workflow `.github/workflows/pages.yml` copies the site files and deploys them to the site root.

`.nojekyll` is included so a branch deploy also serves the files as they are.
