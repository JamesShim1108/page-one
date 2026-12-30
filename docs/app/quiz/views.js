import {
  escapeHtml as esc,
  link,
  arrow,
  quizButton,
  breadcrumbs,
  contextCrumbs,
} from "../ui.js";
import { renderBlocks } from "../blocks.js";
import { reportButton, sharePanel } from "../share/views.js";
import { isFree } from "./free.js";
import { freeQuestionBody, freeReviewView } from "./free-views.js";

function responseSelected(response) {
  return Number.isInteger(response?.selectedChoiceIndex)
    ? response.selectedChoiceIndex
    : Number.isInteger(response?.selected)
      ? response.selected
      : null;
}

// Typed questions are "answered"; choice questions are "selected".
function answerWord(attempt, engine) {
  return (attempt.ids || []).some((id) => isFree(engine.questionForAttempt(attempt, id)))
    ? "answered"
    : "selected";
}

function pageCrumbs(data, tail) {
  return data.breadcrumbs
    ? breadcrumbs([...data.breadcrumbs, [tail]])
    : breadcrumbs(contextCrumbs(data, tail));
}

function routeFor(routes, kind, fallback, ...args) {
  return typeof routes?.[kind] === "function" ? routes[kind](...args) : fallback;
}

function skillMeta(question) {
  if (question.skillLabel)
    return question.reasoningLabel
      ? `${question.skillLabel} · ${question.reasoningLabel}`
      : question.skillLabel;
  return question.skillTag || "Reviewing a question";
}

// Answered questions only: an unanswered item says nothing about a skill.
function skillBreakdownView(result) {
  if (!result.skills?.length) return "";
  const rows = result.skills
    .map((skill) => {
      const percent = Math.round((skill.correct / Math.max(skill.total, 1)) * 100);
      const reasoning = Object.values(skill.reasoning || {})
        .map((item) => `${esc(item.label)} ${item.correct} of ${item.total}`)
        .join(" · ");
      const status =
        skill.total < 2
          ? "Too few to judge"
          : percent >= 75
            ? "Holding"
            : "Practice next";
      return `<tr><th scope="row">${skill.code ? `<span class="skill-code">${esc(skill.code)}</span> ` : ""}${esc(skill.label)}${reasoning ? `<span class="skill-reasoning">${reasoning}</span>` : ""}</th><td>${skill.correct} / ${skill.total}</td><td><span class="skill-bar" aria-hidden="true"><span style="width:${percent}%"></span></span>${percent}%</td><td>${esc(status)}</td></tr>`;
    })
    .join("");
  return `<section class="skill-breakdown" aria-labelledby="skill-breakdown-title"><div class="section-heading"><h2 id="skill-breakdown-title">By AP skill</h2><span>Answered questions only</span></div><div class="table-wrap" role="region" tabindex="0" aria-label="Results by AP skill"><table><thead><tr><th scope="col">Skill</th><th scope="col">Correct</th><th scope="col">Accuracy</th><th scope="col">Next step</th></tr></thead><tbody>${rows}</tbody></table></div><p class="muted">A skill needs at least two answered questions before this page suggests practicing it. One attempt is a small sample.</p></section>`;
}

function questionLabel(index) {
  return String.fromCharCode(65 + index);
}

function choiceText(choice) {
  return choice && typeof choice === "object"
    ? choice.text || choice.label || ""
    : String(choice ?? "");
}

