# For Rania, with all my heart

A personal love letter with an original illustrated bouquet, an envelope that opens into a letter, three notes for difficult days, and a little hand squeeze across the distance.

Plain HTML, CSS, and JavaScript. No installation, build step, account, API key, or paid service is needed. Fonts and illustrations are included locally, so the site makes no external requests.

## See it locally

Open **index.html** in a browser. Everything works directly from the folder.

For a local server, run this command from this folder, then visit **http://localhost:4173**:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

## Share it with Rania using GitHub Pages

1. Create a new **public** GitHub repository, for example `for-rania`.
2. Upload `index.html`, `styles.css`, `script.js`, `.nojekyll`, and the complete `assets` folder. Keep `index.html` at the top level of the repository. If using the included ZIP, extract it first and upload its contents, not the ZIP itself.
3. Commit the files to the `main` branch.
4. Open the repository’s **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, then click **Save**.
6. When publishing finishes, GitHub shows the link on that page. It will usually look like `https://YOUR-USERNAME.github.io/for-rania/`. Send that link to her.

The same relative asset paths work both at a domain root and inside a GitHub repository subpath. Future commits to the selected branch update the site automatically.

The original instruction file is excluded by `.gitignore`; leave it out of manual uploads too. GitHub Pages is a public link. The site asks search engines not to index it, but it does not require a password.

[GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Make it more yours

- **Words, nicknames, and the full letter:** edit `index.html`.
- **Hand-squeeze messages:** edit the `squeezes` array in `script.js`.
- **Colors and typography:** edit the variables at the top of `styles.css`.
- **Bouquet:** the original vector drawing is `assets/bouquet.svg`.

The full letter is near the bottom of `index.html`, inside `<dialog id="love-letter">`. Its sign-off is deliberately “Yours ♡” so you can add your name if you want.

## Small details

The page supports phone and desktop layouts, keyboard navigation, Escape to close the letter, focus returning to the opener, reduced-motion preferences, and printing the open letter. With JavaScript disabled, all three notes and the complete letter remain readable.

Bodoni Moda and Kalam are bundled under the SIL Open Font License. Their license files are in `assets/fonts/`.
