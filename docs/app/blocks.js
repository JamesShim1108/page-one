import { escapeHtml as esc } from "./ui.js";
import { readingMarkControls } from "./reading/marks.js";
import { readingPath } from "./share/links.js";
import { reportButton } from "./share/views.js";
import { icon } from "./icons.js";
import { bookText } from "./typography.js";
import { renderGraph } from "./graph/render.js";
import { renderMap } from "./map.js";
import { renderOrder, renderSort } from "./activities.js";

export function stableBlockId(block, sectionId, index) {
  return block?.id || `${sectionId}-block-${index + 1}`;
}

function blockExcerpt(block) {
  if (!block || typeof block !== "object") return "";
  if (block.type === "paragraph" || block.type === "callout") return block.text || "";
  if (block.type === "source")
    return block.text || block.description || block.caption || "";
  if (block.type === "list") return (block.items || []).join(" ");
  if (block.type === "graph") return block.caption || "";
  return "";
}

const SOURCE_LABELS = {
  primary: "Primary source",
  secondary: "Secondary source",
  original: "Practice passage · Written by Page One",
};

// Mirrors how AP exams introduce a source: who, what, and when above the text,
// with the published edition below it. A source can also be an image (cartoon,
// poster, photograph, map) or a data table, as on the AP U.S. History exam.
export function renderSource(block, renderText = esc, assets = {}) {
  const kind = block.kind || SOURCE_LABELS[block.sourceType] || "Source";
  const medium = block.medium || "text";
  let body;
  if (medium === "image") body = sourceImage(block, assets[block.assetId]);
  else if (medium === "table") body = renderTable(block, renderText);
  else if (block.verse) body = verse(block.text, renderText);
  else
    body = `<blockquote>${bookText(block.text)
      .split(/\n{2,}/)
      // Spaced ellipsis points stay together at the end of a line.
      .map((paragraph) =>
        paragraph.replace(/(?: \.){3,}/g, (dots) => dots.replaceAll(" ", "\u00a0")),
      )
      .map((paragraph) => `<p>${speakerFirst(paragraph, block.kind, renderText)}</p>`)
      .join("")}</blockquote>`;
  return `<figure class="source-excerpt source-excerpt--${esc(block.sourceType || "primary")}${medium === "text" ? "" : ` source-excerpt--${esc(medium)}`}">
    <figcaption><span class="source-kind">${esc(kind)}</span>${attribution(block.attribution)}</figcaption>
    ${body}
    ${block.citation ? `<p class="source-citation">${esc(block.citation)}</p>` : ""}
    ${block.note ? `<p class="source-note">${esc(block.note)}</p>` : ""}
  </figure>`;
}

// "Henrik Ibsen, A Doll's House, 1879. Nora has told him..." names the source and then
// sets the scene. Only the first part is bold.
function attribution(text) {
  const [, source, scene] =
    /^(.*?\b\d{3,4}(?:s|\)| CE| BCE)?[.])\s+(\S.*)$/s.exec(text || "") || [];
  return `<span class="source-attribution">${esc(source || text)}${
    scene ? ` <span class="source-scene">${esc(scene)}</span>` : ""
  }</span>`;
}

// In a play written in prose, each speech starts with the speaker's name and a period.
function speakerFirst(paragraph, kind, renderText) {
  const name = /^(?:Play|Comedy)\b/.test(kind || "")
    ? /^([A-Z][a-z]+(?: [A-Z][a-z]+)?)(?= \([^)]*\)\.|\.)/.exec(paragraph)?.[1]
    : "";
  return name
    ? `<b class="speaker">${esc(name)}</b>${renderText(paragraph.slice(name.length))}`
    : renderText(paragraph);
}

