# The shared course kit

AP Psychology, Calculus AB, Calculus BC, Chemistry, Macroeconomics, Microeconomics, Biology, Environmental Science, U.S. Government, Statistics, Human Geography, English Language, and English Literature share one set of builders, `docs/content/course-kit.js`. Each topic lists only what is unique to it, and the kit adds identity, ownership, and quiz wiring. World History, U.S. History, and Precalculus were written before the kit and use plain objects.

## Courses

| Course                | ID       | Folder                     | Ready units | Notes                                                                                                                                                                                                     |
| --------------------- | -------- | -------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Psychology            | `psych`  | `ap-psychology`            | All 5       | See [AP Psychology](psychology.md).                                                                                                                                                                       |
| Calculus AB           | `calcab` | `ap-calculus-ab`           | 1 to 6      | `kit.js` also exports `graph(caption, alt, x, y, drawing)`.                                                                                                                                               |
| Calculus BC           | `calcbc` | `ap-calculus-bc`           | 1 to 6      | Reuses AB topics (below).                                                                                                                                                                                 |
| Chemistry             | `chem`   | `ap-chemistry`             | All 8       | `kit.js` adds `massSpectrum` and `pes` graphs and `well` for energy curves.                                                                                                                               |
| Biology               | `bio`    | `ap-biology`               | All 8       | Drawings are made with one shared look; see `assets.js`.                                                                                                                                                  |
| U.S. Government       | `gov`    | `ap-us-government`         | 1 to 5      | `quote(text, attribution)` in `kit.js` shows a source above a question. Keep both sides of a debate fair.                                                                                                 |
| Statistics            | `stats`  | `ap-statistics`            | 1 to 3      | `kit.js` adds `histogram`, `dotplot`, and `boxplots`. Follows the revised course for the May 2027 exam.                                                                                                   |
| Human Geography       | `hug`    | `ap-human-geography`       | 1 to 3      | Each FRQ is worth 7 points.                                                                                                                                                                               |
| English Language      | `lang`   | `ap-english-language`      | All 8       | Passages are in `excerpts.js`. Essays use the 6-point rubric rows in `kit.js`. Unit and topic titles are Page One's, because the CED gives none.                                                          |
| English Literature    | `lit`    | `ap-english-literature`    | 1 to 3      | Passages are in `excerpts.js`. Topic titles are Page One's.                                                                                                                                               |
| Macroeconomics        | `macro`  | `ap-macroeconomics`        | All 6       | `sketch(caption, alt, axes, curves, marks)` in `economics-graphs.js` draws a labeled graph with no scale, such as AD–AS. Long questions are worth 10 points, and short ones 5.                            |
| Microeconomics        | `micro`  | `ap-microeconomics`        | 1–3         | `firm(…)` draws one firm’s cost curves and works out its quantity from MR = MC. `market(…)` draws one market with numbers and shades CS, PS, tax, and deadweight loss. Both are in `economics-graphs.js`. |
| Physics 1             | `phys1`  | `ap-physics-1`             | All 8       | `forces(caption, alt, arrows, options)` in `kit.js` draws a free-body diagram from a list of labels, angles, and lengths. Free-response questions are worth 8, 10, or 12 points, as on the exam.          |
| Environmental Science | `apes`   | `ap-environmental-science` | All 8       | Data in graphs is checked against the agency that cites it.                                                                                                                                               |

## A topic

Make a folder in the unit's `topics/` with two files, and add the topic's title to `topics` in the course's `kit.js`. Topic codes are text: write `"1.10"`, because the number 1.10 becomes 1.1.

```js
// lesson.js
export const lesson = build("2.1", {
  summary: "…", minutes: 10, learningGoals: ["…"], bigIdea: "…", context: "…",
  sections: [section("id", "Title.", ["A paragraph.", ["Callout title", "Text"], table(…), sort(…)], "Takeaway.")],
  terms: { Term: "definition" },
  connections: [{ type: "…", title: "…", body: "…", transferQuestion: "…", feedback: "…" }],
  sourceIds: ["…"],
});

// questions.js
question("section-id", practice, "easy", "Prompt",
  [["Choice", "Why it misses"], ["The answer", null], …],
  "A",             // The most tempting wrong choice
  "Explanation.",
  "What separates that choice from the answer.",
  stimulus(table(…)))
```

The first three questions make the quick check, and the rest make the topic quiz. `mix("2.1", [4])` in `unit.js` picks question 4 for the unit quiz.

## Calculus AB and BC

The CED gives the two courses the same topics in Units 1 to 8 except for a few that are BC only. Write a shared topic once in `ap-calculus-ab`. Its BC copy is two short files that pass the AB record through `fromAB()`, which changes the course ID so that results and review stay separate. Edit only the AB files. `tests/calculus.test.mjs` compares numeric and formula answers with numerical limits and derivatives, so add each new answer that has a number to its lists.

Topics that only BC has, such as 6.11 to 6.13, use `ap-calculus-bc/kit.js`. Topic 6.14 shows how a BC topic can add a section and questions to the AB version.

Write limits in brackets after the sign: `∫[0, 2] 3x² dx`, `Σ[k = 1, n] k²`, and `lim[b → ∞] (1 − 1/b)`. `docs/app/math/notation.js` sets them the way a textbook does, on every page, and gives screen readers a spoken form.

## On the home page

`subject` in `course.js` is `"History"`, `"Math"`, or `"Science"`. It decides the group in which the course appears, and `order` decides its place there.

## Sources

Check scope and exclusions in the Course and Exam Description first, and then compare with Fiveable, Albert, Khan Academy, and The Princeton Review where their pages describe the current exam. List in `sources.js` only pages that were read. Khan Academy pages often cannot be read by automated tools.

## Free-response questions

A `source` block with `verse: true` is a poem. Each line of `text` stays on its own line, blank lines separate stanzas, a line that starts with spaces is indented, and every fifth line is numbered. The poems are in the `excerpts.js` of AP English Literature.

`frq(unit, number, { title, headline, kind, prompt, blocks, parts, alternate, errors })` builds one question for a unit's `writing.js`. Each entry in a part's `points` is worth one point, and the build checks the total against the real exam: 9 for Calculus, 10 or 4 for Chemistry, 9 or 4 for Biology, 3, 4, or 6 for U.S. Government, 10 for Statistics, 7 for Human Geography, 6 for both English courses, 10 for Environmental Science, 10 or 5 for Macroeconomics and Microeconomics, and 7 for Psychology (`FRQ_POINTS` in `scripts/lib/validate.mjs`).

- Part IDs are `a`, `b`, or `a1`, `a2` for (a) (i) and (a) (ii). Do not change them later, because saved drafts use them.
- `points` is `[[label, what earns it], ...]`. Say exactly what an answer must contain.
- `review` is `[topic code, section ID, link text]`.
- `answer` is one paragraph. The review page shows it beside the student's own answer, one part at a time.
- Studies and data that are made up must say so in the prompt or the table caption.
- Calculus BC reuses the AB questions through `from-ab.js`.

Add the numbers in each answer to `tests/frq.test.mjs`, worked out in a second way.