function navigatorView(attempt, engine) {
  const states = engine.navigatorState(attempt);
  const testMode = attempt.feedbackMode === "test";
  // Offer a jump only when there is somewhere to go.
  const skipped = states.slice(0, attempt.index).some((state) => !state.answered);
  const flagged = states.some((state) => state.flagged && !state.current);
  const jumps = [
    skipped
      ? quizButton("Go to first unanswered", "first-unanswered", attempt.quizId, {
          secondary: true,
        })
      : "",
    flagged
      ? quizButton("Go to next flagged", "next-flagged", attempt.quizId, {
          secondary: true,
        })
      : "",
  ].join("");
  return `<nav class="question-navigator" aria-label="Questions">
    <div class="question-navigator-grid" role="list">
      ${states
        .map((state) => {
          const classes = [
            state.current ? "current" : "",
            state.answered ? "answered" : "unanswered",
            state.checked && !testMode ? "checked" : "",
            state.flagged ? "flagged" : "",
          ]
            .filter(Boolean)
            .join(" ");
          const label = [
            `Question ${state.number}`,
            state.current ? "current" : "",
            state.answered ? "answered" : "unanswered",
            state.checked && !testMode ? "checked" : "",
            state.flagged ? "flagged" : "",
          ]
            .filter(Boolean)
            .join(", ");
          return `<button type="button" class="question-nav-item ${classes}" role="listitem" data-action="jump" data-quiz="${esc(attempt.quizId)}" data-question="${esc(state.id)}" aria-label="${esc(label)}" aria-current="${state.current ? "step" : "false"}">${state.number}${state.flagged ? '<span aria-hidden="true"> ⚑</span>' : ""}</button>`;
        })
        .join("")}
    </div>
    ${jumps ? `<div class="question-navigator-actions">${jumps}</div>` : ""}
  </nav>`;
}

// After a miss, say what is wrong with the choice the student made. A hint helps after
// any miss. A note that compares two choices is shown only for the one it is about.
export function missNotes(question, selected) {
  const why = question.choiceExplanations?.[selected];
  const note = question.distinguisher || "";
  const hint = question.distinguisherIsHint ? note : "";
  const apart =
    !hint && selected === question.nearMissIndex
      ? note
          .replace(/^The .+? (choice|answer|option) is /, "Your choice is ")
          .replace(/^The near miss /, "Your choice ")
      : "";
  const line = (label, text) =>
    text ? `<p><strong>${label}</strong> ${esc(text)}</p>` : "";
  return [
    line("Your choice:", why),
    line("Key distinction:", apart),
    line("Next time:", hint),
  ].join("");
}

