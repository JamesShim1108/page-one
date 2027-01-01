// Two small activities any lesson can use as blocks:
//   sort:  put each example in the right group, one at a time, with a reason
//   order: rebuild a process by tapping its steps in sequence
// The figure carries its own data, so nothing is stored or fetched.
import { escapeHtml as esc } from "./ui.js";

const data = (value) => esc(JSON.stringify(value));

export function renderSort(block) {
  return `<section class="activity" data-activity="sort" data-content='${data({ bins: block.bins, items: block.items })}'>
    <p class="activity-kind">Sort it</p><h4>${esc(block.title)}</h4><p>${esc(block.prompt)}</p>
    <div data-activity-body><button type="button" class="btn secondary" data-activity-start>Start · ${block.items.length} examples</button></div>
  </section>`;
}

export function renderOrder(block) {
  return `<section class="activity" data-activity="order" data-content='${data({ steps: block.steps, why: block.why })}'>
    <p class="activity-kind">Put it in order</p><h4>${esc(block.title)}</h4><p>${esc(block.prompt)}</p>
    <div data-activity-body><button type="button" class="btn secondary" data-activity-start>Start · ${block.steps.length} steps</button></div>
  </section>`;
}

function shuffled(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

const games = new WeakMap();
const again =
  '<button type="button" class="btn secondary" data-activity-start>Try again</button>';

function sortBody({ content, order, at, right, last }) {
  const note = last
    ? `<p class="activity-note ${last.right ? "is-right" : "is-wrong"}"><strong>${last.right ? "Correct." : `It belongs with ${esc(last.bin)}.`}</strong> ${esc(last.why)}</p>`
    : "";
  if (at >= order.length)
    return `<div aria-live="polite">${note}<p><strong>${right} of ${order.length} sorted correctly on the first attempt.</strong></p></div>${again}`;
  return `<div aria-live="polite">${note}</div><p class="activity-count">${at + 1} of ${order.length}</p><p class="activity-item" tabindex="-1">${esc(content.items[order[at]].text)}</p>
    <div class="activity-choices">${content.bins.map((bin, index) => `<button type="button" class="tp-chip" data-activity-bin="${index}">${esc(bin)}</button>`).join("")}</div>`;
}

function orderBody({ content, order, placed, miss }) {
  const done = placed === content.steps.length;
  const list = `<ol class="activity-steps">${content.steps
    .slice(0, placed)
    .map((step) => `<li>${esc(step)}</li>`)
    .join("")}</ol>`;
  if (done)
    return `${list}<p aria-live="polite"><strong>The sequence is complete.</strong> ${esc(content.why)}</p>${again}`;
  return `${list}<p class="activity-count" aria-live="polite">${miss ? "Not yet. Another step must occur before this one." : placed ? "What happens next?" : "What happens first?"}</p>
    <div class="activity-choices activity-choices--wide">${order
      .filter((index) => index >= placed)
      .map(
        (index) =>
          `<button type="button" class="tp-chip ${miss === index ? "is-wrong" : ""}" data-activity-step="${index}">${esc(content.steps[index])}</button>`,
      )
      .join("")}</div>`;
}

export function installActivities(root) {
  root.addEventListener("click", (event) => {
    const box = event.target.closest?.("[data-activity]");
    const button = event.target.closest?.("button");
    if (!box || !button) return;
    const body = box.querySelector("[data-activity-body]");
    const kind = box.dataset.activity;
    if (button.matches("[data-activity-start]")) {
      const content = JSON.parse(box.dataset.content);
      const count = (content.items || content.steps).length;
      games.set(box, {
        content,
        order: shuffled(Array.from({ length: count }, (_, index) => index)),
        at: 0,
        right: 0,
        placed: 0,
        miss: null,
        last: null,
      });
    }
    const game = games.get(box);
    if (!game) return;
    if (button.dataset.activityBin !== undefined) {
      const item = game.content.items[game.order[game.at]];
      const right = Number(button.dataset.activityBin) === item.bin;
      game.last = { right, bin: game.content.bins[item.bin], why: item.why };
      game.right += right ? 1 : 0;
      game.at += 1;
    }
    if (button.dataset.activityStep !== undefined) {
      const step = Number(button.dataset.activityStep);
      game.miss = step === game.placed ? null : step;
      if (step === game.placed) game.placed += 1;
    }
    body.innerHTML = kind === "sort" ? sortBody(game) : orderBody(game);
    (body.querySelector(".activity-item") || body.querySelector("button"))?.focus({
      preventScroll: true,
    });
  });
}
