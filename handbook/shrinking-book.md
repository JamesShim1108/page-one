# The book that gets shorter

`#/book/<course>` and `#/book/<test>` turn all the reading of a course or a test into a book that shrinks as a student shows that they know it. The page says how many pages are left. When what is left fits on one page, the site prints it and tells the student to stop. Every AP course that is ready has one, and so do PSAT 8/9, PSAT 10, PSAT/NMSQT, and SAT.

The home page explains the books before its PSAT and SAT section and links to all of them. Each course page and each test page has a row that leads to its own book.

## Rules

- A page is 300 words. The count covers headings, paragraphs, lists, tables, worked examples, and captions. It leaves out takeaways, because they appear only after a section folds.
- The first correct answer about a section can be given with the text in view. The second must come on a later day, and the text is not shown. The section then folds to its takeaway.
- A folded section comes back 7 days later, and again 21 days after that. After both checks its last line leaves the book.
- A miss at any time opens the full section, starts its count again, and writes the reason in its margin. The reason is the `choiceExplanations` entry for the choice that the student made, or the worked solution of a typed question. The note can also show the question again.
- A typed question comes back with numbers that the student has not seen. An empty box, or an answer that cannot be read, is not counted.
- Days are calendar days on the student's device. An answer that comes before the next check is due changes nothing, unless it is a miss.
- Finished quizzes elsewhere on the site count in the same way. So does every checked PSAT or SAT question, except a correct answer that the student marked as a guess and a question with generated numbers.
- The book is done when every section has folded and what is left is one page or less.
- The one-page sheet can be printed at any time. It takes the sections missed most, then the ones never proved, in turn from each unit, then the folded ones, and stops when the paper is full.

State is never saved. The saved record is only a list of answers, and `engine.js` works out the book from it. This is why two tabs, or a backup and the current browser, can be joined without losing work.

## Add a book to a course

1. Add `book.js` to the course folder: `export const book = { schemaVersion: 1 };`
2. Run `npm run build`. It stops at each section that has fewer than two questions the book may use. Each version of a typed question counts as one.
3. Write the missing questions in the topic's `questions.js`, with the section's ID as `concept` and an ID of the form `<topic>-b<number>`, for example `world-2-4-b1`. Leave them out of every `quizzes` list. Three or more questions for each section is better, because a section with two has to repeat one when it comes back.

The book never asks a question from a unit Practice Test or a mock exam, so students still meet those tests fresh. Write the reason for each wrong choice with care: it is what the student reads in the margin and takes to the exam. Tests that count practice questions ignore IDs with `-b<digit>`.

## The PSAT and SAT books

These need no file of their own. The build makes one for each test from the skill lessons and the strategy lessons. A unit is a part of the test, a topic is a domain, a section is one skill, and the main point is the lesson's `recap`. The questions are the practice questions for that skill. A strategy lesson has no practice questions, so the book asks the checks at the end of its parts. If one of those checks is about the short text in its lesson, wrap it in `aboutReading()` so that the book shows the text too.

The four books share one list of answers, because most skills are on all four tests. The home page reminds a student about the book that they opened last.

## Files

| Change                                                | File                                                                            |
| ----------------------------------------------------- | ------------------------------------------------------------------------------- |
| Folding rules, waiting days, order of the sheet       | `docs/app/book/engine.js`                                                       |
| Saved answers                                         | `docs/app/book/store.js`                                                        |
| Saved answers on the PSAT and SAT pages               | `docs/app/test-prep/answer-list.js`                                             |
| What the book needs from a course, or from a test     | `docs/app/book/course-material.js`, `test-material.js`                          |
| Kinds of question, grading, and the reason for a miss | `docs/app/book/questions.js`, `grading.js`                                      |
| Loading, checks, and buttons                          | `docs/app/book/controller.js`                                                   |
| HTML                                                  | `docs/app/book/views.js`, `sheet.js`                                            |
| Pages left on the home, course, and test pages        | `docs/app/book/status.js`, `cover.js`                                           |
| Word counts and the questions that fold each section  | `scripts/lib/book.mjs`                                                          |
| Colors, layout, and print size                        | `docs/styles/book.css`                                                          |
| Tests                                                 | `tests/shrinking-book.test.mjs`, `book-answers.test.mjs`, `every-book.test.mjs` |

The sheet is 7.1 by 9.7 inches, which fits inside the margins of both Letter and A4 paper. If you change its text size, print it on both.
