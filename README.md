# Tran Hai Dang: personal site

My personal website: plain HTML + CSS + a little JS, with no build step.

```
index.html   ← all content (sections A–F)
style.css    ← palette & fonts are variables at the top
script.js    ← dark mode + problem-set nav highlight
assets/      ← favicon, résumé PDF
```

## Update it

- **New contest result:** copy a `<tr>` in the Competitions table. Use the verdict classes `gold`, `silver`, `bronze`, `plain`.
- **New project / job:** copy an `<article class="project">` or a timeline `<li class="item">`.
- **New résumé:** replace `assets/Tran_Hai_Dang_Resume.pdf` and keep the same filename.
- **Changed `style.css` or `script.js`?** Bump the `?v=` date on their links in `index.html` so visitors don't get a stale cached copy.

## Preview

```powershell
python -m http.server 8080
```

Then open http://localhost:8080.

## Publish on GitHub Pages

1. Create a repo named `danglayloi1.github.io`.
2. From this `website` folder (not the parent MyResume folder):
   ```powershell
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/danglayloi1/danglayloi1.github.io.git
   git push -u origin main
   ```
3. On GitHub, open Settings → Pages and set the source to `main` / root. The site goes live at https://danglayloi1.github.io/.