export function questionView(attempt, engine, assets, quick = false, ui = {}) {
  if (!attempt) return "";
  const id = attempt.currentQuestionId || attempt.ids[attempt.index];
  const question = engine.questionForAttempt(attempt, id);
  if (!question) return "";
  const response = engine.responseFor(attempt, id);
  const selected = responseSelected(response);
  const checked = response?.feedbackRevealed === true;
  const correct = checked && engine.isCorrect(attempt, id);
  const progress = engine.progress(attempt);
  const heading = quick ? "h3" : "h1";
  const concept = engine.concepts[`${question.topicId}/${question.concept}`];
  const choices = engine.displayedChoices(attempt, id);
  const free = isFree(question);
  const freeBody = free ? freeQuestionBody(attempt, question, response, id) : null;
  const answeredNow = engine.answered(attempt, id);
  const word = answerWord(attempt, engine);
  const canFinish = attempt.index === attempt.ids.length - 1;
  const isPractice = attempt.feedbackMode === "practice";
  const feedback =
    !free && checked && isPractice
      ? `<div class="answer-feedback ${correct ? "" : "wrong"}" id="answer-feedback" tabindex="-1" role="status">
        <h4>${correct ? "✓ Correct" : "✗ Incorrect"}</h4>
        ${correct ? "" : `<p><strong>Correct answer:</strong> ${questionLabel(question.correctAnswer)}. ${esc(choiceText(question.choices[question.correctAnswer]))}</p>`}
        <p><strong>Why:</strong> ${esc(question.explanation)}</p>
        ${correct ? "" : missNotes(question, selected)}
        ${question.choiceExplanations ? `<details class="choice-explanations"><summary>Analysis of each choice</summary><ul>${question.choiceExplanations.map((explanation, index) => `<li><strong>${questionLabel(index)}.</strong> ${esc(explanation)}</li>`).join("")}</ul></details>` : ""}
      </div>`
      : "";
  const choiceMarkup = free
    ? ""
    : choices
        .map((choice) =>
          choiceView(choice, question, selected, attempt, checked, engine, id),
        )
        .join("");
  const prompt = question.prompt || question.text || "";
  const stimulus = question.stimulus
    ? `<div class="stimulus"><p class="eyebrow">Practice scenario · Written for this quiz</p><p>${esc(question.stimulus)}</p></div>`
    : "";
  const stimulusBlocks = question.stimulusBlocks
    ? renderBlocks(question.stimulusBlocks, assets || attempt.questionSnapshot?.assets)
    : "";
  const tries = response?.tries || 0;
  const instruction = free
    ? isPractice
      ? checked
        ? ""
        : tries > 0
          ? "Revise the parts marked ✗, and then check again."
          : "Enter your answer in each box, and then check it."
      : "Your entries save as you type. Correctness stays hidden until you finish."
    : isPractice
      ? checked
        ? ""
        : "Choose an answer."
      : selected === null
        ? "Choose an answer. You can change it before finishing."
        : "Your choice is saved. Correctness stays hidden until you finish.";
  const primaryAction =
    checked || !isPractice
      ? quizButton(
          canFinish ? "Review and finish" : `Next question ${arrow}`,
          canFinish ? "review-finish" : "next",
          attempt.quizId,
          { questionId: id },
        )
      : `<button class="btn" type="submit" data-check ${free && answeredNow ? "" : "disabled"}>Check answer</button>`;
  const secondaryAction = canFinish
    ? !checked && isPractice
      ? quizButton("Review and finish", "review-finish", attempt.quizId, {
          secondary: true,
          questionId: id,
        })
      : ""
    : checked && isPractice
      ? ""
      : quizButton(!answeredNow ? "Skip" : "Next", "next", attempt.quizId, {
          secondary: true,
          questionId: id,
        });
  const confidence = attempt.confidence?.[id] === "unsure";
  const flagLabel = attempt.flags?.[id] ? "Clear review flag" : "Review later";
  const eliminationIds = attempt.eliminatedChoiceIds?.[id] || [];
  const notice = ui.notice
    ? `<p class="quiz-notice" role="status">${esc(ui.notice)}</p>`
    : "";
  const reportContext =
    typeof ui.reportContext === "function"
      ? ui.reportContext(question, id)
      : ui.reportContext;
  const place = `Question ${attempt.index + 1} of ${attempt.ids.length}`;
  const flags = Object.values(attempt.flags || {}).filter((flag) => flag === true).length;
  // The numbers show how far a full quiz has come, so only a quick check has a bar.
  return `${notice}<div class="quiz-progress"><span>${place}</span>${flags ? `<span>${flags} to review later</span>` : ""}</div>
    ${
      quick
        ? `<div class="progress-track" role="progressbar" aria-label="Questions ${word}" aria-valuenow="${progress.selected}" aria-valuemin="0" aria-valuemax="${attempt.ids.length}">
      <div class="progress-fill" style="width:${(progress.selected / attempt.ids.length) * 100}%"></div>
    </div>`
        : ""
    }
    ${quick ? "" : navigatorView(attempt, engine)}
    <form class="question-card" data-quiz="${esc(attempt.quizId)}" data-question="${esc(id)}">
      <p class="question-meta">${esc(concept?.title || question.concept || "Practice")} · ${esc(skillMeta(question))}</p>
      ${stimulus}${stimulusBlocks}
      <${heading} id="question-heading"${free ? ' class="free-stem"' : ""}>${esc(prompt)}</${heading}>
      ${
        free
          ? freeBody.markup
          : `<fieldset class="choices" aria-labelledby="question-heading"><legend class="visually-hidden">Choose one answer</legend>
        ${choiceMarkup}
      </fieldset>`
      }
      ${checked || attempt.index > 0 ? "" : `<p class="elimination-hint">Choose <s>A</s> beside an answer to cross it out.</p>`}${eliminationIds.length ? `<button type="button" class="text-link elimination-reset" data-action="reset-eliminations" data-quiz="${esc(attempt.quizId)}" data-question="${esc(id)}">Clear eliminated choices</button>` : ""}
      <div class="question-self-report">${quick ? "" : `<button type="button" class="btn secondary question-flag" data-action="toggle-flag" data-quiz="${esc(attempt.quizId)}" data-question="${esc(id)}" aria-pressed="${attempt.flags?.[id] ? "true" : "false"}">${flagLabel}</button>`}
        <label><input type="checkbox" data-question-confidence="unsure" data-quiz="${esc(attempt.quizId)}" data-question="${esc(id)}" ${confidence ? "checked" : ""} ${checked ? "disabled" : ""}> I am uncertain about this answer</label>
        ${reportContext ? reportButton(reportContext) : ""}
      </div>
      ${feedback}
      <div class="question-actions"><p${isPractice && !free ? ' class="question-prompt"' : ""}>${instruction}</p><div class="question-action-buttons">${attempt.index > 0 ? quizButton("Previous", "previous", attempt.quizId, { secondary: true, questionId: id }) : ""}${primaryAction}${secondaryAction}</div></div>
    </form>`;
}

