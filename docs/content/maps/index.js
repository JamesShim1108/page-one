// Route maps for lessons, drawn from public-domain coastlines (see land.js).
//
//   routeMap({
//     title, caption, alt,
//     view: [west, south, east, north],              // degrees
//     routes: [{ label, points: [[lon, lat], ...], sea: true }],
//     places: [{ name, at: [lon, lat], clue, side: "left" }],
//   })
//
// The result is an ordinary "map" block. A place's `clue` is shown when it is
// tapped and is the question in the map quiz, so it must not contain the name.
import { land } from "./land.js";

const WIDTH = 720;

// Keep only the part of a coastline inside the view (Sutherland–Hodgman).
function clip(ring, [west, south, east, north]) {
  const edges = [
    [(p) => p[0] >= west, (a, b) => cut(a, b, 0, west)],
    [(p) => p[0] <= east, (a, b) => cut(a, b, 0, east)],
    [(p) => p[1] >= south, (a, b) => cut(a, b, 1, south)],
    [(p) => p[1] <= north, (a, b) => cut(a, b, 1, north)],
  ];
  let points = ring;
  for (const [inside, meet] of edges) {
    const next = [];
    points.forEach((point, index) => {
      const before = points[(index + points.length - 1) % points.length];
      if (inside(point)) {
        if (!inside(before)) next.push(meet(before, point));
        next.push(point);
      } else if (inside(before)) next.push(meet(before, point));
    });
    points = next;
    if (!points.length) break;
  }
  return points;
}
function cut(a, b, axis, value) {
  const share = (value - a[axis]) / (b[axis] - a[axis]);
  return [a[0] + share * (b[0] - a[0]), a[1] + share * (b[1] - a[1])];
}

// A smooth line through every stop.
function curve(points) {
  const at = (index) => points[Math.max(0, Math.min(points.length - 1, index))];
  let path = `M${points[0].join(" ")}`;
  for (let index = 0; index < points.length - 1; index += 1) {
    const [p0, p1, p2, p3] = [at(index - 1), at(index), at(index + 1), at(index + 2)];
    const handle = (from, to, base, sign) =>
      [0, 1].map((axis) => Math.round(base[axis] + (sign * (to[axis] - from[axis])) / 6));
    path += `C${handle(p0, p2, p1, 1).join(" ")} ${handle(p1, p3, p2, -1).join(" ")} ${p2.join(" ")}`;
  }
  return path;
}

export function routeMap({ title, caption, alt, view, routes, places }) {
  const [west, south, east, north] = view;
  const scale = WIDTH / (east - west);
  // Stretch latitude to suit the middle of the view, so shapes look natural.
  const tall = scale / Math.cos((((north + south) / 2) * Math.PI) / 180);
  const height = Math.round((north - south) * tall);
  const project = ([lon, lat]) => [
    Math.round((lon - west) * scale),
    Math.round((north - lat) * tall),
  ];
  const coast = land
    .map((ring) => clip(ring, view))
    .filter((ring) => ring.length > 2)
    .map((ring) => `M${ring.map((point) => project(point).join(" ")).join("L")}Z`)
    .join("");
  return {
    type: "map",
    title,
    caption,
    alt,
    width: WIDTH,
    height,
    land: coast,
    routes: routes.map((route) => ({
      label: route.label,
      sea: Boolean(route.sea),
      path: curve(route.points.map(project)),
    })),
    places: places.map((place) => {
      const [x, y] = project(place.at);
      return { name: place.name, clue: place.clue, x, y, side: place.side || "right" };
    }),
  };
}
