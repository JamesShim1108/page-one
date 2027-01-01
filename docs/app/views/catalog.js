import {
  escapeHtml as esc,
  link,
  arrow,
  badge,
  breadcrumbs,
  contextCrumbs,
  quizEntry,
} from "../ui.js";
import { cover, coverArt, coverCaption, coverKind } from "../covers.js";
import { HOME_QUESTIONS } from "../home-questions.js";
import { bookLinks, bookRow, bookStack, pagesLeft, thickCover } from "../book/cover.js";

const isReady = (course) => course.status === "ready" && course.readyTopicCount > 0;
const number = (value) => value.toLocaleString("en-US");

// A course is listed when it has lessons or when it is a named placeholder.
const listed = (courses) =>
  courses
    .filter((course) => course.status === "ready" || course.emptyShell === true)
    .toSorted((a, b) => Number(isReady(b)) - Number(isReady(a)));

// The home shelf shows the most-taken courses first (AP exam totals, May 2026).
const BY_ENROLLMENT = [
  "lang",
  "apush",
  "world",
  "lit",
  "gov",
  "psych",
  "bio",
  "precalculus",
  "hug",
  "calcab",
  "stats",
  "apes",
  "macro",
  "phys1",
  "micro",
  "chem",
  "calcbc",
];
const enrollmentRank = (course) => {
  const rank = BY_ENROLLMENT.indexOf(course.id);
  return rank < 0 ? BY_ENROLLMENT.length : rank;
};

