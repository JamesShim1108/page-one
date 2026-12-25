import {
  escapeHtml as esc,
  link,
  arrow,
  badge,
  breadcrumbs,
  contextCrumbs,
  quizEntry,
} from "../ui.js";
import { icon } from "../icons.js";

// One tile per course, and the whole tile is the link. The detail line shows on the
// Courses page; the home page keeps only the name and what is ready.
function courseTile(course, detail) {
  const available = course.status === "ready" && course.readyTopicCount > 0;
  const status = available
    ? badge("ready", `${course.readyTopicCount} topics`)
    : badge("soon", "Coming soon");
  return `<li><a class="course-tile ${available ? "is-ready" : ""}" href="#/course/${esc(course.id)}">
    <span class="course-tile-name">${esc(course.title)}</span>
    <span class="course-tile-period">${esc(course.period)}</span>
    ${detail ? `<span class="course-tile-info">${esc(course.description)}</span>` : ""}
    <span class="course-tile-foot">${status}${arrow}</span></a></li>`;
}

// Courses grouped by subject. Within a subject, courses with lessons come first.
function courseGroups(courses, { detail = false, level = "h2" } = {}) {
  const groups = new Map();
  for (const course of courses) {
    if (course.status !== "ready" && course.emptyShell !== true) continue;
    const subject = course.subject || "More courses";
    groups.set(subject, [...(groups.get(subject) || []), course]);
  }
  const ready = (course) => (course.readyTopicCount > 0 ? 0 : 1);
  return `<div class="course-groups ${detail ? "course-groups--detail" : ""}">${[
    ...groups,
  ]
    .map(
      ([subject, list]) =>
        `<section class="course-group"><${level}>${esc(subject)}</${level}><ul class="course-tiles">${list
          .toSorted((a, b) => ready(a) - ready(b))
          .map((course) => courseTile(course, detail))
          .join("")}</ul></section>`,
    )
    .join("")}</div>`;
}

