// AP Environmental Science topic titles and practices, passed to the shared course kit.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "apes",
  learn: "Understand the science.",
  topics: {
    1.1: "Introduction to Ecosystems",
    1.2: "Terrestrial Biomes",
    1.3: "Aquatic Biomes",
    1.4: "The Carbon Cycle",
    1.5: "The Nitrogen Cycle",
    1.6: "The Phosphorus Cycle",
    1.7: "The Hydrologic (Water) Cycle",
    1.8: "Primary Productivity",
    1.9: "Trophic Levels",
    "1.10": "Energy Flow and the 10% Rule",
    1.11: "Food Chains and Food Webs",
  },
  skills: {
    1: "concept-explanation",
    2: "visual-representations",
    3: "text-analysis",
    4: "scientific-experiments",
    5: "data-analysis",
    6: "mathematical-routines",
    7: "environmental-solutions",
  },
});
export const { lesson, bank, mix } = kit;

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `apes-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});

// graph(caption, alt, x window, y window, drawing)
export const graph = (caption, alt, x, y, drawing) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y },
  ...drawing,
});
