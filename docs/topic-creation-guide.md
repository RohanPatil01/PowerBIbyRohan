# Topic Creation Guide
## Learn Power BI with Rohan Patil

This guide covers everything needed to create a new topic page.
Read this before creating any new topic file.

---

## Overview

Every topic page is a standalone HTML file inside the correct
`content/section/` folder. The tab system, sidebar, progress
tracking, and navigation are all handled automatically.

You only need to:
1. Register the topic in `navigation.js`
2. Copy the template
3. Fill in content

---

## Step 1: Register in navigation.js

Open `assets/js/navigation.js` and add an entry to the correct
section's `topics` array:

```javascript
{ id: "my-topic-slug", title: "My Topic Title", difficulty: "beginner" }
```

Rules:
- `id` must be lowercase, hyphen-separated, no spaces
- `id` must exactly match the HTML filename (without .html)
- `difficulty` options: "beginner", "intermediate", "advanced", "all"
- Add to the end of the section's topics array

---

## Step 2: Copy the template

```
cp components/page-template.html content/SECTION-FOLDER/my-topic-slug.html
```

Example:
```
cp components/page-template.html content/05-dax/calculate.html
```

---

## Step 3: Update the required fields

Open the new file and replace every instance of `REPLACE-TOPIC-ID`
with the actual topic slug. There are three locations:

1. `data-topic-id="REPLACE-TOPIC-ID"` on the `<main>` element
2. `data-bookmark="REPLACE-TOPIC-ID"` on the topbar bookmark button
3. `data-topic-id="REPLACE-TOPIC-ID"` on the mark-complete button
4. `data-bookmark="REPLACE-TOPIC-ID"` on the article bookmark button

Also update:
- `<title>` tag
- `<meta name="description">`
- `<h1 class="article__title">`
- `<p class="article__subtitle">`
- Difficulty badge class
- Estimated read time

---

## Step 4: Write content in data-tab blocks

The template has four content blocks. Each is wrapped in a
`data-tab` attribute. The tab system reads these automatically.

```html
<div data-tab="notes">    <!-- Main learning content -->
<div data-tab="mcq">      <!-- Quiz questions -->
<div data-tab="interview"><!-- Interview questions -->
<div data-tab="practice"> <!-- Hands-on exercises -->
```

**Important:** Delete any block you have no content for.
Empty blocks are detected and their tab is hidden automatically.
Do not leave placeholder blocks in place.

---

## Tab behavior

- Notes tab is shown if the block has content (always include this)
- MCQ tab is shown only if the mcq block has content
- Interview tab is shown only if the interview block has content
- Practice tab is shown only if the practice block has content
- If only one tab has content, no tab bar is shown at all

---

## Writing Notes content

Follow this structure inside `data-tab="notes"`:

```html
<h2 id="introduction">Introduction</h2>
<p>2-4 paragraphs introducing the topic.</p>

<h2 id="core-concept">Section Heading</h2>
<p>Main explanation. Use h3 for sub-sections.</p>

<!-- Callout types: callout--info, callout--tip, callout--warning,
     callout--danger, callout--example -->
<div class="callout callout--info">
  <span class="callout__icon">...</span>
  <div class="callout__body">
    <div class="callout__title">Title</div>
    <p>Content</p>
  </div>
</div>

<div class="mistakes-box">
  <div class="mistakes-box__title">Common Mistakes</div>
  <ul>
    <li>Mistake one.</li>
  </ul>
</div>

<div class="summary-box">
  <div class="summary-box__title">Key Takeaways</div>
  <ul>
    <li>First takeaway.</li>
  </ul>
</div>
```

Heading IDs must be unique on the page. The TOC is built from h2
and h3 headings inside the notes block.

---

## Writing MCQ content

Each question is one `.mcq-card`. Mark exactly one option as
`data-correct="true"`. All others should be `data-correct="false"`.

```html
<div class="mcq-card">
  <p class="mcq-card__question">Question text?</p>
  <div class="mcq-card__options">
    <div class="mcq-option" data-correct="false">
      <span class="mcq-option__marker">A</span>
      <span class="mcq-option__text">Option A text</span>
    </div>
    <div class="mcq-option" data-correct="true">
      <span class="mcq-option__marker">B</span>
      <span class="mcq-option__text">Option B text (correct)</span>
    </div>
    <div class="mcq-option" data-correct="false">
      <span class="mcq-option__marker">C</span>
      <span class="mcq-option__text">Option C text</span>
    </div>
    <div class="mcq-option" data-correct="false">
      <span class="mcq-option__marker">D</span>
      <span class="mcq-option__text">Option D text</span>
    </div>
  </div>
  <div class="mcq-card__explanation">
    Explanation shown after the student submits.
    Explain why B is correct and why the others are wrong.
  </div>
</div>
```

The student selects one option, clicks Submit, then sees the
result and explanation. The score is saved automatically.

---

## Writing Interview content

Each question is one `.interview-card`. The answer is hidden
until the student clicks to expand.

```html
<div class="interview-card" role="region">
  <div class="interview-card__question">
    <span class="interview-card__q-text">Interview question?</span>
    <i data-lucide="chevron-right" class="interview-card__chevron"
      style="width:18px;height:18px;"></i>
  </div>
  <div class="interview-card__answer">
    <p>Model answer. 3-5 sentences. What a strong candidate would say.</p>
  </div>
</div>
```

---

## Writing Practice content

Use the `.exercise-box` component. Each topic should have one
primary exercise. Additional exercises can follow.

```html
<div class="exercise-box">
  <div class="exercise-box__title">Practice Exercise</div>
  <p class="exercise-box__task">
    Clear description of the task. What data to use.
    What to build. What the expected output is.
  </p>
  <p class="exercise-box__hint">
    Hint: A nudge without giving away the answer.
  </p>
</div>
```

---

## Code blocks

Always use pre/code for formulas and M queries.
DAX function names must be in ALL CAPS.
Column references: `Table[Column]`
Measure references: `[Measure Name]`

```html
<pre><code>Total Sales =
  CALCULATE(
    SUM(Sales[Amount]),
    ALL(Date)
  )</code></pre>
```

Copy buttons are added automatically by app.js.

---

## Writing tone

- Write directly to the student using "you"
- Short paragraphs, 3-5 lines maximum
- Examples before abstract theory
- Connect every concept to a real business scenario
- Do not copy from Microsoft documentation
- Do not use em dashes (use hyphens, colons, or bullet points instead)

---

## Verification checklist

Before saving a new topic file:

- [ ] Topic registered in navigation.js with correct id and difficulty
- [ ] All REPLACE-TOPIC-ID replaced in four locations
- [ ] Title and meta description updated
- [ ] Difficulty badge correct
- [ ] Read time estimate filled in
- [ ] Empty data-tab blocks deleted
- [ ] At least one h2 in the notes block
- [ ] Every mcq-card has exactly one data-correct="true" option
- [ ] No em dashes used anywhere
- [ ] Tested in browser via local server (not file://)

---

## Folder structure reminder

```
content/
  01-introduction/          what-is-bi.html
  02-powerbi-fundamentals/  desktop-interface.html
  03-power-query/           pq-interface.html
  ...
```

Each section folder matches the `folder` property in navigation.js.
Each file name matches the topic `id` exactly.
