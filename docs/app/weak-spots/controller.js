// The Areas to improve page: one tab for each topic of a course or test, the sections that
// need the most work, and a practice test made only of questions the student has missed.
import { createQuizController } from "../quiz/controller.js";
import { createProgressStore } from "../test-prep/progress.js";
import { arrow, link } from "../ui.js";
import {
  isWeak,
  rankSections,
  sectionKey,
  weakCounts,
  weakRecords,
  weakTestIds,
} from "./rank.js";
import { courseRecords, testRecords } from "./records.js";
import { startButtons, weakSpotsPage, weakSpotsPath } from "./views.js";

const ready = (course) => course.status === "ready" && course.readyTopicCount > 0;
const inTopic = (records, topic) =>
  topic ? records.filter((record) => record.topicId === topic.id) : records;

// The course or test that the student worked on last.
export function latestScope(summaries, progress) {
  const [attempt] = summaries;
  const attemptAt = Date.parse(attempt?.completedAt || attempt?.startedAt || "") || 0;
  const testAt = Math.max(
    0,
    ...Object.values(progress.items).map((item) => item.last || 0),
  );
  if (!attemptAt && !testAt) return attempt?.courseId || "";
  return testAt > attemptAt ? "sat" : attempt.courseId;
}

// Current questions for these records. A saved answer to a question that has since been
// removed from the site is left out.
async function loadQuestions(content, courseId, records, topicIds) {
  const data = await content.sessionContent(courseId, topicIds);
  const questions = new Map();
  const concepts = {};
  const assets = {};
  const add = (bank) => {
    for (const question of bank?.questions || [])
      if (!questions.has(question.id)) questions.set(question.id, question);
    for (const concept of Object.values(bank?.concepts || {}))
      concepts[sectionKey(concept.topicId, concept.id)] = concept;
    Object.assign(assets, bank?.assets || {});
  };
  (data?.banks || []).forEach(add);
  // Multiple-choice sets have banks of their own, outside the topic banks.
  const others = new Set(
    records
      .filter((record) => !questions.has(record.id))
      .flatMap((record) => record.quizIds),
  );
  const pages = await Promise.all([...others].map((id) => content.page("quiz", id)));
  pages.forEach((page) => add(page?.bank));
  return { questions, concepts, assets, revision: data?.ledger?.revision || "" };
}

async function coursePageState({ content, attemptStore, course, route }) {
  const { units, ledger } = await content.sessionData(course.id);
  const topics = new Map(
    (ledger.pools || []).map((pool) => [
      pool.topicId,
      { id: pool.topicId, unitId: pool.unitId, code: pool.code, title: pool.title },
    ]),
  );
  const topic = topics.get(route.params.get("topic")) || null;
  const saved = courseRecords(attemptStore.list({ courseId: course.id })).filter(
    (record) => topics.has(record.topicId),
  );
  const weak = weakRecords(saved);
  const bank = await loadQuestions(content, course.id, weak, [
    ...new Set([...weak.map((record) => record.topicId), ...(topic ? [topic.id] : [])]),
  ]);
  const records = saved.filter(
    (record) => !isWeak(record) || bank.questions.has(record.id),
  );
  const sections = Object.values(bank.concepts)
    .filter((concept) => !topic || concept.topicId === topic.id)
    .map((concept) => ({
      id: concept.id,
      topicId: concept.topicId,
      title: concept.title,
      topicLabel: `${topics.get(concept.topicId)?.code} ${topics.get(concept.topicId)?.title}`,
      path: `/topic/${concept.topicId}?section=${encodeURIComponent(concept.section)}`,
      linkLabel: "Read this section",
    }));
  const scoped = inTopic(records, topic);
  return {
    scope: { id: course.id, title: course.title, shortTitle: course.shortTitle },
    groups: units
      .map((unit) => ({
        title: `${unit.number}. ${unit.title}`,
        topics: [...topics.values()].filter((item) => item.unitId === unit.id),
      }))
      .filter((group) => group.topics.length),
    topic,
    counts: weakCounts(records),
    sections: rankSections(sections, scoped),
    answered: scoped.length,
    weakCount: weakRecords(scoped).length,
    testIds: weakTestIds(scoped),
    startActions: startButtons,
    emptyAction: topic
      ? link(`/topic/${topic.id}?section=practice`, `Practice this topic ${arrow}`, "btn")
      : link(`/course/${course.id}`, `Open ${course.shortTitle} ${arrow}`, "btn"),
    bank,
  };
}

function testPageState({ test, items, route }) {
  const progress = createProgressStore().value;
  const groups = test.sections.map((section) => ({
    title: section.title,
    topics: section.domains.map((domain) => ({ id: domain.id, title: domain.title })),
  }));
  const topic =
    groups
      .flatMap((group) => group.topics)
      .find((item) => item.id === route.params.get("topic")) || null;
  const records = testRecords(items, test, progress);
  const scoped = inTopic(records, topic);
  const sections = test.sections
    .flatMap((section) => section.domains)
    .filter((domain) => !topic || domain.id === topic.id)
    .flatMap((domain) =>
      domain.skills.map((skill) => ({
        id: skill.id,
        topicId: domain.id,
        title: skill.title,
        topicLabel: domain.title,
        path: `/test-skill/${test.id}?skill=${skill.id}`,
        linkLabel: "Open the lesson",
      })),
    );
  const domain = topic ? `&domain=${topic.id}` : "";
  return {
    scope: { id: test.id, title: test.title, shortTitle: test.title },
    groups,
    topic,
    counts: weakCounts(records),
    sections: rankSections(sections, scoped),
    answered: scoped.length,
    weakCount: weakRecords(scoped).length,
    testIds: weakTestIds(scoped),
    startActions: link(
      `/test-practice/${test.id}?mode=retest${domain}`,
      `Start practice test ${arrow}`,
      "btn",
    ),
    emptyAction: link(
      `/test-practice/${test.id}?${topic ? `domain=${topic.id}` : "mode=smart"}`,
      `${topic ? "Practice this topic" : "Start 10 questions"} ${arrow}`,
      "btn",
    ),
  };
}

