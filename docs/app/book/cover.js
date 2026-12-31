// How thick a book looks: on a cover, and lying flat with one line for each page.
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
