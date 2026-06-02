# Nagaraju Korlapu — Premium Portfolio

[![Deploy Status](https://img.shields.io/badge/deploy-netlify-00C7B7?logo=netlify)](https://app.netlify.com)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A world-class, premium developer portfolio built for performance, maintainability, and automated deployment.

---

## 🏗 Project Structure

```
portfolio/
├── index.html              ← Main portfolio (do NOT edit directly)
├── content/
│   └── data.js             ← ✅ EDIT THIS to update all content
├── .github/
│   └── workflows/
│       └── deploy.yml      ← CI/CD pipeline
├── Nagaraju_Korlapu_JFD.pdf ← Resume PDF
└── README.md
```

---

## ✏️ How to Update Content

**All portfolio content lives in `content/data.js`.**  
Open it in VS Code, edit, save, commit, push → auto-deploys.

### Update Your Resume
1. Replace `Nagaraju_Korlapu_JFD.pdf` with your new PDF (same filename)
2. Or change `resumePDF` in `content/data.js`

### Add a New Project
```js
// In content/data.js → projects array
{
  number: "04",
  label: "Backend",          // Label shown under number
  name: "My New Project",
  type: "Short type description",
  description: "Full description here...",
  metrics: [
    { value: "REST", label: "API Architecture" },
    { value: "99%", label: "Test Coverage" }
  ],
  tags: ["Java", "Spring Boot", "React.js"],
  github: "https://github.com/you/repo",
  demo: "https://your-demo.com"   // null if no demo
}
```

### Add a Certification
```js
// In content/data.js → certifications array
{
  issuer: "Microsoft",
  name: "Azure Developer Associate",
  year: "2026",
  icon: "☁",
  color: "#0089D6",
  bg: "rgba(0,137,214,.1)"
}
```

### Update Experience (new job)
```js
// In content/data.js → experience array
{
  company: "Acme Corp",
  role: "Java Backend Engineer",
  period: "Jun 2026 – Present",
  location: "Hyderabad, India",
  active: true,
  points: [
    "Built X that achieved Y, resulting in Z.",
    "..."
  ]
}
```

### Add Skills
```js
// In content/data.js → skills array, add to the relevant category's items[]
items: ["Spring Boot", "Spring MVC", "Kafka"],  // just add "Kafka"
highlight: ["Spring Boot", "Kafka"],             // add to highlight for emphasis
```

---

## 🚀 Deployment Setup

### Option A: Netlify (Recommended — Free)

1. **Create a Netlify account** at [netlify.com](https://netlify.com)
2. **Connect your GitHub repo** in Netlify → New Site → Import from Git
3. Set build settings:
   - **Build command:** *(leave blank — no build step needed)*
   - **Publish directory:** `.` *(the root)*
4. Click **Deploy Site**
5. Go to **Site Settings → Environment → Environment variables** and note your Site ID
6. Go to **User settings → Applications → Personal access tokens** and generate a token
7. In GitHub repo → **Settings → Secrets and variables → Actions**, add:
   - `NETLIFY_AUTH_TOKEN` → your Netlify personal token
   - `NETLIFY_SITE_ID` → your site ID (found in Site Settings → General)

### Option B: GitHub Pages (Free, no tokens needed)

1. In GitHub repo → Settings → Pages
2. Set source: `Deploy from a branch` → `main` → `/ (root)`
3. Your site will be live at `https://yourusername.github.io/repo-name`
4. Comment out the `deploy.yml` workflow (not needed for Pages)

### Option C: Vercel

1. `npm i -g vercel`
2. `vercel` in the project root
3. Follow prompts — done.

---

## 🔄 Daily Workflow

```bash
# 1. Make changes in VS Code
code content/data.js

# 2. Save and preview locally (just open index.html in browser)
open index.html

# 3. Commit and push
git add -A
git commit -m "feat: add new project / cert / experience"
git push origin main

# 4. GitHub Actions runs automatically
# 5. Netlify deploys automatically
# 6. Portfolio updates live ✅
```

---

## ⚡ Tech Stack

| Layer | Tech |
|-------|------|
| Core | Vanilla HTML, CSS, JavaScript |
| 3D Effects | Three.js r128 |
| Animations | GSAP 3.12 + ScrollTrigger |
| Fonts | Clash Display, Syne, DM Sans, Fira Code |
| CI/CD | GitHub Actions |
| Hosting | Netlify / GitHub Pages |
| Data | `content/data.js` (single source of truth) |

**No build step. No Node.js required. No dependencies to install.**  
Just edit data.js and push.

---

## 🎨 Design Features

- ✅ Three.js interactive neural network hero
- ✅ GSAP scroll-driven storytelling animations
- ✅ Magnetic buttons with physics
- ✅ Custom cursor with blend modes
- ✅ Scroll progress indicator
- ✅ Parallax hero background
- ✅ 3D card tilt on hover
- ✅ Animated gradient background orbs
- ✅ GitHub contribution heatmap
- ✅ Animated skill bars
- ✅ Counter animations
- ✅ Logo glitch effect
- ✅ Stagger entrance animations
- ✅ CSS grain texture overlay
- ✅ Glassmorphism card effects
- ✅ Active nav highlighting
- ✅ Mobile-responsive (all breakpoints)
- ✅ Custom scrollbar
- ✅ No-cursor-on-mobile fallback

---

## 📞 Contact

**Nagaraju Korlapu** — vasukorlapu8@gmail.com
