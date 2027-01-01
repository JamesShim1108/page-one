// Route maps: tap a place to read about it, or take the map quiz. The lesson
// data holds finished shapes, so this module only draws and responds.
import { escapeHtml as esc } from "./ui.js";

const markers = (block) =>
  block.places
    .map(
      (place, index) =>
        `<g class="map-place" data-map-place="${index}" tabindex="0" role="button" aria-label="${esc(place.name)}"><circle class="map-hit" cx="${place.x}" cy="${place.y}" r="30"/><circle class="map-dot" cx="${place.x}" cy="${place.y}" r="8"/><text class="map-label" x="${place.x + (place.side === "left" ? -14 : 14)}" y="${place.y + (place.side === "below" ? 30 : 6)}" text-anchor="${place.side === "left" ? "end" : "start"}">${esc(place.name)}</text></g>`,
    )
    .join("");

export function renderMap(block) {
  const kinds = [...new Set(block.routes.map((route) => route.sea))];
  return `<figure class="route-map" data-route-map='${esc(JSON.stringify(block.places.map(({ name, clue }) => ({ name, clue }))))}'>
    <div class="route-map-head"><p>${esc(block.title)}</p><button type="button" class="btn secondary" data-map-quiz>Start map quiz</button></div>
    <svg viewBox="0 0 ${block.width} ${block.height}" role="group" aria-label="${esc(block.alt)}"><path class="map-land" d="${esc(block.land)}"/>${block.routes.map((route) => `<path class="map-route ${route.sea ? "is-sea" : ""}" d="${esc(route.path)}"><title>${esc(route.label)}</title></path>`).join("")}${markers(block)}</svg>
    <p class="route-map-key">${kinds.map((sea) => `<span class="${sea ? "is-sea" : ""}">${sea ? "Sea route" : "Overland route"}</span>`).join("")}</p>
    <div class="route-map-panel" data-map-panel aria-live="polite"><p>Select a place to see its significance.</p></div>
    <figcaption>${esc(block.caption)}</figcaption>
  </figure>`;
}

function shuffled(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

// Question state lives on the figure, so several maps can share one page.
const games = new WeakMap();

function mark(map, index) {
  map.querySelectorAll("[data-map-place]").forEach((place) => {
    const active = Number(place.dataset.mapPlace) === index;
    place.classList.toggle("is-active", active);
    if (active) place.parentNode.append(place); // Draw the chosen place on top.
  });
}

function ask(map) {
  const game = games.get(map);
  const panel = map.querySelector("[data-map-panel]");
  const index = game.order[game.at];
  if (index === undefined) {
    map.classList.remove("is-quiz");
    mark(map, -1);
    panel.innerHTML = `<p><strong>${game.right} of ${game.order.length} on the first try.</strong> ${game.right === game.order.length ? "You identified every place on this map." : "Review the places you missed, and then try again."}</p>`;
    map.querySelector("[data-map-quiz]").textContent = "Repeat the quiz";
    return;
  }
  const others = shuffled(
    game.places.map((_, other) => other).filter((o) => o !== index),
  );
  mark(map, index);
  panel.innerHTML = `<p><strong>What is the marked place?</strong> ${esc(game.places[index].clue)}</p><div class="route-map-choices">${shuffled(
    [index, ...others.slice(0, 3)],
  )
    .map(
      (choice) =>
        `<button type="button" class="tp-chip" data-map-choice="${choice}">${esc(game.places[choice].name)}</button>`,
    )
    .join("")}</div>`;
}

export function installMaps(root) {
  const explore = (map, index) => {
    if (map.classList.contains("is-quiz")) return;
    const place = JSON.parse(map.dataset.routeMap)[index];
    mark(map, index);
    map.querySelector("[data-map-panel]").innerHTML =
      `<p><strong>${esc(place.name)}.</strong> ${esc(place.clue)}</p>`;
  };
  root.addEventListener("click", (event) => {
    const map = event.target.closest?.("[data-route-map]");
    if (!map) return;
    const place = event.target.closest("[data-map-place]");
    if (place) return explore(map, Number(place.dataset.mapPlace));
    if (event.target.closest("[data-map-quiz]")) {
      const places = JSON.parse(map.dataset.routeMap);
      games.set(map, {
        places,
        order: shuffled(places.map((_, index) => index)),
        at: 0,
        right: 0,
        missed: false,
      });
      map.classList.add("is-quiz");
      return ask(map);
    }
    const choice = event.target.closest("[data-map-choice]");
    if (!choice) return;
    const game = games.get(map);
    if (Number(choice.dataset.mapChoice) === game.order[game.at]) {
      if (!game.missed) game.right += 1;
      game.at += 1;
      game.missed = false;
      ask(map);
      map.querySelector("[data-map-choice]")?.focus({ preventScroll: true });
    } else {
      game.missed = true;
      choice.disabled = true;
      choice.classList.add("is-wrong");
    }
  });
  root.addEventListener("keydown", (event) => {
    const place = event.target.closest?.("[data-map-place]");
    if (!place || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    explore(place.closest("[data-route-map]"), Number(place.dataset.mapPlace));
  });
}
