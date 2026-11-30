# Enabling automatic deploys

GitHub Pages for this repository serves the `gh-pages` branch, and `main` holds the source.

To let every push to `main` rebuild and republish the site, copy `deploy.yml` into `.github/workflows/deploy.yml` in the repository. It needs a token or browser session with the `workflow` scope, which the CLI session used for the initial push did not have.

Until then, publish by hand from a clean checkout:

```bash
npm ci
npm run build
touch dist/.nojekyll
git -C dist init -b gh-pages
git -C dist add -A
git -C dist commit -m "Publish built site"
git -C dist push -f <remote> gh-pages
```

Then request a build from the Pages settings, or push any commit to `gh-pages`.