function coursePreview(courses) {
  const available = courses
    .filter((course) => course.status === "ready" && course.readyTopicCount > 0)
    .slice(0, 6);
  if (!available.length) return "";
  const cycle = Math.max(2, available.length);
  const cards = Array.from({ length: cycle * 3 + 1 }, (_, index) => {
    const course = available[index % available.length];
    return `<div class="preview-card preview-course${index === cycle * 2 ? " is-active" : ""}">
      <div class="preview-meta"><span class="preview-code">${esc(course.shortTitle)}</span><span class="preview-label">${icon("check", "pill-icon")}<span class="visually-hidden">Available now</span></span></div>
      <h3>${esc(course.title)}</h3><p class="preview-period">${esc(course.period)}</p>
      <p class="preview-description">${esc(course.previewDescription || course.description)}</p>
      <div class="preview-foot">${icon("book")}<span>${course.readyTopicCount} topics</span></div>
    </div>`;
  }).join("");
  return `<aside class="course-preview" aria-label="Available courses" data-cycle-length="${cycle}">
    <div class="preview-toolbar"><span></span>
      <button type="button" class="preview-pause" data-action="toggle-preview" aria-pressed="false" aria-controls="course-preview-track" aria-label="Pause animation" title="Pause animation">
        <svg class="preview-icon preview-icon-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12M16 6v12"/></svg>
        <svg class="preview-icon preview-icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6Z"/></svg>
      </button>
    </div>
    <p class="visually-hidden">Available courses: ${esc(available.map((course) => course.title).join(", "))}.</p>
    <div class="preview-viewport" aria-hidden="true"><div class="preview-track" id="course-preview-track">${cards}</div></div>
    <p class="preview-caption">${available.length === 1 ? `${esc(available[0].title)} is available now. More courses are coming.` : "Find your next course below."}</p>
  </aside>`;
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
    <div class="section-heading"><div><p class="eyebrow">${resume ? "YOUR SAVED PLACE" : "YOUR RECENT WORK"}</p><h2 id="recent-work-title">${resume ? "Continue where you left off" : "Recently opened"}</h2></div>${items.length ? '<button type="button" class="text-button" data-action="clear-recents">Clear recent</button>' : ""}</div>
    ${resume ? `<article class="recent-work-resume"><div><p class="eyebrow">${recentLabel(resume)}</p><h3>${esc(resume.title)}</h3><p>${esc(resume.detail || "Saved work ready to continue")}</p></div>${link(recentRoute(resume), `Resume ${arrow}`, "btn")}</article>` : ""}
    ${alternatives.length ? `<div class="recent-work-grid" aria-label="Recent destinations">${alternatives.map(recentCard).join("")}</div>` : ""}
  </section>`;
}

// One real question on the home page: answering is the fastest way to see what
// the site does.
const HOME_QUESTION = {
  text: "Halley’s Comet last passed Earth in ______ will return in 2061.",
  options: ["1986, it", "1986; it", "1986 it"],
  correct: 1,
  notes: [
    "Two complete sentences cannot be joined by only a comma.",
    "Right. Both sides can stand alone, so a semicolon can join them.",
    "With no mark, two complete sentences run together.",
  ],
};

function satBand() {
  return `<section class="home-sat" aria-labelledby="home-sat-title">
    <div><p class="eyebrow">PSAT 8/9, PSAT 10, PSAT/NMSQT, SAT</p><h2 id="home-sat-title">Ten questions a day, picked for you</h2>
      <p>Mixed sets that find your weak skills, bring back what you missed, and explain every choice.</p>
      <div class="actions">${link("/test-practice/sat?mode=smart", `Start 10 SAT questions ${arrow}`, "btn")}${link("/test-prep", "Choose a test", "text-link")}</div></div>
    <div class="home-sat-card" data-home-question><p>${esc(HOME_QUESTION.text)}</p>
      <ol>${HOME_QUESTION.options.map((option, index) => `<li><button type="button" data-home-option="${index}">${esc(option)}</button></li>`).join("")}</ol>
      <p data-home-note aria-live="polite">Try one: which punctuation is correct?</p></div>
  </section>`;
}

export function enhanceHome(root) {
  const card = root.querySelector("[data-home-question]");
  if (!card) return () => {};
  const onClick = (event) => {
    const button = event.target.closest("[data-home-option]");
    if (!button) return;
    const index = Number(button.dataset.homeOption);
    button.classList.add(index === HOME_QUESTION.correct ? "is-right" : "is-wrong");
    card.querySelector("[data-home-note]").textContent = HOME_QUESTION.notes[index];
  };
  card.addEventListener("click", onClick);
  return () => card.removeEventListener("click", onClick);
}

export function homePage({ courses }, recent = null) {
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
  return `<div class="container">
    <section class="home-top" aria-labelledby="home-title">
      <div class="home-copy"><p class="eyebrow">A little learning, every day</p>
        <h1 id="home-title">Courses.<br><em>Your pace.</em></h1>
        <p class="home-intro">Lessons, key terms, and practice in one place. Understand the concepts, test what you know, and find what to review next.</p>
        <div class="actions">${resume ? link(resume.route, `Resume ${arrow}`, "btn") : link("/?section=courses", `Browse courses ${arrow}`, "btn")}
          ${link("/session", `Build a short session ${arrow}`, "text-link")}
        </div>
        <p class="access-note"><span>${icon("unlock")}Free access</span><span>${icon("person")}No account needed</span></p>
      </div>${coursePreview(courses)}
    </section>
    ${recentWorkSection(work)}
    ${satBand()}
    <section class="home-courses" id="courses" aria-labelledby="courses-title">
      <div class="section-heading"><h2 id="courses-title">Find your next chapter</h2>${link("/courses", `View all courses ${arrow}`, "text-link")}</div>
      ${courseGroups(courses, { level: "h3" })}
    </section>
    <section class="how-section"><div class="section-heading"><h2>A little learning. A clearer next step.</h2></div>
      <div class="step-grid">${[
        [
          "Understand the idea",
          "Short explanations, useful terms, and connections that make the facts stick.",
        ],
        [
          "Put it into practice",
          "One question at a time, with an explanation after every answer.",
        ],
        [
          "Know what to revisit",
          "See which concepts went well and which deserve another look.",
        ],
      ]
        .map(
          ([title, text], index) =>
            `<div class="step"><div class="step-index"><span class="visually-hidden">Step ${index + 1}</span>${icon(["book", "pen", "refresh"][index])}</div><div><h3>${title}</h3><p>${text}</p></div></div>`,
        )
        .join("")}</div>
    </section>
  </div>`;
}

export function courseListPage({ courses }) {
  return `<div class="container">${breadcrumbs([["Home", "/"], ["Courses"]])}
    <div class="page-intro"><p class="eyebrow">Choose your starting point</p><h1>Your course. Your pace.</h1><p>Start with a topic, understand the connections, and test what you know.</p></div>
    ${courseGroups(courses, { detail: true })}
  </div>`;
}

function unitStatus(unit, ready) {
  if (ready) return badge("ready", `${unit.topicCount} topics`);
  if (unit.termSets?.length) return badge("ready", "Terms", "cards");
  return badge("soon");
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
      const body = `<div><h3>${esc(exam.title)}</h3><p>${esc(exam.description)}</p><p class="muted">${esc(time)} · ${exam.sectionCount} parts${ready ? ` · ${exam.questionCount} multiple-choice questions` : ""}</p></div><div class="status">${badge(ready ? "ready" : "soon", ready ? "Available now" : "In preparation")}${ready ? `<span class="big-arrow" aria-hidden="true">${icon("arrow")}</span>` : ""}</div>`;
      return ready
        ? `<a href="#/exam/${esc(exam.id)}" class="unit-row is-ready exam-row">${body}</a>`
        : `<div class="unit-row exam-row">${body}</div>`;
    })
    .join("");
  return `<div class="section-heading"><h2>Full mock exams</h2></div><div class="unit-list">${rows}</div>`;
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
  return `<div class="section-heading"><h2>Multiple choice</h2></div><div class="unit-list"><a href="#/mcq/${esc(course.id)}" class="unit-row is-ready">
    <span class="unit-number">MC</span><div><h3>Multiple-choice practice</h3><p>${count} four-choice sets by unit and by topic, each with a reason for every choice.</p></div>
    <div class="status"><span class="big-arrow" aria-hidden="true">${icon("arrow")}</span></div></a></div>`;
}

export function coursePage({ course, units, exams = [] }) {
  const firstTopic = course.firstTopic;
  if (!units.length && course.emptyShell) {
    return `<div class="container">${breadcrumbs([["Courses", "/courses"], [course.shortTitle]])}
      <div class="page-intro"><p class="eyebrow">${esc(course.period)} · Coming soon</p><h1>${esc(course.title)}</h1><p>${esc(course.description)}</p></div>
      <section class="empty-state course-empty-shell" aria-labelledby="course-empty-title"><p class="eyebrow">COMING SOON</p><h2 id="course-empty-title">No lessons or practice have been added yet.</h2><p>Lessons and practice will appear here when they are available.</p>${link("/courses", "Back to courses", "btn")}</section>
    </div>`;
  }
  return `<div class="container">${breadcrumbs([["Courses", "/courses"], [course.shortTitle]])}
    <div class="page-intro"><p class="eyebrow">${esc(course.period)} · ${units.length} units</p><h1>${esc(course.title)}</h1><p>${esc(course.description)}</p></div>
    <div class="course-layout"><div><div class="section-heading"><h2>Explore the units</h2></div>
      <div class="unit-list">${units
        .map((unit) => {
          const ready = unit.status === "ready";
          return `<a href="#/unit/${esc(unit.id)}" class="unit-row is-ready">
          <span class="unit-number">${String(unit.number).padStart(2, "0")}</span><div><h3>${esc(unit.title)}</h3><p>${esc(unit.period)}</p></div>
          <div class="status">${unitStatus(unit, ready)}<span class="big-arrow" aria-hidden="true">${icon("arrow")}</span></div>
        </a>`;
        })
        .join("")}</div>
      ${multipleChoiceRow(course, units)}
      ${mockExamList(exams)}
    </div><aside class="side-note"><p class="eyebrow">Start small</p><h3>One topic is enough for today.</h3>
      ${firstTopic ? `<p>${esc(firstTopic.summary)}</p>${link(`/topic/${firstTopic.id}`, `Start Topic ${esc(firstTopic.code)} ${arrow}`, "btn")}` : "<p>Lessons are being prepared.</p>"}
    </aside></div>
  </div>`;
}

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
const writingSize = (quiz) =>
  quiz.exerciseType === "frq"
    ? `${plural(quiz.partCount, "part")}, ${plural(quiz.points, "point")}. Score yourself with the rubric.`
    : `${plural(quiz.partCount, "response field")}. Untimed practice with self-assessment.`;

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
  // The AP-format Practice Test has its own card; other unit quizzes stay under
  // Practice Quiz with the topic quizzes.
  const test = unit.practiceTest || null,
    practiceQuizzes = quizzes.filter((quiz) => quiz.practiceTest !== true);
  const practice =
    practiceQuizzes.length === 1
      ? `/quiz/${practiceQuizzes[0].id}`
      : `/unit/${unit.id}?section=practice`;
  const modes = [
    {
      title: "Practice Test",
      number: "01",
      icon: "clipboard",
      text: test
        ? `${test.questionCount} multiple-choice questions in AP-style source sets.`
        : "An AP-style practice test will appear here.",
      path: test ? `/quiz/${test.id}` : "",
      available: Boolean(test),
    },
    {
      title: "Practice Quiz",
      number: "02",
      icon: "target",
      text: "Check your understanding and find what to review.",
      path: practice,
      available: Boolean(practiceQuizzes.length || unit.topicQuizzes?.length),
    },
    ...(hasMcq(unit)
      ? [
          {
            title: "Multiple Choice",
            number: "",
            icon: "list",
            text: `${unit.mcq.unitQuizzes.length + unit.mcq.topicSets.length} four-choice sets for this unit.`,
            path: `/mcq/${unit.id}`,
            available: true,
          },
        ]
      : []),
    {
      title: "Terms",
      number: "03",
      icon: "cards",
      text: unit.termSets.length
        ? `${unit.termSets.length} class sets. Lists and flashcards.`
        : "Class term sets will appear here.",
      path: `/terms/${unit.id}`,
      available: true,
      pending: !unit.termSets.length,
    },
    {
      title: "Writing Practice",
      number: "04",
      icon: "pen",
      text: "Practice a response and review your reasoning.",
      path:
        writing.length === 1
          ? `/writing/${writing[0].id}`
          : `/unit/${unit.id}?section=writing`,
      available: writing.length > 0,
    },
    {
      title: "Reading / Learn",
      number: "05",
      icon: "book",
      text: "Explore the lessons, one topic at a time.",
      path: `/unit/${unit.id}?section=learn`,
      available: unit.topicCount > 0,
    },
    ...(unit.hasGuide
      ? [
          {
            title: "Study Guide",
            number: "06",
            icon: "list",
            text: "Timelines, comparisons, and reading prompts.",
            path: `/guide/${unit.id}`,
            available: true,
          },
          {
            title: "Maps & Connections",
            number: "07",
            icon: "map",
            text: "Explore places, routes, seasonal planning, and evidence connections.",
            path: `/guide/${unit.id}?section=networks`,
            available: true,
          },
        ]
      : []),
  ];
  // What a student can open now comes first.
  modes.sort(
    (a, b) =>
      Number(Boolean(!a.available || a.pending)) -
      Number(Boolean(!b.available || b.pending)),
  );
  modes.forEach((mode, index) => {
    mode.number = String(index + 1).padStart(2, "0");
  });
  return `<div class="container unit-hub">${breadcrumbs(crumbs)}
    <header class="study-heading"><p class="eyebrow">Unit ${unit.number} · ${esc(unit.period)} · Study Hub</p>
      <h1>${esc(unit.title)}</h1><p>What do you want to practice?</p>
      <div class="actions">${link(`/print?course=${encodeURIComponent(unit.courseId)}&kind=unit&unit=${encodeURIComponent(unit.id)}`, "Print selected topics", "btn secondary")}</div>
    </header>
    <nav class="study-mode-grid" aria-label="Unit study modes">${modes
      .map((mode) => {
        const state = !mode.available
          ? `${icon("clock")}<span class="visually-hidden">Coming soon</span>`
          : mode.pending
            ? `${icon("clock")}<span class="visually-hidden">No sets yet</span>`
            : `<span class="visually-hidden">Open</span>${arrow}`;
        const body = `<span class="mode-head">${icon(mode.icon, "mode-icon")}<span class="eyebrow">${mode.number}</span></span><h2>${mode.title}</h2><p>${mode.text}</p><span class="study-mode__entry">${state}</span>`;
        return mode.available
          ? `<a class="study-mode" href="#${esc(mode.path)}">${body}</a>`
          : `<div class="study-mode study-mode--soon" aria-disabled="true">${body}</div>`;
      })
      .join("")}</nav>
    ${unit.description ? `<p class="hub-description">${esc(unit.description)}</p>` : '<p class="hub-description">More study modes will become available as this unit is prepared.</p>'}
    <section id="learn" class="hub-section" aria-labelledby="learn-title">
    <div class="course-layout"><div><div class="section-heading"><h2 id="learn-title">Choose a topic</h2><small class="muted flow" role="img" aria-label="Learn, review, then practice">${icon("book")}${arrow}${icon("refresh")}${arrow}${icon("target")}</small></div>
      <div class="topic-list">${topics
        .map((topic) => {
          const ready = unit.status === "ready" && topic.status === "ready",
            tag = ready ? "a" : "div";
          return `<${tag} ${ready ? `href="#/topic/${esc(topic.id)}"` : ""} class="topic-row ${ready ? "ready" : ""}">
          <div><h3>${esc(topic.title)}, ${esc(topic.period)}</h3><p>${esc(topic.summary)}</p></div>
          ${ready ? `<span class="big-arrow" aria-hidden="true">${icon("arrow")}</span>` : badge("soon")}
        </${tag}>`;
        })
        .join("")}</div>
      ${topics.length ? "" : '<p class="study-empty">Lessons for this unit are being prepared.</p>'}
      <div id="practice" class="unit-tools">
        ${test ? `<div class="unit-tool"><p class="eyebrow">${icon("clipboard")}<span class="visually-hidden">Practice test</span></p><h3>${esc(test.title)}</h3><p>${test.questionCount} questions. Each set of two to four questions is based on one source, as on the AP exam. Timing is not enforced.</p>${quizEntry(test, peekAttempt(test.id), "Start practice test")}</div>` : ""}
        ${practiceQuizzes.map((quiz) => `<div class="unit-tool"><p class="eyebrow">${icon("target")}<span class="visually-hidden">Practice</span></p><h3>${esc(quiz.title)}</h3><p>${quiz.selections.reduce((sum, selection) => sum + selection.questionIds.length, 0)} questions selected from the Unit ${unit.number} question banks.</p>${quizEntry(quiz, peekAttempt(quiz.id), "Start unit practice")}</div>`).join("")}
        ${!practiceQuizzes.length ? (unit.topicQuizzes || []).map((quiz) => `<div class="unit-tool"><h3>${esc(quiz.title)}</h3>${quizEntry(quiz, peekAttempt(quiz.id))}</div>`).join("") : ""}
      </div>
      <div id="writing" class="unit-tools writing-groups">${writingGroups.map(([group, items]) => `<section class="writing-group"><p class="eyebrow">${group}</p>${items.map((quiz) => `<div class="unit-tool writing-tool"><h3>${esc(quiz.title)}</h3><p>${quiz.exerciseType === "dbq" && quiz.availability === "blocked" ? "Blocked pending source verification." : writingSize(quiz)}</p>${quiz.availability === "blocked" ? `<span class="muted">Unavailable until verified documents are added.</span>` : link(`/writing/${quiz.id}`, quiz.exerciseType === "frq" ? "Open question" : "Open writing practice", "btn")}</div>`).join("")}</section>`).join("")}</div>
    </div><aside class="side-note"><p class="eyebrow">Make the connection</p><h3>Explain it in your own words.</h3><p>Compare ideas across topics and support your explanation with specific evidence.</p></aside></div>
    </section>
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
          `<div class="unit-tool">${kind ? `<p class="eyebrow">${esc(kind(quiz))}</p>` : ""}<h3>${esc(quiz.title)}</h3><p>${quiz.questionCount} questions. Choose an answer, check it, and read why each choice fits or misses.</p>${quizEntry(quiz, peekAttempt(quiz.id), "Start set")}</div>`,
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
      <h1>Multiple choice</h1><p>Four-choice sets for when you want quick selection practice. Typed-answer practice is on each topic page and in the unit practice.</p></header>
    ${body}
  </div>`;
}
