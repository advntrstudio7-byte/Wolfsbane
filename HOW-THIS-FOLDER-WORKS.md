# Technovrid Project Folder — How It's Organized

---

## What's in this folder

```
Technovrid/
│
├── wolfsbane-next/          ← ✅ ACTIVE PROJECT — this is your live website source
│   │                           Push this to GitHub to update the live site
│   ├── app/                 ← Next.js pages (edit these to change the website)
│   ├── public/assets/       ← Images used on the website
│   ├── docs/
│   │   └── admin-design.html  ← Admin dashboard design (open in browser to preview)
│   ├── .github/workflows/   ← GitHub auto-deploy (don't touch)
│   └── README.md            ← Full project guide (read this!)
│
├── wolfsbane/               ← 📦 ARCHIVE — old static HTML prototype (not live)
│   ├── Wolfsbane.html       ← Original HTML mockup
│   ├── assets/              ← Old images
│   └── uploads/             ← Old uploaded images
│
└── HOW-THIS-FOLDER-WORKS.md  ← This file
```

---

## Simple Rules

| Question | Answer |
|----------|--------|
| "I want to edit the website" | Open `wolfsbane-next/app/` |
| "I want to see how it looks locally" | Run `npm run dev` inside `wolfsbane-next/` |
| "I want to publish my changes" | `git add . → git commit → git push` inside `wolfsbane-next/` |
| "Where is the live site?" | https://advntrstudio7-byte.github.io/Wolfsbane/ |
| "Where is the admin design?" | `wolfsbane-next/docs/admin-design.html` — open in browser |
| "What is the wolfsbane/ folder?" | Old prototype — safe to ignore |

---

## GitHub Setup (one-time, run inside wolfsbane-next/)

```bash
cd wolfsbane-next

git init
git remote add origin https://github.com/advntrstudio7-byte/Wolfsbane.git
git branch -M main
git add .
git commit -m "sync local project to GitHub"
git push -u origin main
```

After this, every `git push origin main` auto-deploys the site.

---

## Daily Workflow (after setup)

```bash
cd wolfsbane-next

# 1. Make your edits in app/ or public/

# 2. Preview locally
npm run dev

# 3. When happy, publish:
git add .
git commit -m "updated suppliers page"
git push origin main
# → Site updates live in ~2 minutes
```
