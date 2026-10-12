# myportfolio
# Sindhu's Portfolio (React + Vite)

## Run
    npm install
    npm run dev        # local preview
    npm run build      # outputs /dist

## Edit
- All text, projects, links and skills: `src/data.js`
- Colours, fonts, spacing: top of `src/styles.css` (CSS variables)
- Photo: `public/img/img.jpg` (see IMAGE.txt); resume: `public/resume.pdf`
- Add a project: copy an object in `projects`, set `status` to `completed` or `ongoing`

## Deploy
Vercel or Netlify: import the repo, build command `npm run build`, output `dist`.
GitHub Pages: set `base: '/repo-name/'` in `vite.config.js`.
