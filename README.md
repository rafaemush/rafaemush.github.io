# rafaemush.github.io

The portfolio site of S.A. Rafae Musharraf: Claude Code and AI-built systems made safe to run in production.

It is plain static HTML and CSS. There is no build step, no framework, no external font and no CDN. It works offline.

## What is here

| File | Purpose |
|---|---|
| `index.html` | Home: lanes, offers, metrics, case study list, how I work, open source, hire. Holds the JSON-LD. |
| `case-studies/*.html` | Seven case studies: problem, what was done, measured result, status, stack. |
| `config.js` | Site settings. The Upwork profile URL lives here. |
| `site.js` | Reads `config.js` and shows or hides the hire buttons. Nothing else. |
| `site.css` | All styles. System font stack. |
| `llms.txt` | Plain text summary for language models. |
| `robots.txt`, `sitemap.xml`, `404.html`, `favicon.svg` | The usual extras. |

## Set the Upwork link

Open `config.js` and paste the profile URL between the quotes:

```js
window.SITE = { upwork: "https://www.upwork.com/freelancers/~your-profile-id" };
```

While the value is empty, every "Hire me on Upwork" button stays hidden and the page shows "Upwork profile link coming soon". Only `https://www.upwork.com/...` URLs are accepted.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/. Opening `index.html` directly from disk also works, except the 404 page, which uses root paths.

## Rules for edits

- Every number on the site must trace to a measured result. Status lines stay with every project mention.
- Client work stays anonymized.
- Run the publish check before every push.
