// What the book needs to know about a course: its names, its links, and how to load its
// lessons and questions. test-material.js gives the same for a PSAT or SAT test.
import { renderBlocks } from "../blocks.js";
import { bookText } from "../typography.js";
import { escapeHtml as esc } from "../ui.js";
import { joinAnswers } from "./engine.js";
import { kindOf } from "./questions.js";
import { bookAnswer, quizAnswers } from "./store.js";

export function courseMaterial({ content, course, store, attemptStore }) {
  const quizzes = quizAnswers(attemptStore.list({ courseId: course.id }));
  return {
    id: course.id,
    title: course.title,
    shortTitle: course.shortTitle,
    trail: [
      ["Courses", "/courses"],
      [course.shortTitle, `/course/${course.id}`],
    ],
    exam: "exam",
    whole: "This is all the reading in the course.",
    counted: `${course.shortTitle} quizzes on this site count in the same way.`,
    copy: ["/settings", "Download a copy in Settings"],
    unitName: (unit) => `Unit ${unit.number}. ${unit.title}`,
    topicName: (code, title) => `Topic ${code}, ${title}`,
    lessons: (topicId) => [`/topic/${topicId}`, "Go to the lesson"],
    lessonPath: (section) =>
      `/topic/${section.topicId}?section=${encodeURIComponent(section.id)}`,

    ready: store.ready,
    answers: () => joinAnswers(quizzes, store.answers),
    save: (question, given, at) => store.add(bookAnswer(question, given, at)),
    get failed() {
      return store.failed;
    },

    async readTopic(topicId) {
      const { lesson, bank, assets } = await content.page("topic", topicId);
      return {
        blocks: new Map(lesson.sections.map((section) => [section.id, section.blocks])),
        questions: bank?.questions || [],
        assets: { ...assets, ...bank?.assets },
      };
    },
    async readQuestions(topicIds) {
      const { banks } = await content.sessionContent(course.id, topicIds);
      return {
        questions: banks.flatMap((bank) => bank.questions),
        assets: Object.assign({}, ...banks.map((bank) => bank.assets)),
      };
    },
    renderText: (blocks, assets) =>
      renderBlocks(blocks, assets, (text) => esc(bookText(text))),
    renderStimulus: (question, assets) =>
      `${question.stimulus ? `<div class="stimulus"><p>${esc(question.stimulus)}</p></div>` : ""}${question.stimulusBlocks ? renderBlocks(question.stimulusBlocks, assets) : ""}`,
    kindOf,
    onSheet: () => true,
  };
}