function choiceView(choice, question, selected, attempt, checked, engine, questionId) {
  const selectedHere = selected === choice.originalIndex;
  const correct =
    checked &&
    attempt.feedbackMode === "practice" &&
    choice.originalIndex === question.correctAnswer;
  const eliminated = engine.isEliminated(attempt, questionId, choice.originalIndex);
  const disabledElimination = selectedHere ? "disabled" : "";
  return `<div class="choice-row ${eliminated ? "is-eliminated" : ""}"><label class="choice ${correct ? "correct" : selectedHere && checked ? "incorrect" : ""}">
    <input type="radio" name="answer" value="${choice.displayedIndex}" ${selectedHere ? "checked" : ""} ${checked ? "disabled" : ""}>
    <span class="choice-letter" aria-hidden="true">${questionLabel(choice.displayedIndex)}</span>
    <span><span class="visually-hidden">${questionLabel(choice.displayedIndex)}. </span>${esc(choice.text)}</span>
    ${correct ? '<span class="answer-mark">✓ Correct</span>' : selectedHere && checked ? '<span class="answer-mark">✗ Your answer</span>' : ""}
  </label><button type="button" class="elimination-control" data-action="toggle-elimination" data-quiz="${esc(attempt.quizId)}" data-question="${esc(questionId)}" data-choice="${choice.originalIndex}" aria-pressed="${eliminated ? "true" : "false"}" ${disabledElimination}><span class="elimination-word">${eliminated ? "Restore choice" : selectedHere ? "Selected" : "Eliminate"}</span><span class="elimination-icon" aria-hidden="true">${eliminated ? "Undo" : `<s>${questionLabel(choice.displayedIndex)}</s>`}</span></button>${eliminated ? '<span class="elimination-state">Eliminated</span>' : ""}</div>`;
}

function finishPreviewView(attempt, engine) {
  const progress = engine.progress(attempt);
  return `<section class="finish-preview" aria-labelledby="finish-preview-title">
    <h2 id="finish-preview-title">Review before finishing</h2>
    <p>${progress.selected} ${answerWord(attempt, engine)}, ${progress.unanswered} unanswered, and ${progress.flagged} flagged out of ${progress.total} questions.</p>
    ${progress.unchecked ? `<p class="muted">${progress.unchecked} practice answer${progress.unchecked === 1 ? " is" : "s are"} not checked yet. They will be scored when you finish.</p>` : ""}
    <div class="actions"><button type="button" class="btn secondary" data-action="close-finish" data-quiz="${esc(attempt.quizId)}">Return to quiz</button>
      ${progress.unanswered ? quizButton("Go to first unanswered", "first-unanswered", attempt.quizId, { secondary: true }) : ""}
      ${progress.flagged ? quizButton("Review flagged", "next-flagged", attempt.quizId, { secondary: true }) : ""}
      ${quizButton(progress.unanswered ? "Finish with unanswered questions" : "Finish", progress.unanswered ? "finish-blank" : "finish", attempt.quizId)}</div>
  </section>`;
}

// "Representing Motion topic quiz" opens as "Topic quiz" over "Representing Motion".
export function quizOpening(title) {
  const [, name, kind] =
    /^(.*?),? (topic quiz|mixed practice|practice test|unit quiz)$/i.exec(title) || [];
  return name
    ? { name, kind: kind[0].toUpperCase() + kind.slice(1).toLowerCase() }
    : { name: title, kind: "Quiz" };
}