// A poem keeps its lines. Every fifth line is numbered, as on the AP exam, and a line
// that starts with spaces is indented.
export function verse(text, renderText = esc) {
  let count = 0;
  // A scene from a play names its speakers, and an excerpt may skip lines. Numbers would
  // mislead in both, so only a whole poem gets them.
  const isSpeaker = (line) => /^[A-Z][A-Z' ]+\.$/.test(line.trim());
  const lines = text.split("\n");
  const numbered = !lines.some((line) => isSpeaker(line) || line.trim() === ". . .");
  const stanzas = bookText(text)
    .split(/\n{2,}/)
    .map((stanza) =>
      stanza
        .split("\n")
        .map((line) => {
          count += 1;
          const number = numbered && count % 5 === 0 ? ` data-line="${count}"` : "";
          return `<span class="verse-line${/^\s/.test(line) ? " is-indented" : ""}${isSpeaker(line) ? " is-speaker" : ""}"${number}>${renderText(line.trim())}</span>`;
        })
        .join(" "),
    );
  return `<blockquote class="verse">${stanzas.map((stanza) => `<p>${stanza}</p>`).join("")}</blockquote>`;
}

// The image fills the source frame; its written description stays one tap
// away, and the credit comes from the asset manifest.
function sourceImage(block, asset) {
  if (!asset)
    return `<p class="source-description">${esc(block.description || block.alt || "Image unavailable.")}</p>`;
  const { src, srcset } = imageSources(asset);
  return `<a class="source-image" href="${esc(src)}" target="_blank" rel="noopener noreferrer" title="Open full-size image">
      <img src="${esc(src)}" srcset="${esc(srcset)}" sizes="(max-width: 700px) calc(100vw - 88px), 650px"
        width="${asset.width}" height="${asset.height}" alt="${esc(block.alt)}" loading="lazy" decoding="async">
    </a>
    <details class="source-description"><summary>Image description</summary><p>${esc(block.description)}</p></details>
    <p class="source-credit"><a href="${esc(asset.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(asset.creator)}</a> / ${asset.licenseUrl ? `<a href="${esc(asset.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(asset.license)}</a>` : esc(asset.license)}</p>`;
}

function readingAnchor(block, html, sectionId, index, reportContext = null) {
  if (!sectionId) return html;
  const stableId = stableBlockId(block, sectionId, index);
  const id = esc(stableId);
  return `<div class="reading-block" id="${id}" data-reading-block="${id}" data-reading-section="${esc(sectionId)}">
    ${html}
    <div class="reading-block-actions">
      <button type="button" class="reading-block-action reading-block-action--icon" data-reading-action="copy-section" data-reading-section="${esc(sectionId)}" data-reading-block="${id}" title="Copy block link">${icon("link")}<span class="visually-hidden">Copy block link</span></button>
      ${readingMarkControls({
        targetType: "block",
        targetId: stableBlockId(block, sectionId, index),
        sectionId,
        excerpt: blockExcerpt(block),
        label: "this passage",
      })}
      ${
        reportContext
          ? reportButton({
              type: "reading-block",
              courseId: reportContext.courseId,
              topicId: reportContext.topicId,
              itemId: stableId,
              title: blockExcerpt(block) || stableId,
              revision: reportContext.revision,
              path: readingPath(reportContext.route, sectionId, stableId),
              label: "Report an issue",
              iconOnly: true,
            })
          : ""
      }
    </div>
  </div>`;
}

export function renderBlocks(
  blocks,
  assets = {},
  renderText = esc,
  sectionId = "",
  reportContext = null,
  { interactiveGraphs = true } = {},
) {
  return blocks
    .map((block, index) => {
      let html;
      switch (block.type) {
        case "paragraph":
          html = `<p>${renderText(block.text)}</p>`;
          break;
        case "callout":
          html = `<aside class="note note--aside"><strong>${esc(block.title)}</strong> ${renderText(block.text)}</aside>`;
          break;
        case "list": {
          const tag = block.ordered ? "ol" : "ul";
          html = `<${tag}>${block.items.map((item) => `<li>${renderText(item)}</li>`).join("")}</${tag}>`;
          break;
        }
        case "table":
          html = renderTable(block, renderText);
          break;
        case "image":
          html = renderImage(block, assets[block.assetId]);
          break;
        case "source":
          html = renderSource(block, renderText, assets);
          break;
        case "sort":
          html = renderSort(block);
          break;
        case "order":
          html = renderOrder(block);
          break;
        case "map":
          html = renderMap(block);
          break;
        case "graph":
          html = renderGraph(block, { interactive: interactiveGraphs });
          break;
        default:
          throw new Error(`Unsupported content block: ${block.type}`);
      }
      return readingAnchor(block, html, sectionId, index, reportContext);
    })
    .join("\n");
}

// A phone fits about 42 characters across, counting the padding of each column.
// Cells wrap between words, so a table fits when its longest words do and when no row
// would become a tall, narrow stack. Other tables scroll sideways.
const PHONE_WIDTH = 42;
const PADDING = 2.6;
const TALLEST_ROW = 105;
function tableScrolls(columns, rows) {
  if (columns.length <= 3) return false;
  const lines = [columns, ...rows].map((line) =>
    columns.map((_, index) => String(line[index] ?? "")),
  );
  // Stacked fractions and raised exponents are narrower than their plain text.
  const width = (word) =>
    /[/^]/.test(word) ? word.replace(/[()^]/g, "").length * 0.7 : word.length;
  const longestWord = (index) =>
    Math.max(...lines.flatMap((line) => line[index].split(/[\s–-]+/).map(width)));
  const narrowest = columns.reduce(
    (sum, _, index) => sum + longestWord(index) + PADDING,
    0,
  );
  const tallest = Math.max(...lines.map((line) => line.join(" ").length));
  return narrowest > PHONE_WIDTH || tallest > TALLEST_ROW;
}

export function renderTable({ caption, columns, rows }, renderText = esc) {
  return `<div class="table-wrap content-table${tableScrolls(columns, rows) ? " is-wide" : ""}" role="region" tabindex="0" aria-label="${esc(caption)}">
    <table><caption>${esc(caption)}</caption>
      <thead><tr>${columns.map((column) => `<th scope="col">${esc(column)}</th>`).join("")}</tr></thead>
      <tbody>${rows
        .map(
          (row) =>
            `<tr><th scope="row">${renderText(row[0])}</th>${row
              .slice(1)
              .map((cell) => `<td>${renderText(cell)}</td>`)
              .join("")}</tr>`,
        )
        .join("")}</tbody>
    </table>
  </div>`;
}

function assetUrl(path) {
  // Base this on the module, so /page-one/ and a future custom domain both work.
  return new URL(`../${path}`, import.meta.url).href;
}

function imageSources(asset) {
  const src = assetUrl(asset.file);
  const variants = [...(asset.variants || []), { file: asset.file, width: asset.width }];
  const unique = [
    ...new Map(variants.map((variant) => [variant.width, variant])).values(),
  ].sort((a, b) => a.width - b.width);
  const srcset = unique
    .map((variant) => `${assetUrl(variant.file)} ${variant.width}w`)
    .join(", ");
  return { src, srcset };
}

export function renderImage(block, asset) {
  if (!asset) throw new Error(`Missing image: ${block.assetId}`);
  const { src, srcset } = imageSources(asset);
  // A caption that already says who drew the picture needs no second credit.
  const credit = /by Page One\.$/.test(block.caption)
    ? ""
    : `
      <small><a href="${esc(asset.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(asset.creator)}</a>
      / ${asset.licenseUrl ? `<a href="${esc(asset.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(asset.license)}</a>` : esc(asset.license)}</small>`;
  return `<figure class="lesson-figure">
    <a class="lesson-figure__enlarge" href="${esc(src)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: ${esc(asset.title)}" title="Open full-size image">
      <img src="${esc(src)}" srcset="${esc(srcset)}" sizes="(max-width: 700px) calc(100vw - 88px), 650px"
        width="${asset.width}" height="${asset.height}" alt="${esc(block.alt)}" loading="lazy" decoding="async">
    </a>
    <figcaption>${esc(block.caption)}${credit}</figcaption>
    ${block.look ? `<details class="look-closer"><summary><span>Look closer</span>${esc(block.look.ask)}</summary><p>${esc(block.look.answer)}</p></details>` : ""}
  </figure>`;
}
