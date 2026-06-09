/**
 * navigation.js
 * ─────────────────────────────────────────────────────────────
 * MASTER NAVIGATION CONFIG — Single source of truth.
 *
 * To add a new topic:
 *   1. Add an entry to the correct section's `topics` array below.
 *   2. Create the corresponding HTML file in the correct content/ folder.
 *   3. Done. Sidebar, search, breadcrumbs, and prev/next links all update automatically.
 *
 * Difficulty levels: "beginner" | "intermediate" | "advanced" | "all"
 * ─────────────────────────────────────────────────────────────
 */

const NAV_CONFIG = {

  sections: [

    // ─── SECTION 01 ───────────────────────────────────────────
    {
      id: "01-introduction",
      title: "Introduction to BI & Analytics",
      icon: "📊",
      folder: "content/01-introduction",
      topics: [
        { id: "what-is-bi",           title: "What is Business Intelligence",   difficulty: "beginner"     },
        { id: "why-organizations-use-bi", title: "Why Organizations Use BI",    difficulty: "beginner"     },
        { id: "types-of-analytics",   title: "Types of Analytics",              difficulty: "beginner"     },
        { id: "role-of-powerbi",      title: "Role of Power BI in Analytics",   difficulty: "beginner"     },
        { id: "analytics-workflow",   title: "Analytics Workflow",              difficulty: "beginner"     },
        { id: "powerbi-vs-others",    title: "Power BI vs Excel vs Tableau",    difficulty: "beginner"     },
      ]
    },

    // ─── SECTION 02 ───────────────────────────────────────────
    {
      id: "02-powerbi-fundamentals",
      title: "Power BI Fundamentals",
      icon: "⚡",
      folder: "content/02-powerbi-fundamentals",
      topics: [
        { id: "powerbi-ecosystem",      title: "Power BI Ecosystem Overview",               difficulty: "beginner"      },
        { id: "desktop-interface",      title: "Power BI Desktop Interface",                difficulty: "beginner"      },
        { id: "powerbi-service",        title: "Power BI Service Overview",                 difficulty: "beginner"      },
        { id: "connecting-data-sources",title: "Connecting to Data Sources",                difficulty: "beginner"      },
        { id: "import-vs-directquery",  title: "Import vs DirectQuery vs Live Connection",  difficulty: "beginner"      },
        { id: "data-refresh",           title: "Data Refresh & Scheduled Refresh",          difficulty: "intermediate"  },
        { id: "publishing-reports",     title: "Publishing Reports",                        difficulty: "beginner"      },
      ]
    },

    // ─── SECTION 03 ───────────────────────────────────────────
    {
      id: "03-power-query",
      title: "Power Query",
      icon: "🔄",
      folder: "content/03-power-query",
      topics: [
        { id: "pq-interface",             title: "Power Query Editor Interface",    difficulty: "beginner"      },
        { id: "data-types",               title: "Data Types & Type Conversion",    difficulty: "beginner"      },
        { id: "cleaning-duplicates-nulls",title: "Removing Duplicates & Nulls",     difficulty: "beginner"      },
        { id: "filtering-sorting",        title: "Filtering & Sorting Rows",        difficulty: "beginner"      },
        { id: "split-merge-columns",      title: "Splitting & Merging Columns",     difficulty: "beginner"      },
        { id: "grouping-aggregations",    title: "Grouping & Aggregations",         difficulty: "intermediate"  },
        { id: "pivot-unpivot",            title: "Pivot & Unpivot",                 difficulty: "intermediate"  },
        { id: "merge-queries",            title: "Merge Queries (Joins)",           difficulty: "intermediate"  },
        { id: "append-queries",           title: "Append Queries",                  difficulty: "intermediate"  },
        { id: "conditional-columns",      title: "Conditional Columns",             difficulty: "intermediate"  },
        { id: "custom-columns-m-basics",  title: "Custom Columns & M Basics",       difficulty: "intermediate"  },
        { id: "query-parameters",         title: "Query Parameters",                difficulty: "intermediate"  },
        { id: "query-folding",            title: "Query Folding",                   difficulty: "advanced"      },
        { id: "advanced-m",               title: "Advanced M Language",             difficulty: "advanced"      },
        { id: "pq-functions",             title: "Functions in Power Query",        difficulty: "advanced"      },
      ]
    },

    // ─── SECTION 04 ───────────────────────────────────────────
    {
      id: "04-data-modeling",
      title: "Data Modeling",
      icon: "🗄️",
      folder: "content/04-data-modeling",
      topics: [
        { id: "what-is-data-model",           title: "What is a Data Model",                  difficulty: "beginner"      },
        { id: "tables-columns-relationships",  title: "Tables, Columns & Relationships",       difficulty: "beginner"      },
        { id: "star-schema",                   title: "Star Schema",                           difficulty: "intermediate"  },
        { id: "snowflake-schema",              title: "Snowflake Schema",                      difficulty: "intermediate"  },
        { id: "cardinality",                   title: "Cardinality",                           difficulty: "intermediate"  },
        { id: "cross-filter-direction",        title: "Cross Filter Direction",                difficulty: "intermediate"  },
        { id: "active-inactive-relationships", title: "Active vs Inactive Relationships",      difficulty: "intermediate"  },
        { id: "role-playing-dimensions",       title: "Role Playing Dimensions",               difficulty: "advanced"      },
        { id: "calculated-tables",             title: "Calculated Tables",                     difficulty: "advanced"      },
        { id: "model-optimization",            title: "Model Optimization & Best Practices",   difficulty: "advanced"      },
      ]
    },

    // ─── SECTION 05 ───────────────────────────────────────────
    {
      id: "05-dax",
      title: "DAX",
      icon: "🧮",
      folder: "content/05-dax",
      topics: [
        { id: "what-is-dax",          title: "What is DAX",                           difficulty: "beginner"      },
        { id: "dax-syntax",           title: "DAX Syntax & Operators",                difficulty: "beginner"      },
        { id: "columns-vs-measures",  title: "Calculated Columns vs Measures",        difficulty: "beginner"      },
        { id: "basic-dax-functions",  title: "Basic DAX Functions",                   difficulty: "beginner"      },
        { id: "filter-functions",     title: "Filter Functions",                      difficulty: "intermediate"  },
        { id: "row-context",          title: "Row Context",                           difficulty: "intermediate"  },
        { id: "filter-context",       title: "Filter Context",                        difficulty: "intermediate"  },
        { id: "context-transition",   title: "Context Transition",                    difficulty: "advanced"      },
        { id: "calculate",            title: "CALCULATE & CALCULATETABLE",            difficulty: "intermediate"  },
        { id: "iterator-functions",   title: "Iterator Functions (X Functions)",      difficulty: "intermediate"  },
        { id: "time-intelligence",    title: "Time Intelligence Functions",           difficulty: "intermediate"  },
        { id: "relationship-functions",title: "Relationship Functions",              difficulty: "advanced"      },
        { id: "table-functions",      title: "Table Functions",                       difficulty: "advanced"      },
        { id: "dax-variables",        title: "Variables in DAX",                      difficulty: "intermediate"  },
        { id: "dax-best-practices",   title: "DAX Best Practices",                    difficulty: "advanced"      },
        { id: "dax-reference",        title: "DAX Function Reference",                difficulty: "all"           },
      ]
    },

    // ─── SECTION 06 ───────────────────────────────────────────
    {
      id: "06-visualizations",
      title: "Visualizations",
      icon: "📈",
      folder: "content/06-visualizations",
      topics: [
        { id: "choosing-visuals",     title: "Choosing the Right Visual",           difficulty: "beginner"      },
        { id: "bar-column-charts",    title: "Bar & Column Charts",                 difficulty: "beginner"      },
        { id: "line-area-charts",     title: "Line & Area Charts",                  difficulty: "beginner"      },
        { id: "pie-donut-charts",     title: "Pie & Donut Charts",                  difficulty: "beginner"      },
        { id: "scatter-bubble-charts",title: "Scatter & Bubble Charts",             difficulty: "intermediate"  },
        { id: "waterfall-chart",      title: "Waterfall Chart",                     difficulty: "intermediate"  },
        { id: "funnel-chart",         title: "Funnel Chart",                        difficulty: "beginner"      },
        { id: "treemap",              title: "Treemap",                             difficulty: "intermediate"  },
        { id: "ribbon-chart",         title: "Ribbon Chart",                        difficulty: "intermediate"  },
        { id: "table-matrix",         title: "Table & Matrix",                      difficulty: "beginner"      },
        { id: "card-visuals",         title: "Card & Multi-Row Card",               difficulty: "beginner"      },
        { id: "kpi-visual",           title: "KPI Visual",                          difficulty: "intermediate"  },
        { id: "gauge-visual",         title: "Gauge Visual",                        difficulty: "beginner"      },
        { id: "map-visuals",          title: "Map & Filled Map",                    difficulty: "intermediate"  },
        { id: "azure-shape-maps",     title: "Azure Maps & Shape Map",              difficulty: "advanced"      },
        { id: "decomposition-tree",   title: "Decomposition Tree",                  difficulty: "advanced"      },
        { id: "key-influencers",      title: "Key Influencers",                     difficulty: "advanced"      },
        { id: "qa-visual",            title: "Q&A Visual",                          difficulty: "intermediate"  },
        { id: "slicers-filters",      title: "Slicers & Filters",                   difficulty: "beginner"      },
        { id: "bookmarks-buttons",    title: "Bookmarks & Buttons",                 difficulty: "intermediate"  },
        { id: "drillthrough-tooltips",title: "Drillthrough & Tooltips",             difficulty: "intermediate"  },
        { id: "custom-visuals",       title: "Custom Visuals from AppSource",       difficulty: "intermediate"  },
      ]
    },

    // ─── SECTION 07 ───────────────────────────────────────────
    {
      id: "07-dashboard-design",
      title: "Dashboard Design",
      icon: "🎨",
      folder: "content/07-dashboard-design",
      topics: [
        { id: "report-vs-dashboard",  title: "Report vs Dashboard",             difficulty: "beginner"      },
        { id: "layout-grid",          title: "Layout & Grid Principles",         difficulty: "intermediate"  },
        { id: "color-theory",         title: "Color Theory for Dashboards",      difficulty: "intermediate"  },
        { id: "dashboard-typography", title: "Typography in Dashboards",         difficulty: "intermediate"  },
        { id: "data-storytelling",    title: "Data Storytelling",                difficulty: "intermediate"  },
        { id: "ux-principles",        title: "UX Principles for BI",             difficulty: "intermediate"  },
        { id: "mobile-layout",        title: "Mobile Layout Design",             difficulty: "advanced"      },
        { id: "design-checklist",     title: "Dashboard Design Checklist",       difficulty: "all"           },
      ]
    },

    // ─── SECTION 08 ───────────────────────────────────────────
    {
      id: "08-projects",
      title: "Real World Projects",
      icon: "🏗️",
      folder: "content/08-projects",
      topics: [
        { id: "project-sales",        title: "Sales Performance Dashboard",      difficulty: "intermediate"  },
        { id: "project-hr",           title: "HR Analytics Dashboard",           difficulty: "intermediate"  },
        { id: "project-finance",      title: "Finance Dashboard",                difficulty: "advanced"      },
        { id: "project-retail",       title: "Retail & Inventory Dashboard",     difficulty: "intermediate"  },
        { id: "project-supply-chain", title: "Supply Chain Dashboard",           difficulty: "advanced"      },
        { id: "project-marketing",    title: "Marketing Analytics Dashboard",    difficulty: "intermediate"  },
        { id: "project-churn",        title: "Customer Churn Dashboard",         difficulty: "advanced"      },
      ]
    },

    // ─── SECTION 09 ───────────────────────────────────────────
    {
      id: "09-interview-preparation",
      title: "Interview Preparation",
      icon: "💼",
      folder: "content/09-interview-preparation",
      topics: [
        { id: "interview-beginner",    title: "Beginner Interview Questions",          difficulty: "beginner"    },
        { id: "interview-intermediate",title: "Intermediate Interview Questions",      difficulty: "intermediate"},
        { id: "interview-advanced",    title: "Advanced Interview Questions",          difficulty: "advanced"    },
        { id: "interview-dax",         title: "DAX Interview Questions",               difficulty: "intermediate"},
        { id: "interview-modeling",    title: "Data Modeling Interview Questions",     difficulty: "intermediate"},
        { id: "interview-scenarios",   title: "Scenario Based Questions",             difficulty: "advanced"    },
        { id: "interview-case-studies",title: "Case Studies",                         difficulty: "advanced"    },
      ]
    },

    // ─── SECTION 10 ───────────────────────────────────────────
    {
      id: "10-career-guidance",
      title: "Career Guidance",
      icon: "🚀",
      folder: "content/10-career-guidance",
      topics: [
        { id: "learning-roadmap", title: "Power BI Learning Roadmap",         difficulty: "beginner"  },
        { id: "portfolio-guide",  title: "Building Your Portfolio",           difficulty: "beginner"  },
        { id: "resume-tips",      title: "Resume Tips for Power BI Roles",    difficulty: "beginner"  },
        { id: "freelancing",      title: "Freelancing with Power BI",         difficulty: "intermediate"},
        { id: "certifications",   title: "Power BI Certifications Guide",     difficulty: "all"       },
        { id: "job-search",       title: "Job Search Strategy",               difficulty: "beginner"  },
      ]
    },

  ],

  // ─── INSTRUCTOR BRANDING ──────────────────────────────────
  instructor: {
    name: "Rohan Patil",
    tagline: "Learn Power BI with Rohan Patil",
    social: {
      instagram: "https://www.instagram.com/rohanjpatil01",
      github:    "https://github.com/RohanPatil01",
      linkedin:  "https://www.linkedin.com/in/rohanpatil01/",
    }
  },

};


// ─── HELPER UTILITIES ─────────────────────────────────────────
// These functions are used by sidebar.js, search.js, and app.js
// Do not modify unless you know what you're doing.

/**
 * Returns a flat list of all topics across all sections.
 * Used by search and prev/next navigation.
 */
function getAllTopics() {
  const flat = [];
  NAV_CONFIG.sections.forEach(section => {
    section.topics.forEach(topic => {
      flat.push({
        ...topic,
        sectionId:    section.id,
        sectionTitle: section.title,
        sectionIcon:  section.icon,
        path: `${section.folder}/${topic.id}.html`,
      });
    });
  });
  return flat;
}

/**
 * Given a topic id, returns the previous and next topics.
 * Used to render Prev / Next buttons at the bottom of every content page.
 */
function getPrevNext(topicId) {
  const all = getAllTopics();
  const idx = all.findIndex(t => t.id === topicId);
  return {
    prev: idx > 0          ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}

/**
 * Returns the section object that contains a given topic id.
 */
function getSectionByTopicId(topicId) {
  return NAV_CONFIG.sections.find(s => s.topics.some(t => t.id === topicId)) || null;
}
