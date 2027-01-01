// The one-page sheet: what a student still misses, on one side of one piece of paper.
import { escapeHtml as esc, link } from "../ui.js";
import { marginNotes, named, quoted, sheetOrder } from "./engine.js";
import { bookPath, crumbs } from "./views.js";

const plain = (title) => title.replace(/\.$/, "");
// Some section titles are questions, which already have their mark.
const stop = (title) => (/[?!]$/.test(title) ? title : `${plain(title)}.`);

// A long worked solution would take the place of several sections.
const NOTE_WORDS = 50;

function margin(section) {
  const [note] = marginNotes(section, 1);
  if (!note || note.note.split(" ").length > NOTE_WORDS) return "";
  const answer = note.typed ? `${note.picked}.` : quoted(note.picked || "");
  return ` <em>${note.picked ? `Not ${esc(answer)} ` : ""}${esc(note.note)}</em>`;
}

const entry = (section, material) =>
  `<li><b>${esc(named(section.topicCode, stop(section.title), " "))}</b> ${esc(section.takeaway)}${material.onSheet(section) ? margin(section) : ""}</li>`;

// The first `count` sections in sheet order, set out by unit.
export function sheetBody({ state, material, count, now }) {
  const chosen = new Set(
    sheetOrder(state)
      .slice(0, count)
      .map((section) => section.key),
  );
  const left = state.sections.filter((section) => !section.cleared).length;
  const more = Math.max(0, left - chosen.size);
  const date = new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(now);
  return `<header><strong>Page One</strong><span>${esc(material.title)}<br>${date}</span></header>
    <div class="one-page-columns">${state.units
      .map((unit) => {
        const list = unit.topics
          .flatMap((topic) => topic.sections)
          .filter((section) => chosen.has(section.key));
        return list.length
          ? `<h3>${esc(material.unitName(unit))}</h3><ul>${list.map((section) => entry(section, material)).join("")}</ul>`
          : "";
      })
      .join("")}</div>
    ${more ? `<footer>Chosen from what you miss most. ${more} more ${more === 1 ? "section is" : "sections are"} still in your book.</footer>` : ""}`;
}

export function sheetPage({ material, state }) {
  const top = `${crumbs(material, "Your one page")}<header class="book-topic-head"><h1>Your one page</h1>`;
  if (!state.started)
    return `<div class="container book-page">${top}<p>This sheet is made from your own answers, and you have not answered any questions yet.</p></header>
      <div class="actions">${link(bookPath(material.id), "Open your book", "btn")}</div></div>`;
  return `<div class="container book-page">${top}
      <p>These are the sections that you miss most, with your margin notes. The sheet changes as your answers do, so print it close to the ${material.exam}.</p>
      <div class="actions"><button type="button" class="btn" data-book-action="print">Print this page</button>${link(bookPath(material.id), "Back to your book", "btn secondary")}</div></header>
    <div class="one-page-frame"><article class="one-page" data-one-page aria-label="Your one page"></article></div></div>`;
}

// Puts as many sections on the sheet as one printed page can hold, and scales the preview
// to the screen. The page is measured in inches, so the result does not depend on the
// size of the window.
export function mountSheet(root, { material, state, now }) {
  const page = root.querySelector("[data-one-page]");
  if (!page) return () => {};
  const frame = page.parentElement;
  const draw = (count) => {
    page.innerHTML = sheetBody({ state, material, count, now });
  };
  const fits = (count) => {
    draw(count);
    return page.scrollHeight <= page.clientHeight && page.scrollWidth <= page.clientWidth;
  };
  const fill = () => {
    let low = 1;
    let high = sheetOrder(state).length;
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      if (fits(middle)) low = middle;
      else high = middle - 1;
    }
    draw(low);
  };
  const scale = () => {
    const size = Math.min(1, frame.clientWidth / page.offsetWidth);
    page.style.setProperty("--scale", size);
    frame.style.height = `${page.offsetHeight * size}px`;
  };
  fill();
  scale();
  // The bundled typefaces can arrive after the first measurement.
  document.fonts?.ready.then(() => {
    if (page.isConnected) fill();
  });
  addEventListener("resize", scale);
  return () => removeEventListener("resize", scale);
}
