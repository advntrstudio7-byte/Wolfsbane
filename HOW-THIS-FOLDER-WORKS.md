# Technovrid Project Folder — How It's Organized

---

## What's in this folder

```
Technovrid/
│
├── wolfsbane-copy/project/   ← ✅ ACTIVE PROJECT — this is the live website source
│   │                            Push to GitHub (main branch) to update the live site
│   ├── index.html            ← Entry point
│   ├── wolfsbane.jsx          ← Main site component (edit this to change the website)
│   ├── assets/                ← Images, videos, fonts used on the website
│   ├── uploads/                ← Supplier/product images referenced by the site
│   └── why-choose-us.html      ← Standalone "Why Choose Us" page
│
├── wolfsbane-admin-design.html  ← Admin dashboard design mockup (open in browser to preview, not part of the live site)
│
├── assets/                   ← 📦 OLD PROTOTYPE IMAGES — not used by the live site, kept for reference
│
├── Source-Materials/          ← 📁 RAW INPUT — briefs, exhibition photos, supplier product photos
│                                 (docx briefs, ISO logos, exhibition assets, FAST-ACT source files)
│
├── Video/                    ← 🎬 RAW VIDEO — After Effects project files and source clips
│                                 used to produce the videos already deployed in wolfsbane-copy/project/assets/
│
├── vercel.json                ← Deployment routing: rewrites "/" to wolfsbane-copy/project/index.html
│
└── HOW-THIS-FOLDER-WORKS.md   ← This file
```

---

## Simple Rules

| Question | Answer |
|----------|--------|
| "I want to edit the website" | Open `wolfsbane-copy/project/wolfsbane.jsx` (and `index.html`) |
| "I want to see how it looks locally" | Serve `wolfsbane-copy/project/` as a static site and open `index.html` |
| "I want to publish my changes" | `git add . → git commit → git push` from the repo root |
| "Where is the live site?" | Deployed via Vercel — routing defined in root `vercel.json` |
| "Where is the admin design?" | `wolfsbane-admin-design.html` — open in browser (design reference only, not wired to the live site) |
| "What is the root `assets/` folder?" | Old prototype images — not used by the live site, kept for reference |
| "Where are the raw briefs/photos/videos?" | `Source-Materials/` (documents, exhibition photos, supplier images) and `Video/` (After Effects projects, source clips) — not part of the deployed site |

---

## Notes

- `Source-Materials/` and `Video/` are large raw media folders and are git-ignored (see `.gitignore`) — they live locally/on OneDrive only, not in the GitHub repo.
- `.env.local` and `.vercel/` are also git-ignored — never commit these (they contain deployment tokens).