export function quizPage(data, attempt, engine, storageState, conflict = null, ui = {}) {
  const { quiz, unit, topic } = data;
  const routes = ui.routes || data.routes || {};
  const label =
    data.personal?.label || (topic ? `Topic ${topic.code}` : `Unit ${unit.number}`);
  const sharePath = routeFor(routes, "share", `/quiz/${quiz.id}`, quiz.id);
  const share = (options) => (data.personal ? "" : sharePanel(options));
  const printLink = data.personal
    ? ""
    : link(
        `/print?course=${encodeURIComponent(data.course?.id || quiz.courseId || "")}&kind=quiz&quiz=${encodeURIComponent(quiz.id)}`,
        "Print preview",
        "text-link",
      );
  const questionReportContext = (question, questionId) => ({
    type: "question",
    courseId: data.course?.id || quiz.courseId || attempt?.courseId || "",
    topicId: question.topicId || topic?.id || "",
    itemId: questionId,
    title: question.prompt || question.text || "Practice question",
    revision: data.contentRevision || attempt?.contentRevision || "",
    path: sharePath,
  });
  if (attempt?.status === "complete" || attempt?.complete)
    return resultsPage(data, attempt, engine, { routes });
  if (attempt?.status === "abandoned")
    return `<div class="quiz-page">${pageCrumbs(data, "Paused attempt")}<div class="empty-state quiz-paused">
      <p class="eyebrow">${esc(label)} · ${attempt.feedbackMode === "test" ? "Test" : "Practice"}</p><h1>Quiz paused</h1>
      <p>Your answers are saved in this browser. You may continue or begin a new attempt.</p>${share({ path: sharePath, title: quiz.title, label: "Share this quiz without answers." })}${printLink}
      <div class="actions"><button type="button" class="btn" data-action="continue" data-quiz="${esc(quiz.id)}">Continue attempt ${arrow}</button>${quizButton("Start new attempt", "start-practice", quiz.id, { secondary: true })}</div>
      ${link(routeFor(routes, "history", `/history?course=${encodeURIComponent(attempt.courseId || quiz.courseId || "")}&quiz=${encodeURIComponent(quiz.id)}`, attempt.courseId || quiz.courseId || "", quiz.id), "Other attempts", "text-link")}
    </div></div>`;
  const opening = quizOpening(quiz.title || label);
  if (!attempt)
    return `<div class="quiz-page">${pageCrumbs(data, "Quiz")}
    <header class="quiz-opening"><p>${esc(opening.kind)}, ${quiz.questionIds.length} questions</p><h1>${esc(opening.name)}</h1></header>
    <div class="quiz-ways">
      <div class="quiz-way"><h2>Practice</h2><p>Read an explanation after each answer.</p>${quizButton("Start practice", "start-practice", quiz.id)}</div>
      <div class="quiz-way"><h2>Test</h2><p>Revise your answers until you finish, and then view your results.</p>${quizButton("Start test", "start-test", quiz.id, { secondary: true })}</div>
    </div>
    ${quiz.quizType === "unit" ? '<p class="muted">These questions also appear in the topic quizzes.</p>' : ""}
    <details class="lesson-tools quiz-tools"><summary>Print or share</summary>${share({ path: sharePath, title: quiz.title, label: "Share this quiz without answers." })}${printLink}</details>
  </div>`;
  const storageNote =
    storageState === "conflict"
      ? `<aside id="quiz-storage-note" class="storage-conflict note" role="alert"><strong>This attempt changed in another tab.</strong><p>Your current answers were not merged with the saved attempt. Choose a version before saving again.</p><div class="actions">${conflict?.remoteRecord ? `<button type="button" class="btn secondary" data-action="resolve-conflict" data-quiz="${esc(quiz.id)}">Use saved attempt</button>` : ""}<button type="button" class="btn secondary" data-action="keep-conflict" data-quiz="${esc(quiz.id)}">Keep this attempt separate</button></div></aside>`
      : "";
  const saveNote =
    storageState === "saved"
      ? "Answers saved in this browser as you work."
      : storageState === "temporary"
        ? "Answers are kept for this tab or browser session only."
        : storageState === "failed"
          ? "Quiz progress could not be saved. Keep this page open and copy important work."
          : "Your answers will save in this browser as you work.";
  const modeLabel = attempt.feedbackMode === "test" ? "test" : "practice";
  const backPath = routeFor(
    routes,
    "back",
    topic ? `/topic/${topic.id}` : `/unit/${unit.id}`,
  );
  const historyPath = routeFor(
    routes,
    "history",
    `/history?course=${encodeURIComponent(attempt.courseId || quiz.courseId || "")}&quiz=${encodeURIComponent(quiz.id)}`,
    attempt.courseId || quiz.courseId || "",
    quiz.id,
  );
  return `<div class="quiz-page">${pageCrumbs(data, attempt.selectionKind === "review" ? "Targeted practice" : "Quiz")}
    <div class="quiz-context"><p>${attempt.selectionKind === "review" ? "Review session" : esc(opening.name)}, ${esc(modeLabel)}</p>
      ${link(backPath, data.personal ? data.personal.back : quiz.section === "mcq" ? "Back to multiple choice" : topic ? "Back to lesson" : "Back to session")}
    </div>${storageNote}<div id="quiz-shell">${questionView(attempt, engine, data.bank.assets, false, { ...ui, reportContext: questionReportContext })}</div>${ui.finishOpen ? finishPreviewView(attempt, engine) : ""}
    <p class="question-footnote">${saveNote}</p>
    <details class="lesson-tools quiz-tools"><summary>${data.personal ? "Other attempts" : "Print, share, or see other attempts"}</summary>${share({ path: sharePath, title: quiz.title, label: "Share this quiz without answers." })}<p class="quiz-tool-links">${printLink} ${link(historyPath, data.personal ? "View them in your history" : "Other attempts", "text-link")}</p></details>
  </div>`;
}