function quizData(state, course, quizId, questionIds, questions, assets, revision) {
  const { scope, topic, bank } = state;
  const topicId = topic?.id || "";
  const quiz = {
    id: quizId,
    courseId: scope.id,
    unitId: "weakspots",
    title: `${topic ? topic.title : scope.shortTitle}: missed questions`,
    quizType: "custom",
    questionIds,
  };
  const path = (attemptId, view, extra = {}) =>
    weakSpotsPath(scope.id, topicId, { attempt: attemptId, view, ...extra });
  const publicPath = topicId ? `/topic/${topicId}` : `/course/${scope.id}`;
  return {
    course,
    unit: { id: "weakspots", number: "", title: "Areas to improve", writingQuizzes: [] },
    topic: null,
    quiz,
    // Made from one student's misses, so there is nothing to share or print.
    personal: { label: "Areas to improve", back: "Back to areas to improve" },
    bank: {
      questions,
      assets,
      concepts: bank.concepts,
      quizzes: [quiz],
      courseId: scope.id,
      revision,
    },
    breadcrumbs: [
      ["Areas to improve", weakSpotsPath(scope.id)],
      ...(topic ? [[topic.code || topic.title, weakSpotsPath(scope.id, topicId)]] : []),
    ],
    routes: {
      quiz: (_, attemptId) => path(attemptId, "quiz"),
      results: (_, attemptId, filters = [], topicFilter = "") =>
        path(attemptId, "results", {
          filter: filters.join(","),
          resultTopic: topicFilter,
        }),
      back: () => weakSpotsPath(scope.id, topicId),
      review: () => weakSpotsPath(scope.id, topicId),
      share: () => publicPath,
    },
    attemptOptions: {
      trackExposure: true,
      shuffleQuestions: true,
      provenance: { kind: "weak-spots", scopeId: scope.id, topicId },
    },
  };
}

export async function createWeakSpotsController({
  content,
  attemptStore,
  route,
  navigate,
  repaint = () => {},
  recent = null,
}) {
  const [{ courses }, { testPrep }] = await Promise.all([
    content.page("courses"),
    content.page("test-prep"),
  ]);
  const choices = { courses: courses.filter(ready), tests: testPrep.tests };
  const has = (id) => [...choices.courses, ...choices.tests].some((x) => x.id === id);
  const wanted = [
    route.params.get("course"),
    latestScope(attemptStore.listSummaries(), createProgressStore().value),
  ].find((id) => id && has(id));
  const course = choices.tests.some((test) => test.id === wanted)
    ? null
    : choices.courses.find((item) => item.id === wanted) || choices.courses[0];
  const state = course
    ? await coursePageState({ content, attemptStore, course, route })
    : testPageState({ ...(await content.page("test-prep", wanted)), route });
  const quizId = `weakspots-${state.topic?.id || state.scope.id}`;
  let notice = "";
  const quizFor = (data, options = {}) =>
    createQuizController(data, attemptStore, {
      navigate,
      repaint,
      recent,
      routes: data.routes,
      attemptOptions: data.attemptOptions,
      ...options,
    });

  // A saved test keeps its own copy of the questions, so it opens as it was taken.
  let quiz = null;
  const attemptId = route.params.get("attempt");
  const saved = course && attemptId ? attemptStore.getByAttemptId(attemptId) : null;
  if (saved?.quizId === quizId) {
    const { questions = [], assets = {} } = saved.questionSnapshot || {};
    const data = quizData(
      state,
      course,
      quizId,
      [...saved.orderedQuestionIds],
      questions,
      assets,
      saved.contentRevision,
    );
    quiz = quizFor(data, {
      attemptId,
      resultFilter: route.params.get("filter"),
      resultTopic: route.params.get("resultTopic"),
    });
  }

  function start(mode) {
    const { questions, assets, revision } = state.bank;
    const data = quizData(
      state,
      course,
      quizId,
      state.testIds,
      state.testIds.map((id) => questions.get(id)),
      assets,
      revision,
    );
    const attempt = quizFor(data).start(data.quiz.id, mode, "custom", state.testIds);
    if (attempt) navigate(data.routes.quiz(data.quiz.id, attempt.attemptId));
    else {
      notice = "This test could not start. Reload the page and try again.";
      repaint();
    }
  }

  function activePath() {
    if (!course) return "";
    const [open] = attemptStore.listSummaries({ quizId, status: "active" });
    return open
      ? weakSpotsPath(course.id, state.topic?.id, {
          attempt: open.attemptId,
          view: "quiz",
        })
      : "";
  }

  return {
    quiz,
    title: state.topic ? `Areas to improve · ${state.topic.title}` : "Areas to improve",
    page() {
      if (quiz) {
        quiz.expose();
        return route.params.get("view") === "results" ? quiz.results() : quiz.page();
      }
      return weakSpotsPage({
        ...choices,
        ...state,
        testCount: state.testIds.length,
        active: activePath(),
        notice,
      });
    },
    submit: () => false,
    change(event) {
      if (!event.target.matches?.("[data-weak-course]")) return false;
      navigate(weakSpotsPath(event.target.value));
      return true;
    },
    click(event) {
      const button = event.target.closest?.("[data-weak-start]");
      if (!button) return false;
      start(button.dataset.weakStart === "test" ? "test" : "practice");
      return true;
    },
  };
}
