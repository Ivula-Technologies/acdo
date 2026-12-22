# Original acdo-ke.org site

Copied from the live server's `public_html` on 22 Dec 2026.

- `src/` - original React source, recovered from the source maps deployed with the site
- `public/` - original full-resolution photos
- `build/` - the compiled files as deployed (photos are in `public/`)

`package.json` and `public/index.html` were not on the server; they are reconstructed.
Library versions other than React are best guesses.

    npm install --legacy-peer-deps
    npm start

Known bug on the live site: `Testimonials.jsx` asks for `/images/john.jpg`, but the file
is `John.jpg`, so that photo fails on a case-sensitive server.
