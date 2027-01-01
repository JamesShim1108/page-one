# Areas to improve

`#/weak-spots?course=<id>&topic=<id>` has a tab for each topic of a course, and for each domain of a PSAT or SAT test. A tab names the sections that need the most work and offers a practice test made only of questions that the student has missed. It needs no content of its own: new courses and topics appear by themselves.

Page One has no server, so "missed" always means missed by this student in this browser. Nothing is compared with other students.

## Rules

- An answer counts once the student has seen whether it was right. Blanks and tests that are still open do not count.
- A question joins the list after one miss, and leaves after two correct answers in a row. A correct guess on the PSAT or SAT does not count toward the two.
- A practice test takes up to 20 questions, the ones missed most often first.
- Sections rank by the share of answers missed. A small sample ranks a little lower than a large one.
- A question that was removed from the site is left out.
- Full mock exams and writing are saved separately and do not count here. Generated PSAT/SAT questions do not count either, because the same question never returns.

## Files

| Change                                     | File                                |
| ------------------------------------------ | ----------------------------------- |
| Ranking, test size, when a question leaves | `docs/app/weak-spots/rank.js`       |
| Reading saved answers                      | `docs/app/weak-spots/records.js`    |
| Loading, tabs, and starting a test         | `docs/app/weak-spots/controller.js` |
| HTML                                       | `docs/app/weak-spots/views.js`      |
| PSAT/SAT test (`mode=retest`)              | `docs/app/test-prep/session.js`     |
