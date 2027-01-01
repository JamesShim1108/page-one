// The Learn page for one test: a lesson for every skill, grouped the way the test groups
// them, with what is finished and what to do next.
import { escapeHtml as esc, link, arrow, breadcrumbs } from "../ui.js";
import { lessonStatus } from "./lesson-progress.js";
import { skillLevel } from "./progress.js";
import { testSkills } from "./smart-set.js";
import { strategyPath, strategyStatus } from "./strategy.js";
import { levelMeter } from "./views.js";

const lessonPath = (test, skill) => `/test-skill/${test.id}?skill=${skill.id}`;

// A lesson that was started comes first. Then the first one not started, and it switches
// sections when one section is ahead, so that reading and math move together.
export function nextLesson(test, lessons) {
  const all = testSkills(test).map((skill) => ({
    ...skill,
    status: lessonStatus(lessons, skill),
  }));
  const started = all.find((skill) => skill.status.state === "started");
  if (started) return started;
  const share = (sectionId) => {
    const group = all.filter((skill) => skill.sectionId === sectionId);
    return group.filter((skill) => skill.status.state === "done").length / group.length;
  };
  const sections = [...test.sections].sort(
    (left, right) => share(left.id) - share(right.id),
  );
  return (
    sections
      .map((section) =>
        all.find(
          (skill) => skill.sectionId === section.id && skill.status.state === "new",
        ),
      )
      .find(Boolean) || null
  );
}

const STATES = { new: "", started: "Started", done: "✓ Finished" };

function lessonRow(test, skill, number, lessons, progress) {
  const { state, share } = lessonStatus(lessons, skill);
  return `<li><a class="tp-lesson-row" data-state="${state}" href="#${esc(lessonPath(test, skill))}">
    <span class="tp-lesson-number" style="--share:${Math.round(share * 100)}%"><span>${state === "done" ? "✓" : number}</span></span>
    <span class="tp-lesson-name"><strong>${esc(skill.title)}</strong><span class="muted">${skill.lesson ? `${skill.lesson.minutes} min` : "Guide"}${STATES[state] ? ` · ${STATES[state].replace("✓ ", "")}` : ""}</span></span>
    ${levelMeter(skillLevel(progress, skill.id))}</a></li>`;
}

function strategySection(test, strategy, lessons) {
  if (!strategy.length) return "";
  return `<section class="tp-learn-section" aria-labelledby="learn-strategy"><h2 id="learn-strategy">Test-taking strategy</h2>
    <ul class="link-rows tp-strategy">${strategy
      .map((lesson) => {
        const state = strategyStatus(lessons, lesson);
        return `<li><a href="#${esc(strategyPath(test, lesson))}"><strong>${esc(lesson.title)}</strong><span>${lesson.minutes} min${state === "new" ? "" : state === "done" ? ", finished" : ", started"}</span></a></li>`;
      })
      .join("")}</ul></section>`;
}

export function learnPage({ test, testPrep, lessons, progress }) {
  const skills = testSkills(test);
  const done = skills.filter(
    (skill) => lessonStatus(lessons, skill).state === "done",
  ).length;
  const next = nextLesson(test, lessons);
  let number = 0;
  const units = test.sections
    .map(
      (section) =>
        `<section class="tp-learn-section" aria-labelledby="learn-${esc(section.id)}"><h2 id="learn-${esc(section.id)}">${esc(section.title)}</h2>
        <div class="tp-learn-units">${section.domains
          .map(
            (domain) =>
              `<article class="tp-learn-unit"><h3>${esc(domain.title)}</h3><ol class="tp-lesson-list">${domain.skills
                .map((skill) => {
                  number += 1;
                  return lessonRow(test, skill, number, lessons, progress);
                })
                .join("")}</ol></article>`,
          )
          .join("")}</div></section>`,
    )
    .join("");
  return `<div class="container tp-page tp-learn">
    ${breadcrumbs([["Home", "/"], ["PSAT / SAT", "/test-prep"], [test.title, `/test-prep/${test.id}`], ["Lessons"]])}
    <div class="page-intro"><h1>${esc(test.title)} lessons</h1>
      <p>One for each of the ${skills.length} skills, and several on test-taking strategy. Each lesson is divided into short parts, and each part ends with a question.</p></div>
    <section class="tp-learn-next" aria-labelledby="learn-next"><div>
      <p class="eyebrow">${next ? (done || lessonStatus(lessons, next).state === "started" ? "Continue" : "Start here") : "All lessons complete"}</p>
      <h2 id="learn-next">${next ? esc(next.title) : "You finished every lesson"}</h2>
      <div class="tp-learn-bar" role="img" aria-label="${done} of ${skills.length} lessons finished"><i style="width:${Math.round((done / skills.length) * 100)}%"></i></div>
      <p>${done} of ${skills.length} lessons finished</p></div>
      <div class="actions">${next ? link(lessonPath(test, next), `Open the lesson ${arrow}`, "btn") : link(`/test-practice/${test.id}?mode=smart`, `Start a mixed set ${arrow}`, "btn")}${link(`/test-practice/${test.id}?mode=random`, "Random problem", "btn secondary")}</div>
    </section>
    ${units}
    ${strategySection(test, testPrep?.strategy || [], lessons)}
    <p class="tp-learn-foot">${test.book ? `${link(`/book/${test.id}`, `All the lessons as a book that gets shorter ${arrow}`, "text-link")}<br>` : ""}${link(`/test-prep/${test.id}`, `Practice sets and full tests ${arrow}`, "text-link")}</p>
  </div>`;
}