// What a course holds. A course that is still being written says how far it has come.
function courseSize(course) {
  const states = course.unitStates || [];
  const ready = states.filter(Boolean).length;
  return [
    ready === states.length ? `${ready} units` : `${ready} of ${states.length} units`,
    `${course.readyTopicCount} topics`,
    course.questionCount ? `${number(course.questionCount)} questions` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

// A book that the student has started shows the pages that are left at its edge.
const shelfNote = (course, book) =>
  book?.started
    ? pagesLeft(book.pages)
    : isReady(course)
      ? `${course.readyTopicCount} topics`
      : "Coming soon";

function shelf(courses, books) {
  return `<ul class="shelf">${listed(courses)
    .toSorted((a, b) => enrollmentRank(a) - enrollmentRank(b))
    .map(
      (course) =>
        `<li><a href="#/course/${esc(course.id)}">${thickCover(cover(course, esc(course.title)), books.get(course.id))}<span class="shelf-note">${shelfNote(course, books.get(course.id))}</span></a></li>`,
    )
    .join("")}</ul>`;
}

function recentLabel(target) {
  return (
    {
      reading: "Reading",
      quiz: "Practice",
      writing: "Writing",
      terms: "Terms",
    }[target.kind] || "Recent work"
  );
}

function recentRoute(target) {
  if (!target.active || !["reading", "writing"].includes(target.kind))
    return target.route;
  const [path, query = ""] = target.route.split("?");
  const params = new URLSearchParams(query);
  params.set("resume", "1");
  return `${path}?${params}`;
}

function recentCard(target) {
  const action = target.active ? "Resume" : "Open";
  return `<article class="recent-work-card"><p class="eyebrow">${recentLabel(target)}</p><h3>${esc(target.title)}</h3>${target.detail ? `<p>${esc(target.detail)}</p>` : ""}${link(recentRoute(target), `${action} ${arrow}`, "text-link")}</article>`;
}

function recentWorkSection(work) {
  const resume = work?.resume || null;
  const items = Array.isArray(work?.items) ? work.items : [];
  if (!resume && !items.length) return "";
  const alternatives = items.filter((item) => item.key !== resume?.key).slice(0, 3);
  return `<section class="recent-work" aria-labelledby="recent-work-title">
    <div class="section-heading"><h2 id="recent-work-title">${resume ? "Continue studying" : "Recently opened"}</h2>${items.length ? '<button type="button" class="text-button" data-action="clear-recents">Clear recent</button>' : ""}</div>
    ${resume ? `<article class="recent-work-resume"><div><p class="eyebrow">${recentLabel(resume)}</p><h3>${esc(resume.title)}</h3><p>${esc(resume.detail || "Saved work ready to continue")}</p></div>${link(recentRoute(resume), `Resume ${arrow}`, "btn")}</article>` : ""}
    ${alternatives.length ? `<div class="recent-work-grid" aria-label="Recent destinations">${alternatives.map(recentCard).join("")}</div>` : ""}
  </section>`;
}

function questionCard(index) {
  const question = HOME_QUESTIONS[index];
  return `<p class="home-question-from">${esc(question.from)}</p>
    <p class="home-question-text">${esc(question.text)}</p>
    <ol>${question.options.map((option, position) => `<li><button type="button" data-home-option="${position}">${esc(option)}</button></li>`).join("")}</ol>
    <p data-home-note aria-live="polite"></p>
    <div class="home-question-foot"><button type="button" class="text-button" data-home-next>Try another</button>${link(question.path, esc(question.more), "text-link")}</div>`;
}

// The day picks the first question, so a returning student meets a new one.
export function enhanceHome(root, today = Date.now()) {
  // The list of books is long on a phone, so there it starts closed.
  if (globalThis.matchMedia?.("(max-width: 700px)").matches)
    root.querySelector(".home-books-list")?.removeAttribute("open");
  const card = root.querySelector("[data-home-question]");
  if (!card) return () => {};
  let index = Math.floor(today / 86400000) % HOME_QUESTIONS.length;
  const show = () => {
    card.innerHTML = questionCard(index);
  };
  const onClick = (event) => {
    if (event.target.closest("[data-home-next]")) {
      index = (index + 1) % HOME_QUESTIONS.length;
      show();
      card.querySelector("[data-home-option]").focus();
      return;
    }
    const button = event.target.closest("[data-home-option]");
    if (!button) return;
    const choice = Number(button.dataset.homeOption);
    const question = HOME_QUESTIONS[index];
    button.classList.add(choice === question.correct ? "is-right" : "is-wrong");
    card.querySelector("[data-home-note]").textContent = question.notes[choice];
  };
  show();
  card.addEventListener("click", onClick);
  return () => card.removeEventListener("click", onClick);
}

const SAT_WAYS = [
  [
    "/test-practice/sat?mode=smart",
    "Ten questions",
    "A mixed set weighted toward the skills you miss",
  ],
  [
    "/test-practice/sat?mode=random",
    "Random problem",
    "One question at a time, checked immediately",
  ],
  ["/test-learn/sat", "Lessons", "One for each skill on the test"],
  ["/test-prep", "Full practice tests", "PSAT 8/9, PSAT 10, PSAT/NMSQT, and SAT"],
];

function satSection() {
  return `<section class="home-sat" aria-labelledby="home-sat-title">
    <div><h2 id="home-sat-title">PSAT and SAT</h2>
      <p>Original questions in the style of the digital test. Missed questions reappear a few days later for review.</p></div>
    <ul class="link-rows">${SAT_WAYS.map(([path, title, text]) => `<li><a href="#${path}"><strong>${title}</strong><span>${text}</span></a></li>`).join("")}</ul>
  </section>`;
}

// Checks wait for a certain day, so the home page says when some are ready.
function booksDue(owners, books) {
  return owners
    .filter(({ id }) => books.get(id)?.due)
    .map(({ id, shortTitle }) => {
      const { due, pages } = books.get(id);
      return `<p class="book-due"><span><strong>${esc(shortTitle)} book:</strong> ${pagesLeft(pages)}. ${due === 1 ? "One check is" : `${due} checks are`} ready today.</span>${link(`/book/${id}?view=check`, `Answer ${due === 1 ? "it" : "them"} ${arrow}`, "text-link")}</p>`;
    })
    .join("");
}

// Shows what a book is before the student has one, with the sizes of a real course.
function booksSection(courses, tests, books) {
  const withBooks = listed(courses)
    .filter(({ id }) => books.get(id))
    .toSorted((a, b) => enrollmentRank(a) - enrollmentRank(b));
  if (!withBooks.length) return "";
  const example = withBooks.find(({ id }) => id === "world") || withBooks[0];
  const { startPages } = books.get(example.id);
  const stage = (pages, label) =>
    `<li>${bookStack({ pages, startPages })}<span>${label}</span></li>`;
  const named = (list) => list.map(({ id, shortTitle }) => ({ id, title: shortTitle }));
  return `<section class="home-books" id="books" aria-labelledby="home-books-title">
    <div class="home-books-copy"><h2 id="home-books-title">A book that gets shorter</h2>
      <p>Each course and each test has a book with all of its reading. Answer correctly about a section on two different days, and the section folds to its main point. A miss opens it again, with the reason in the margin.</p>
      <p>When what is left fits on one page, print it. You are ready for the exam.</p></div>
    <ol class="home-books-stages" aria-label="The ${esc(example.shortTitle)} book as it gets shorter">${stage(startPages, `${startPages} pages on the first day`)}${stage(Math.round(startPages * 0.45), "Fewer after each section that you know")}${stage(1, "One page for the morning of the exam")}</ol>
    <details class="home-books-list" open><summary>Choose a book</summary><h3>AP courses</h3>${bookLinks(named(withBooks), books)}
      ${tests.length ? `<h3>PSAT and SAT</h3>${bookLinks(named(tests), books)}` : ""}</details>
  </section>`;
}

export function homePage({ courses, tests = [] }, recent = null, books = new Map()) {
  const work =
    recent && (Object.hasOwn(recent, "resume") || Object.hasOwn(recent, "items"))
      ? recent
      : recent
        ? {
            resume: {
              key: `quiz:${recent.quizId}`,
              kind: "quiz",
              route: `/quiz/${recent.quizId}`,
              title: "Practice quiz",
              detail: "Saved practice",
              active: true,
            },
            items: [],
          }
        : null;
  const resume = work?.resume;
  // Calculus BC repeats the Calculus AB topics, so they are counted once.
  const total = (field) =>
    courses.reduce((sum, course) => {
      const shared = courses.find((other) => other.id === course.includes);
      return sum + (course[field] || 0) - (shared?.[field] || 0);
    }, 0);
  const topics = total("readyTopicCount");
  const questions = total("questionCount");
  return `<div class="container">
    <section class="home-top" aria-labelledby="home-title">
      <div class="home-copy">
        <h1 id="home-title">Free lessons and practice for AP exams and the SAT</h1>
        <p class="home-intro">${topics ? `${number(topics)} AP topics and ${number(questions)} AP questions, plus` : "AP courses and"} a full PSAT and SAT section. Every incorrect answer includes an explanation. No account is required.</p>
        <div class="actions">${resume ? link(recentRoute(resume), "Resume", "btn") : link("/?section=courses", "Browse courses", "btn")}
          ${link("/test-prep", "PSAT and SAT practice", "btn secondary")}
        </div>
        ${books.size ? `<p class="home-book-line">Each course is also a book that gets shorter with each section that you know. ${link("/?section=books", "See how it works", "text-link")}</p>` : ""}
      </div>
      <div class="home-question" data-home-question aria-label="Sample question">${questionCard(0)}</div>
    </section>
    ${recentWorkSection(work)}
    <section class="home-courses" id="courses" aria-labelledby="courses-title">
      <div class="section-heading"><h2 id="courses-title">Courses</h2>${link("/courses", "Compare all courses", "text-link")}</div>
      ${booksDue([...courses, ...tests], books)}${shelf(courses, books)}
    </section>
    ${booksSection(courses, tests, books)}
    ${satSection()}
  </div>`;
}

export function courseListPage({ courses }) {
  const groups = new Map();
  for (const course of listed(courses)) {
    const subject = course.subject || "More courses";
    groups.set(subject, [...(groups.get(subject) || []), course]);
  }
  return `<div class="container">${breadcrumbs([["Home", "/"], ["Courses"]])}
    <div class="page-intro"><h1>Courses</h1><p>Units follow the College Board’s course descriptions.</p></div>
    <div class="course-index">${[...groups]
      .map(
        ([subject, list]) =>
          `<section aria-label="${esc(subject)}"><h2>${esc(subject)}</h2><ul>${list
            .map(
              (course) => `<li><a href="#/course/${esc(course.id)}" class="course-line">
        <span class="cover cover--small" data-cover="${coverKind(course.id)}">${coverArt(course.id)}</span>
        <span class="course-line-text"><span class="course-line-name">${esc(course.title)}</span>
        <span class="course-line-info">${esc(course.description)}</span>
        <span class="course-line-units">${isReady(course) ? courseSize(course) : "Coming soon"}</span></span></a></li>`,
            )
            .join("")}</ul></section>`,
      )
      .join("")}</div>
  </div>`;
}

// "AP Exam weighting 10–15%" becomes a figure and a bar. History units keep their dates.
function unitWeight(period = "") {
  const [, low, high] = period.match(/(\d+)\s*[–-]\s*(\d+)\s*%/) || [];
  if (!high) return `<span class="unit-when">${esc(period)}</span>`;
  return `<span class="unit-when"><span class="weight" aria-hidden="true"><i style="--low:${low};--high:${high}"></i></span>${low}–${high}% of the exam</span>`;
}

function unitRow(unit) {
  const ready = unit.status === "ready";
  const state = ready
    ? `${unit.topicCount} topics`
    : unit.termSets?.length
      ? "Terms only"
      : "Coming soon";
  return `<li><a href="#/unit/${esc(unit.id)}" class="unit-row ${ready ? "is-ready" : ""}">
    <span class="unit-number">${unit.number}</span><span class="unit-name">${esc(unit.title)}</span>
    ${unitWeight(unit.period)}<span class="unit-state">${state}</span></a></li>`;
}

// Mock exams appear only when a course has authored at least one.
function mockExamList(exams = []) {
  if (!exams.length) return "";
  const rows = exams
    .map((exam) => {
      const ready = exam.status === "ready";
      const hours = Math.floor(exam.minutes / 60);
      const minutes = exam.minutes % 60;
      const time =
        `${hours ? `${hours} h ` : ""}${minutes ? `${minutes} min` : ""}`.trim();
      const body = `<div><h3>${esc(exam.title)}</h3><p>${esc(exam.description)}</p><p class="muted">${esc(time)} · ${exam.sectionCount} parts${ready ? ` · ${exam.questionCount} multiple-choice questions` : ""}</p></div>${ready ? "" : '<span class="unit-state">In preparation</span>'}`;
      return ready
        ? `<a href="#/exam/${esc(exam.id)}" class="set-row is-ready">${body}</a>`
        : `<div class="set-row">${body}</div>`;
    })
    .join("");
  return `<h2 class="list-title">Full mock exams</h2><div class="set-list">${rows}</div>`;
}

const hasMcq = (unit) =>
  Boolean(unit?.mcq && (unit.mcq.unitQuizzes.length || unit.mcq.topicSets.length));

// The Multiple Choice section is separate from the topic pages. The course page links to it
// only when the course has multiple-choice sets.
function multipleChoiceRow(course, units) {
  const sets = units.filter(hasMcq);
  if (!sets.length) return "";
  const count = sets.reduce(
    (sum, unit) => sum + unit.mcq.unitQuizzes.length + unit.mcq.topicSets.length,
    0,
  );
  return `<h2 class="list-title">Multiple choice</h2><div class="set-list"><a href="#/mcq/${esc(course.id)}" class="set-row is-ready">
    <div><h3>Multiple-choice practice</h3><p>${count} four-choice sets by unit and by topic, each with a reason for every choice.</p></div></a></div>`;
}

export function coursePage({ course, units, exams = [], book = null }) {
  const firstTopic = course.firstTopic;
  if (!units.length && course.emptyShell) {
    return `<div class="container">${breadcrumbs([["Courses", "/courses"], [course.shortTitle]])}
      <div class="page-intro"><p class="eyebrow">${esc(course.period)} · Coming soon</p><h1>${esc(course.title)}</h1><p>${esc(course.description)}</p></div>
      <section class="empty-state course-empty-shell" aria-labelledby="course-empty-title"><h2 id="course-empty-title">No lessons or practice have been added yet.</h2><p>Lessons and practice will appear here when they are available.</p>${link("/courses", "Back to courses", "btn")}</section>
    </div>`;
  }
  const facts = [
    `${course.readyTopicCount} topics`,
    course.questionCount ? `${number(course.questionCount)} questions` : "",
  ].filter(Boolean);
  return `<div class="container">${breadcrumbs([["Courses", "/courses"], [course.shortTitle]])}
    <header class="course-head">${thickCover(cover(course, esc(course.shortTitle)), book)}
      <div><h1>${esc(course.title)}</h1><p class="course-head-text">${esc(course.description)}</p>
      <p class="course-head-facts">${facts.join(", ")}</p>
      ${firstTopic ? `<div class="actions">${link(`/topic/${firstTopic.id}`, `Start with ${esc(firstTopic.code)}, ${esc(firstTopic.title)}`, "btn")}</div>` : ""}
      ${coverCaption(course.id) ? `<p class="cover-caption">On the cover: ${esc(coverCaption(course.id))}</p>` : ""}</div>
    </header>
    ${bookRow(course.id, book, "All the reading in this course")}
    <h2 class="list-title">Units</h2>
    <ol class="unit-list">${units.map((unit) => unitRow(unit)).join("")}</ol>
    ${multipleChoiceRow(course, units)}
    ${mockExamList(exams)}
    ${
      course.readyTopicCount
        ? `<h2 class="list-title">Areas to improve</h2><div class="set-list"><a href="#/weak-spots?course=${esc(course.id)}" class="set-row is-ready">
    <div><h3>What to work on</h3><p>The sections that you miss most in each topic, and practice tests made from those questions.</p></div></a></div>`
        : ""
    }
  </div>`;
}

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
const writingSize = (quiz) =>
  quiz.exerciseType === "frq"
    ? `${plural(quiz.partCount, "part")}, ${plural(quiz.points, "point")}`
    : plural(quiz.partCount, "part");

export function unitPage(data, peekAttempt = () => null) {
  const { unit, topics } = data;
  const crumbs = contextCrumbs(data);
  crumbs[crumbs.length - 1] = [`Unit ${unit.number}`];
  const quizzes = unit.quizzes || [],
    writing = unit.writingQuizzes || [];
  const writingGroups = [
    ["SAQ", writing.filter((item) => item.exerciseType === "saq")],
    ["Essay", writing.filter((item) => item.exerciseType === "leq")],
    ["DBQ", writing.filter((item) => item.exerciseType === "dbq")],
    ["Skills", writing.filter((item) => item.exerciseType === "skill")],
    ["Free response", writing.filter((item) => item.exerciseType === "frq")],
  ].filter(([, items]) => items.length);
  // The AP-format Practice Test has its own link; other unit quizzes stay under
  // Unit quiz with the topic quizzes.
  const test = unit.practiceTest || null,
    practiceQuizzes = quizzes.filter((quiz) => quiz.practiceTest !== true);
  const practice =
    practiceQuizzes.length === 1
      ? `/quiz/${practiceQuizzes[0].id}`
      : `/unit/${unit.id}?section=practice`;
  const modes = [
    {
      title: "Practice test",
      text: test
        ? `${test.questionCount} multiple-choice questions in AP-style source sets.`
        : "An AP-style practice test will appear here.",
      path: test ? `/quiz/${test.id}` : "",
      available: Boolean(test),
    },
    {
      title: "Unit quiz",
      text: "Questions from every topic, each with an explanation.",
      path: practice,
      available: Boolean(practiceQuizzes.length || unit.topicQuizzes?.length),
    },
    ...(hasMcq(unit)
      ? [
          {
            title: "Multiple choice",
            text: `${unit.mcq.unitQuizzes.length + unit.mcq.topicSets.length} four-choice sets for this unit.`,
            path: `/mcq/${unit.id}`,
            available: true,
          },
        ]
      : []),
    {
      title: "Terms",
      text: unit.termSets.length
        ? `${unit.termSets.length} class sets. Lists and flashcards.`
        : "Class term sets will appear here.",
      path: `/terms/${unit.id}`,
      available: true,
      pending: !unit.termSets.length,
    },
    {
      title: "Writing practice",
      text: "Write a response and score it against the rubric.",
      path:
        writing.length === 1
          ? `/writing/${writing[0].id}`
          : `/unit/${unit.id}?section=writing`,
      available: writing.length > 0,
    },
    ...(unit.hasGuide
      ? [
          {
            title: "Study guide",
            text: "Timelines, comparisons, and reading prompts.",
            path: `/guide/${unit.id}`,
            available: true,
          },
          {
            title: "Maps and connections",
            text: "Trade routes, places, and the evidence that links them.",
            path: `/guide/${unit.id}?section=networks`,
            available: true,
          },
        ]
      : []),
  ];
  // Show what a student can open now, and say nothing about the rest.
  const open = modes.filter((mode) => mode.available && !mode.pending);
  // Practice and writing are already on this page. When there is nothing else to open,
  // they take the side column, and the list of links is only for phones.
  const onPage = ["Practice test", "Unit quiz", "Writing practice"];
  const simple = open.every((mode) => onPage.includes(mode.title));
  const [, low, high] = (unit.period || "").match(/(\d+)\s*[–-]\s*(\d+)\s*%/) || [];
  return `<div class="container unit-hub" data-cover="${coverKind(unit.courseId)}">${breadcrumbs(crumbs)}
    <header class="study-heading"><p class="unit-kicker">Unit ${unit.number}<span>${high ? `${low}–${high}% of the exam` : esc(unit.period)}</span></p>
      <h1>${esc(unit.title)}</h1>
      ${unit.description ? `<p class="hub-description">${esc(unit.description)}</p>` : ""}
    </header>
    <div class="unit-columns${simple ? " unit-columns--simple" : ""}">
    ${
      open.length
        ? `<nav class="unit-links" aria-label="Practice and study tools"><h2>In this unit</h2><ul>${open
            .map(
              (mode) =>
                `<li><a href="#${esc(mode.path)}">${esc(mode.title)}</a><p>${mode.text}</p></li>`,
            )
            .join("")}</ul></nav>`
        : ""
    }
    <section id="learn" class="hub-section" aria-labelledby="learn-title">
    <div class="section-heading"><h2 id="learn-title">Topics</h2>${topics.length ? link(`/print?course=${encodeURIComponent(unit.courseId)}&kind=unit&unit=${encodeURIComponent(unit.id)}`, "Print topics", "text-link") : ""}</div>
      <div class="topic-list">${topics
        .map((topic) => {
          const ready = unit.status === "ready" && topic.status === "ready",
            tag = ready ? "a" : "div";
          const when =
            /^Unit \d+$/.test(topic.period || "") || topic.period === unit.period
              ? ""
              : topic.period;
          return `<${tag} ${ready ? `href="#/topic/${esc(topic.id)}"` : ""} class="topic-row ${ready ? "ready" : ""}">
          <span class="topic-code">${esc(topic.code)}</span><div><h3>${esc(topic.title)}${when ? `, ${esc(when)}` : ""}</h3><p>${esc(topic.summary)}</p></div>
          ${ready ? "" : '<span class="unit-state">Coming soon</span>'}
        </${tag}>`;
        })
        .join("")}</div>
      ${topics.length ? "" : '<p class="study-empty">Lessons for this unit are being prepared.</p>'}
      ${simple ? `</section><section class="unit-side" aria-label="Practice for this unit">` : ""}
      <div id="practice" class="unit-tools">${test || practiceQuizzes.length || unit.topicQuizzes?.length ? '<h2 class="list-title">Practice</h2>' : ""}
        ${test ? `<div class="unit-tool"><h3>${esc(test.title)}</h3><p>${test.questionCount} questions. Each set of two to four questions is based on one source, as on the AP exam. Timing is not enforced.</p>${quizEntry(test, peekAttempt(test.id), "Start practice test")}</div>` : ""}
        ${practiceQuizzes.map((quiz) => `<div class="unit-tool"><h3>${esc(quiz.title)}</h3><p>${quiz.selections.reduce((sum, selection) => sum + selection.questionIds.length, 0)} questions from across the unit.</p>${quizEntry(quiz, peekAttempt(quiz.id), "Start unit practice")}</div>`).join("")}
        ${!practiceQuizzes.length ? (unit.topicQuizzes || []).map((quiz) => `<div class="unit-tool"><h3>${esc(quiz.title)}</h3>${quizEntry(quiz, peekAttempt(quiz.id))}</div>`).join("") : ""}
      </div>
      <div id="writing" class="unit-tools writing-groups">${writing.length ? `<h2 class="list-title">${writing.every((item) => item.exerciseType === "frq") ? "Free response" : "Writing"}</h2>` : ""}${writingGroups.map(([group, items]) => `<section class="writing-group">${writingGroups.length > 1 ? `<h3 class="group-name">${group}</h3>` : ""}${items.map((quiz) => `<div class="unit-tool writing-tool"><h3>${esc(quiz.topic || quiz.title)}</h3><p>${quiz.exerciseType === "dbq" && quiz.availability === "blocked" ? "Blocked pending source verification." : writingSize(quiz)}</p>${quiz.availability === "blocked" ? `<span class="muted">Unavailable until verified documents are added.</span>` : link(`/writing/${quiz.id}`, "Open", "btn secondary")}</div>`).join("")}</section>`).join("")}</div>
    </section>
    </div>
  </div>`;
}

// Multiple-choice sets, by unit. The course page opens every unit; a unit's own page opens one.
export function mcqPage(data, peekAttempt = () => null) {
  const { course } = data;
  const single = Boolean(data.unit);
  const units = (single ? [data.unit] : data.units).filter(hasMcq);
  const crumbs = [
    ["Courses", "/courses"],
    [course.shortTitle, `/course/${course.id}`],
    ...(single ? [[`Unit ${data.unit.number}`, `/unit/${data.unit.id}`]] : []),
    ["Multiple choice"],
  ];
  const sets = (list, kind) =>
    list
      .map(
        (quiz) =>
          `<div class="unit-tool">${kind ? `<p class="eyebrow">${esc(kind(quiz))}</p>` : ""}<h3>${esc(quiz.title)}</h3><p>${quiz.questionCount} questions. Select an answer, check it, and read an analysis of each choice.</p>${quizEntry(quiz, peekAttempt(quiz.id), "Start set")}</div>`,
      )
      .join("");
  const body = units.length
    ? units
        .map(
          (
            unit,
          ) => `<section class="hub-section mcq-unit" id="mcq-${esc(unit.id)}" aria-labelledby="mcq-${esc(unit.id)}-title">
      <div class="section-heading"><h2 id="mcq-${esc(unit.id)}-title">Unit ${unit.number}: ${esc(unit.title)}</h2>${single ? "" : link(`/unit/${unit.id}`, "Open unit", "text-link")}</div>
      ${unit.mcq.unitQuizzes.length ? `<div class="unit-tools">${sets(unit.mcq.unitQuizzes, () => "Whole unit")}</div>` : ""}
      ${unit.mcq.topicSets.length ? `<div class="unit-tools mcq-topics">${sets(unit.mcq.topicSets, (quiz) => `Topic ${quiz.code}`)}</div>` : ""}
    </section>`,
        )
        .join("")
    : '<p class="study-empty">Multiple-choice sets will appear here when they are available.</p>';
  return `<div class="container mcq-hub">${breadcrumbs(crumbs)}
    <header class="study-heading"><p class="eyebrow">${single ? `Unit ${data.unit.number}` : esc(course.shortTitle)} · Multiple choice</p>
      <h1>Multiple choice</h1><p>Four-choice sets for efficient practice. Typed-answer practice is on each topic page and in the unit practice.</p></header>
    ${body}
  </div>`;
}
