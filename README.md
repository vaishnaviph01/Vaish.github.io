# Vaishnavi HP — Portfolio

A static all-black portfolio site (HTML, CSS, JavaScript). No build step. Hosted free with GitHub Pages.

## Files (all in the main folder)

- `index.html`, `style.css`, `script.js` — the website
- `profile.jpg` — your photo
- `Vaishnavi_HP_Resume.pdf` — your resume (used by the Resume buttons)

## Add your GitHub and LinkedIn

Open `script.js` and fill in the `CONFIG` block at the top:

```
github: "https://github.com/your-username",
linkedin: "https://www.linkedin.com/in/your-id",
```

Links left empty are hidden automatically.

## Add project GitHub links

In `script.js`, each project in the `PROJECTS` list has a `github` field. Paste the repo link there and a GitHub button appears on that card.

## Publish

Upload all files to a repo named `your-username.github.io`, then go to Settings → Pages and choose Deploy from a branch, `main`, `/ (root)`.
