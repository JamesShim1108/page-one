# The book that gets shorter

`#/book/<course>` turns the reading of a course into a book that shrinks as a student shows that they know it. The page says how many pages are left. When what is left fits on one page, the site prints it and tells the student to stop. AP World History is the first course to have one.

## Rules

- A page is 300 words. The count covers headings, paragraphs, and captions. It leaves out takeaways, because they appear only after a section folds.
- The first correct answer about a section can be given with the text in view. The second must come on a later day, and the text is not shown. The section then folds to its takeaway.
- A folded section comes back 7 days later, and again 21 days after that. After both checks its last line leaves the book.
- A miss at any time opens the full section, starts its count again, and writes the reason in its margin. The reason is the `choiceExplanations` entry for the choice that the student made.
- Days are calendar days on the student's device. An answer that comes before the next check is due changes nothing, unless it is a miss.
- Finished quizzes elsewhere on the site count in the same way.
- The book is done when every section has folded and what is left is one page or less.
- The one-page sheet can be printed at any time. It takes the sections missed most, then the ones never proved, in turn from each unit, then the folded ones, and stops when the paper is full.

State is never saved. The saved record is only a list of answers, and `engine.js` works out the book from it. This is why two tabs, or a backup and the current browser, can be joined without losing work.

## Add a book to a course

1. Add `book.js` to the course folder: `export const book = { schemaVersion: 1 };`
2. Run `npm run build`. It stops at each section that has fewer than two questions the book may use.
3. Write the missing questions in the topic's `questions.js`, with the section's ID as `concept` and an ID of the form `<topic>-b<number>`, for example `world-2-4-b1`. Leave them out of every `quizzes` list. Three or more questions for each section is better, because a section with two has to repeat one when it comes back.

The book never asks a question from a unit Practice Test or a mock exam, so students still meet those tests fresh. Write the reason for each wrong choice with care: it is what the student reads in the margin and takes to the exam. Tests that count practice questions ignore IDs with `-b<digit>`.

## Files

| Change                                               | File                                  |
| ---------------------------------------------------- | ------------------------------------- |
| Folding rules, waiting days, order of the sheet      | `docs/app/book/engine.js`             |
| Saved answers                                        | `docs/app/book/store.js`              |
| Loading, checks, and buttons                         | `docs/app/book/controller.js`         |
| HTML                                                 | `docs/app/book/views.js`, `sheet.js`  |
| Pages left on the home page and the course page      | `docs/app/book/status.js`, `cover.js` |
| Word counts and the questions that fold each section | `scripts/lib/book.mjs`                |
| Colors, layout, and print size                       | `docs/styles/book.css`                |
| Tests                                                | `tests/shrinking-book.test.mjs`       |

The sheet is 7.1 by 9.7 inches, which fits inside the margins of both Letter and A4 paper. If you change its text size, print it on both.
