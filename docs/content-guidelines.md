# Content Writing Guidelines
## Learn Power BI with Rohan Patil

Every topic page should follow this structure where applicable.
Not every section is mandatory — skip sections that don't apply to a topic.

---

## Page Structure (in order)

### 1. Page Header
- Topic title (h1)
- Difficulty badge
- Estimated read time
- "Mark as Complete" button
- "Bookmark" button

### 2. Introduction (2–4 paragraphs)
- What this topic is
- Why it matters
- Where it fits in the Power BI workflow

### 3. Core Explanation
- Clear, simple explanations
- Avoid jargon without explanation
- Use analogies where helpful

### 4. Visual / Diagram
- Screenshot, diagram, or flowchart
- Always include a caption

### 5. Syntax / Formula (if applicable)
- Use `<pre><code>` blocks for all DAX / M code
- Always show the copy button
- Label what each part of the formula does

### 6. Example
- Real-world example, not a textbook example
- Connect to a business context (sales, HR, finance, etc.)

### 7. Common Mistakes
- 2–4 bullet points of what students get wrong
- How to avoid or fix each mistake

### 8. Practice Exercise
- One hands-on task the student can try in Power BI
- Clearly state: what data to use, what to build, what the expected result is

### 9. MCQ Quiz (2–5 questions)
- Use the quiz card component
- Answers revealed on click, not on page load

### 10. Interview Questions (2–3 questions)
- Real questions asked in interviews
- Include a short model answer

### 11. Summary / Key Takeaways
- 3–5 bullet points
- Should be printable / skimmable during revision

### 12. What's Next
- Link to the next topic
- Optional: link to a related topic

---

## Writing Tone
- Friendly and direct. Like a mentor, not a textbook.
- Use "you" not "the student"
- Short paragraphs (3–5 lines max)
- Use examples before abstract theory, not after

## Code Formatting Rules
- All DAX in ALL CAPS for function names: `CALCULATE`, `SUM`, `FILTER`
- All column references as: `Table[Column]`
- All measure references as: `[Measure Name]`
- Always add comments in M code with `// comment`

## What NOT to include
- Do not copy-paste from Microsoft documentation
- Do not use lorem ipsum as placeholder text
- Do not leave sections empty without a placeholder comment
