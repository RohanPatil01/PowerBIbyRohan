# PowerBIbyRohan

A free, structured Power BI learning platform built for students, freshers, data analysts, and career switchers. No login required. No paywalls. Ever.

**Live Site:** [Coming soon on GitHub Pages]

---

## What is this?

PowerBIbyRohan is a complete self-study platform for learning Microsoft Power BI from zero to job-ready. It covers everything from BI fundamentals to advanced DAX, real-world projects, and interview preparation — all in one place.

**101 topics across 10 sections:**

| Section | Topics |
|---|---|
| Introduction to BI and Analytics | 6 |
| Power BI Fundamentals | 7 |
| Power Query | 15 |
| Data Modeling | 10 |
| DAX | 16 |
| Visualizations | 22 |
| Dashboard Design | 8 |
| Real World Projects | 7 |
| Interview Preparation | 7 |
| Career Guidance | 6 |

---

## Features

- **Structured learning paths** - Topics sequenced from beginner to advanced
- **Tab system per topic** - Notes, MCQs, Interview Questions, Practice
- **Quiz system** - Select, submit, see score, track best score and attempts
- **Progress tracking** - Mark topics complete, track section progress
- **Full-text search** - Search across all 101 topics instantly
- **Bookmarks** - Save any topic for quick revision
- **Dark mode** - Full dark and light theme support
- **Keyboard shortcuts** - Navigate without touching the mouse
- **Resume banner** - Pick up exactly where you left off
- **Section completion** - Celebration card with average score when a section is done
- **Score badges** - Sidebar shows quiz performance per topic at a glance
- **Mobile responsive** - Works on phones, tablets, and desktops
- **100% free** - No ads, no accounts, no subscriptions

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `/` or `Ctrl+K` | Open search |
| `N` | Next topic |
| `P` | Previous topic |
| `1` `2` `3` `4` | Switch to Notes / MCQs / Interview / Practice tab |
| `←` `→` | Previous / Next tab |
| `?` | Show all shortcuts |
| `Esc` | Close any modal |

---

## Running Locally

Opening HTML files by double-clicking does not work because the browser blocks local file requests needed for navigation.

**Use VS Code Live Server (recommended):**
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Open the `powerbi-learning-platform/` folder in VS Code
3. Right-click `index.html` and select **Open with Live Server**
4. Browser opens at `http://127.0.0.1:5500`

**Or use Python:**
```bash
cd powerbi-learning-platform
python -m http.server 5500
```
Then open `http://localhost:5500`

**Or use Node:**
```bash
npx serve .
```

---

## Deploying to GitHub Pages

1. Fork or clone this repository
2. Go to **Settings** → **Pages**
3. Source: **Deploy from a branch**
4. Branch: `main` / `root`
5. Save - your site will be live at `https://yourusername.github.io/repo-name/`

No build step required. Pure HTML, CSS, and JavaScript.

---

## Project Structure

```
powerbi-learning-platform/
│
├── index.html                        # Homepage
├── README.md
│
├── assets/
│   ├── css/
│   │   ├── main.css                  # Design tokens, reset, base layout
│   │   ├── sidebar.css               # Sidebar component
│   │   ├── content.css               # Topic page styles
│   │   ├── tabs.css                  # Tab navigation
│   │   ├── home.css                  # Homepage only
│   │   ├── search.css                # Search modal
│   │   └── phase2.css                # Resume banner, completion card, dark mode
│   │
│   └── js/
│       ├── navigation.js             # Master config - all 101 topics defined here
│       ├── app.js                    # Theme, progress, bookmarks, localStorage
│       ├── sidebar.js                # Sidebar render and interactions
│       ├── tabs.js                   # Tab system
│       ├── quiz.js                   # MCQ quiz engine
│       ├── content.js                # TOC, breadcrumb, prev/next
│       ├── home.js                   # Homepage logic
│       ├── search-index.js           # Full-text search index (all 101 topics)
│       ├── search.js                 # Search engine and modal
│       ├── keyboard.js               # Keyboard shortcuts
│       └── phase2.js                 # Resume banner, section completion, score badges
│
├── content/
│   ├── 01-introduction/              # 6 topics - complete
│   ├── 02-powerbi-fundamentals/      # 7 topics
│   ├── 03-power-query/               # 15 topics
│   ├── 04-data-modeling/             # 10 topics
│   ├── 05-dax/                       # 16 topics
│   ├── 06-visualizations/            # 22 topics
│   ├── 07-dashboard-design/          # 8 topics
│   ├── 08-projects/                  # 7 topics
│   ├── 09-interview-preparation/     # 7 topics
│   └── 10-career-guidance/           # 6 topics
│
├── components/
│   └── page-template.html            # Copy this for every new topic page
│
├── practice/                         # Exercises, datasets, assignments
├── quizzes/                          # Section-level quizzes
├── resources/                        # Cheat sheets, flowcharts, glossary
│
└── docs/
    ├── topic-creation-guide.md       # How to create new topic pages
    ├── content-guidelines.md         # Writing standards for all content
    └── session-log.md                # Development history
```

---

## Adding a New Topic

1. Add an entry to the correct section in `assets/js/navigation.js`:
```js
{ id: "my-topic-slug", title: "My Topic Title", difficulty: "beginner" }
```

2. Copy the template:
```bash
cp components/page-template.html content/SECTION-FOLDER/my-topic-slug.html
```

3. Replace all `REPLACE-TOPIC-ID` with your topic slug (4 locations)

4. Fill in content inside the `data-tab` blocks

5. Add the topic to `assets/js/search-index.js`

See `docs/topic-creation-guide.md` for the complete workflow.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Icons | Inline SVG (no dependencies) |
| Fonts | Google Fonts - Sora, Inter, JetBrains Mono |
| Storage | localStorage (progress, bookmarks, theme) |
| Hosting | GitHub Pages or Netlify |
| Build tool | None - pure static files |

No frameworks. No bundlers. No npm. Open the folder and it works.

---

## Content Status

| Section | Status |
|---|---|
| 01 - Introduction to BI and Analytics | Complete |
| 02 - Power BI Fundamentals | In progress |
| 03 - Power Query | In progress |
| 04 - Data Modeling | In progress |
| 05 - DAX | In progress |
| 06 - Visualizations | In progress |
| 07 - Dashboard Design | In progress |
| 08 - Real World Projects | In progress |
| 09 - Interview Preparation | In progress |
| 10 - Career Guidance | In progress |

---

## Connect with Rohan

- **LinkedIn:** [linkedin.com/in/rohanpatil01](https://www.linkedin.com/in/rohanpatil01/)
- **GitHub:** [github.com/RohanPatil01](https://github.com/RohanPatil01)
- **Instagram:** [instagram.com/rohanjpatil01](https://www.instagram.com/rohanjpatil01)

---

## License

This project is free to use for personal learning. If you fork it or build on top of it, a credit to the original would be appreciated.

---

*Built with the goal that every student deserves quality Power BI education, regardless of whether they can afford a course.*