function resultFilterValue(value) {
  return ["incorrect", "unanswered", "flagged", "uncertain"].includes(value) ? value : "";
}

function resultDate(value) {
  if (!value) return "Date not recorded";
  const date = new Date(value);
  return Number.isNaN(date.valueOf())
    ? "Date not recorded"
    : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

function resultPath(quizId, attemptId, filters = [], topic = "", routes = {}) {
  const params = new URLSearchParams({ attempt: attemptId });
  if (filters.length) params.set("filter", filters.join(","));
  if (topic) params.set("topic", topic);
  return routeFor(
    routes,
    "results",
    `/results/${quizId}?${params}`,
    quizId,
    attemptId,
    filters,
    topic,
  );
}

function reviewReasonSet(attempt, questionId, engine) {
  const reasons = [];
  if (!engine.answered(attempt, questionId)) reasons.push("unanswered");
  else if (!engine.isCorrect(attempt, questionId)) reasons.push("incorrect");
  if (attempt.flags?.[questionId] === true) reasons.push("flagged");
  if (attempt.confidence?.[questionId]) reasons.push("uncertain");
  return reasons;
}

function matchesReviewFilters(attempt, questionId, engine, filters, topic) {
  const question = engine.questionForAttempt(attempt, questionId);
  if (topic && question?.topicId !== topic) return false;
  if (!filters.length) return true;
  const reasons = reviewReasonSet(attempt, questionId, engine);
  return filters.some((filter) => reasons.includes(filter));
}

function filterLinks(data, attempt, filters, topic, routes = {}) {
  const values = ["", "incorrect", "unanswered", "flagged", "uncertain"];
  return values
    .map((value) => {
      const next = value
        ? filters.includes(value)
          ? filters.filter((item) => item !== value)
          : [...filters, value]
        : [];
      const path = resultPath(data.quiz.id, attempt.attemptId, next, topic, routes);
      const label = value ? value[0].toUpperCase() + value.slice(1) : "All";
      const className =
        (!value && !filters.length) || (value && filters.includes(value))
          ? "active"
          : "text-link";
      return link(path, label, className);
    })
    .join("");
}

function resultQuestionView(
  data,
  attempt,
  engine,
  questionId,
  index,
  returnPath,
  sharePath,
) {
  const question = engine.questionForAttempt(attempt, questionId);
  if (!question) return "";
  const response = engine.responseFor(attempt, questionId);
  const free = isFree(question);
  const answered = engine.answered(attempt, questionId);
  const selected = free ? null : responseSelected(response);
  const correct = engine.isCorrect(attempt, questionId);
  const selectedText = Number.isInteger(selected)
    ? choiceText(question.choices[selected])
    : "No answer selected.";
  const correctText = free ? "" : choiceText(question.choices[question.correctAnswer]);
  const topicPath = question.topicId
    ? `/topic/${question.topicId}${question.concept ? `?section=${encodeURIComponent(question.concept)}` : ""}`
    : "";
  const lessonPath =
    topicPath && returnPath
      ? `${topicPath}&return=${encodeURIComponent(returnPath)}`
      : topicPath;
  const status = correct ? "Correct" : answered ? "Incorrect" : "Unanswered";
  const reasonLabels = reviewReasonSet(attempt, questionId, engine)
    .map((value) => value[0].toUpperCase() + value.slice(1))
    .filter((value) => value !== status)
    .join(" · ");
  return `<details class="review-question" id="review-${esc(questionId)}"><summary><span>${correct ? "✓" : answered ? "✗" : "○"} ${index + 1}. ${esc(question.prompt)}</span><span class="review-question-state">${status}${reasonLabels ? ` · ${esc(reasonLabels)}` : ""}</span></summary>
    ${
      free
        ? `${question.stimulusBlocks ? renderBlocks(question.stimulusBlocks, attempt.questionSnapshot?.assets) : ""}${freeReviewView(question, response)}`
        : `<p><strong>Your answer:</strong> ${esc(selectedText)}</p>
    <p><strong>Correct answer:</strong> ${esc(correctText)}</p>
    <p><strong>Explanation:</strong> ${esc(question.explanation || "No explanation was saved with this attempt.")}</p>`
    }${reportButton({ type: "result-question", courseId: data.course?.id || attempt.courseId || data.quiz.courseId || "", topicId: question.topicId || "", itemId: questionId, title: question.prompt, revision: attempt.contentRevision || data.contentRevision || "", path: sharePath })}
    ${lessonPath ? link(lessonPath, `Review this lesson ${arrow}`, "text-link") : ""}
  </details>`;
}

function reviewPlanView(data, attempt, engine, plan, returnPath) {
  const sections = plan.sections
    .map((section) => {
      const path = `${section.path}${section.path.includes("?") ? "&" : "?"}return=${encodeURIComponent(returnPath)}`;
      return `<li><strong>${esc(section.title)}</strong><span>${esc(section.reason)}</span>${link(path, `Read this section ${arrow}`, "text-link")}</li>`;
    })
    .join("");
  const questions = plan.questions
    .map((item) => {
      const question = engine.questionForAttempt(attempt, item.id);
      return question
        ? `<li><span>${esc(question.prompt)}</span><span class="muted">${esc(item.reason)}</span></li>`
        : "";
    })
    .join("");
  const start = plan.questionIds.length
    ? `<button type="button" class="btn" data-action="start-review" data-quiz="${esc(data.quiz.id)}" data-question-ids="${esc(plan.questionIds.join(","))}">Practice these questions ${arrow}</button>`
    : "";
  if (!sections && !questions)
    return `<section class="review-plan"><h2>What to review</h2><p>You answered every question correctly and flagged none.</p></section>`;
  return `<section class="review-plan" aria-labelledby="review-plan-title"><h2 id="review-plan-title">What to review</h2>
    <p>These sections correspond to questions that you missed, skipped, or marked.</p>
    ${sections ? `<h3>Reading</h3><ul>${sections}</ul>` : ""}
    ${questions ? `<h3>Practice</h3><ul>${questions}</ul>${start}` : ""}
  </section>`;
}

export function resultsPage(
  data,
  attempt,
  engine,
  { filters = [], topicFilter = "", routes = {} } = {},
) {
  const { quiz, unit, topic } = data;
  if (!attempt || (attempt.status !== "complete" && !attempt.complete)) {
    const continuePath = routeFor(
      routes,
      "quiz",
      `/quiz/${quiz.id}?attempt=${encodeURIComponent(attempt?.attemptId || "")}`,
      quiz.id,
      attempt?.attemptId || "",
    );
    return `<div class="results-wrap">${pageCrumbs(data, "Results")}<div class="empty-state">
    <h1>${attempt ? "Finish your quiz first." : "Start with a quiz."}</h1>
    <p>${attempt ? "Continue where you left off." : "There are no completed results in this tab yet."}</p>
    ${attempt ? link(continuePath, `Continue quiz ${arrow}`, "btn") : quizButton(`Start Practice ${arrow}`, "start-practice", quiz.id)}
  </div></div>`;
  }
  const result = engine.summarize(attempt);
  const label =
    data.personal?.label || (topic ? `Topic ${topic.code}` : `Unit ${unit.number}`);
  const activeFilters = [
    ...new Set(
      (Array.isArray(filters) ? filters : String(filters).split(","))
        .map(resultFilterValue)
        .filter(Boolean),
    ),
  ];
  const currentResultPath = resultPath(
    quiz.id,
    attempt.attemptId,
    activeFilters,
    topicFilter,
    routes,
  );
  const reviewIds = attempt.ids.filter((id) =>
    matchesReviewFilters(attempt, id, engine, activeFilters, topicFilter),
  );
  const plan = engine.reviewPlan(attempt);
  const clearPath = resultPath(quiz.id, attempt.attemptId, [], topicFilter, routes);
  const reviewPath = routeFor(
    routes,
    "review",
    topic
      ? `/topic/${topic.id}?section=connections`
      : unit.hasGuide
        ? `/guide/${unit.id}`
        : `/unit/${unit.id}`,
  );
  const historyPath = routeFor(
    routes,
    "history",
    `/history?course=${encodeURIComponent(attempt.courseId || quiz.courseId || "")}&quiz=${encodeURIComponent(quiz.id)}`,
    attempt.courseId || quiz.courseId || "",
    quiz.id,
  );
  const sharePath = routeFor(routes, "share", `/quiz/${quiz.id}`, quiz.id);
  const share = (options) => (data.personal ? "" : sharePanel(options));
  return `<div class="results-wrap">${pageCrumbs(data, "Results")}
    <header class="result-head"><p class="eyebrow">${attempt.selectionKind === "review" ? "Targeted practice" : esc(label)} · ${attempt.feedbackMode === "test" ? "Test" : "Practice"} results</p>
      <div class="result-score" aria-label="${result.correct} out of ${result.total} correct">${result.correct}<span> / ${result.total}</span></div>
      <p>${result.percent}% correct · ${result.answered} answered · ${result.total - result.answered} unanswered</p><p class="result-meta">Attempt date: ${esc(resultDate(attempt.completedAt || attempt.startedAt))} · Content revision: ${esc(attempt.contentRevision || "unknown")}</p><h1>Results</h1>
      <p>Review the explanations below for each question you missed.</p>${share({ path: sharePath, title: quiz.title, label: "This link opens the quiz without your answers." })}${reportButton({ type: "results", courseId: data.course?.id || attempt.courseId || quiz.courseId || "", topicId: topic?.id || "", itemId: quiz.id, title: quiz.title, revision: attempt.contentRevision || data.contentRevision || "", path: sharePath })}
    </header>
    ${attempt.selectionKind === "review" ? '<p class="result-explainer">These results cover only targeted practice. Untested areas are not assessed here.</p>' : ""}
    <section class="result-facts" aria-label="Attempt facts"><div><strong>${result.correct}</strong><span>Correct</span></div><div><strong>${result.incorrect}</strong><span>Incorrect</span></div><div><strong>${result.total - result.answered}</strong><span>Unanswered</span></div><div><strong>${Object.values(attempt.flags || {}).filter(Boolean).length}</strong><span>Flagged</span></div><div><strong>${Object.values(attempt.confidence || {}).filter(Boolean).length}</strong><span>Uncertain</span></div></section>
    ${skillBreakdownView(result)}
    <section class="result-filters" aria-labelledby="result-filter-title"><div class="section-heading"><h2 id="result-filter-title">Review answers</h2><span>${reviewIds.length} shown of ${attempt.ids.length}</span></div><nav aria-label="Filter review answers">${filterLinks(data, attempt, activeFilters, topicFilter, routes)}</nav>${activeFilters.length ? `${link(clearPath, "Clear filters", "text-link")}` : ""}</section>
    ${reviewIds.length ? `<section class="review-list">${reviewIds.map((id) => resultQuestionView(data, attempt, engine, id, attempt.ids.indexOf(id), currentResultPath, sharePath)).join("")}</section>` : `<div class="empty-state result-empty-state"><h2>No questions match</h2><p>Choose another filter or clear the current one.</p>${link(clearPath, "Show all answers", "btn secondary")}</div>`}
    ${reviewPlanView(data, attempt, engine, plan, currentResultPath)}
    <div class="actions">${link(reviewPath, data.personal ? data.personal.back : `Review connections ${arrow}`, "btn")}
      ${quizButton("Start new attempt", "start-practice", quiz.id, { secondary: true })}
      ${unit.writingQuizzes.map((item) => link(`/writing/${item.id}`, "Try the writing quiz", "text-link")).join("")}
    </div><p class="reuse-note">A new attempt keeps this result unchanged. ${link(historyPath, "View other attempts", "text-link")}</p>
  </div>`;
}
