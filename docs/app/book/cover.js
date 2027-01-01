// How thick a book looks: on a cover, and lying flat with one line for each page. The rows
// that lead to a book are here too, for the home page, the courses, and the tests.
import { arrow, escapeHtml as esc } from "../ui.js";

export const pagesLeft = (pages) => `${pages} ${pages === 1 ? "page" : "pages"} left`;

// The edge of the pages beside a cover. It shows once the student has started the book.
export function thickCover(cover, book) {
  if (!book?.started) return cover;
  return `<span class="thick-cover" style="--left:${(book.pages / book.startPages).toFixed(3)}">${cover}</span>`;
}

// The outline is the size that the book had at the start.
export function bookStack({ pages, startPages }) {
  return `<span class="book-stack" aria-hidden="true" style="--pages:${pages};--start:${startPages}"><span></span></span>`;
}

// The way into one book, from its course or its test. `reading` says what it holds.
export function bookRow(id, book, reading) {
  if (!book) return "";
  return `<a href="#/book/${esc(id)}" class="book-row">${bookStack(book)}
    <span><strong>${pagesLeft(book.pages)}</strong> ${
      book.started
        ? `Your book started at ${book.startPages} pages. ${book.due ? `${book.due === 1 ? "One check is" : `${book.due} checks are`} ready today.` : "Continue reading."}`
        : `${reading}, as a book that gets shorter with each section that you know.`
    }</span>${arrow}</a>`;
}

// Links to several books, each with its length today. entries: [{ id, title }]
export const bookLinks = (entries, books) =>
  `<ul class="book-links">${entries
    .filter(({ id }) => books.get(id))
    .map(
      ({ id, title }) =>
        `<li><a href="#/book/${esc(id)}"><span>${esc(title)}</span> <b>${books.get(id).pages} ${books.get(id).pages === 1 ? "page" : "pages"}</b></a></li>`,
    )
    .join("")}</ul>`;
