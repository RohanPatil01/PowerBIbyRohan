# Learn Power BI with Rohan Patil

A complete, free Power BI learning platform — 101 topics across 10 sections.

---

## Running Locally

> Opening HTML files by double-clicking (file://) will cause navigation links to break.
> Always use a local server. It takes 10 seconds to set up.

### Option 1: VS Code Live Server (Recommended)
1. Install the **Live Server** extension in VS Code
2. Open the `powerbi-learning-platform/` folder in VS Code
3. Right-click `index.html` and select **Open with Live Server**
4. Your browser opens at `http://127.0.0.1:5500`

### Option 2: Python (no install needed)
```bash
cd powerbi-learning-platform
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

### Option 3: Node.js
```bash
npx serve .
```

---

## Deploying to GitHub Pages
1. Push the `powerbi-learning-platform/` folder contents to a GitHub repo
2. Go to Settings > Pages > Source: Deploy from branch > `main` > `/root`
3. Your site is live at `https://yourusername.github.io/repo-name/`

---

## Complete Project Structure

```
powerbi-learning-platform/
├── index.html                        # Homepage (landing page)
├── README.md                         # This file
│
├── assets/
│   ├── css/
│   │   ├── main.css                  # Design tokens, reset, base layout
│   │   ├── sidebar.css               # Sidebar component styles
│   │   ├── content.css               # Content page styles (all topic pages)
│   │   └── home.css                  # Homepage-only styles
│   ├── js/
│   │   ├── navigation.js             # MASTER CONFIG — all 101 topics live here
│   │   ├── app.js                    # Theme, progress, bookmarks, copy buttons
│   │   ├── sidebar.js                # Sidebar render and interactions
│   │   ├── content.js                # TOC, prev/next, MCQ, interview cards
│   │   └── home.js                   # Homepage curriculum grid, mobile nav
│   ├── images/
│   │   ├── branding/                 # Logo, instructor photo
│   │   ├── diagrams/                 # Topic diagrams and flowcharts
│   │   ├── icons/                    # UI icons
│   │   ├── screenshots/              # Power BI interface screenshots
│   │   └── projects/                 # Project dashboard screenshots
│   └── fonts/                        # Self-hosted fonts (optional)
│
├── content/                          # All topic HTML pages live here
│   ├── 01-introduction/              # 6 topics - COMPLETE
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
│   └── page-template.html            # Master template — copy for every new topic
│
├── practice/
│   ├── exercises/                    # Topic-level practice exercises
│   ├── mini-projects/                # Guided mini projects
│   ├── datasets/                     # Sample CSV/Excel datasets
│   └── assignments/                  # End-of-section assignments
│
├── quizzes/
│   ├── 01-introduction/              # Section-level quiz pages
│   ├── 02-fundamentals/
│   ├── 03-power-query/
│   ├── 04-modeling/
│   ├── 05-dax/
│   ├── 06-visualizations/
│   └── mixed-tests/                  # Cross-section mixed quizzes
│
├── resources/
│   ├── cheat-sheets/                 # Printable DAX, M, modeling cheat sheets
│   ├── flowcharts/                   # Visual learning flowcharts
│   ├── templates/                    # Reusable Power BI report templates
│   └── glossary/                     # BI and Power BI glossary
│
└── docs/
    ├── session-log.md                # What was built in each session
    └── content-guidelines.md         # Rules for writing topic pages
```

## Adding a New Topic
1. Add an entry to the correct section in `assets/js/navigation.js`
2. Copy `components/page-template.html` to the correct `content/` folder
3. Rename to the topic slug (e.g. `my-new-topic.html`)
4. Set `data-topic-id` on `<main>` to match the slug
5. Fill in the content — sidebar, TOC, breadcrumb and prev/next update automatically
