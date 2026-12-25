// AP Chemistry topic titles and practices, passed to the shared course kit.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "chem",
  learn: "Understand the chemistry.",
  topics: {
    1.1: "Moles and Molar Mass",
    1.2: "Mass Spectra of Elements",
    1.3: "Elemental Composition of Pure Substances",
    1.4: "Composition of Mixtures",
    1.5: "Atomic Structure and Electron Configuration",
    1.6: "Photoelectron Spectroscopy",
    1.7: "Periodic Trends",
    1.8: "Valence Electrons and Ionic Compounds",
  },
  skills: {
    1: "models",
    2: "question-and-method",
    3: "representing-data",
    4: "model-analysis",
    5: "mathematical-routines",
    6: "argumentation",
  },
});
export const { lesson, bank, mix } = kit;

// graph(caption, alt, x window, y window, drawing)
export const graph = (caption, alt, x, y, drawing) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y },
  ...drawing,
});

/**
 * A mass spectrum drawn as vertical lines.
 *   peaks: [[mass, relative abundance in percent], ...]
 */
export const massSpectrum = (caption, alt, x, peaks, extra = {}) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y: [0, 100] },
  ticks: { x: 1, y: 20 },
  axisLabels: { x: "mass (amu)", y: "%" },
  segments: peaks.map(([mass, percent]) => ({
    from: [mass, 0],
    to: [mass, percent],
    label: `${percent}%`,
  })),
  interactive: false,
  ...extra,
});

/**
 * A photoelectron spectrum. Peaks are evenly spaced, with binding energy increasing to
 * the left and the scale shown only at each peak, as in simplified exam figures.
 *   peaks: [[binding energy in MJ/mol, electrons], ...] from left to right
 */
export const pes = (caption, alt, peaks) => {
  const center = (index) => 2 + index * 3;
  const shape = peaks
    .map(([, electrons], index) => `${electrons}exp(-30(x - ${center(index)})^2)`)
    .join(" + ");
  return {
    type: "graph",
    caption,
    alt,
    window: { x: [0, 2.5 + peaks.length * 3], y: [0, 7] },
    ticks: {
      x: peaks.map(([energy], index) => ({
        at: center(index),
        label: energy < 1 ? energy.toFixed(2) : String(energy),
      })),
      y: 1,
    },
    axisLabels: { x: "MJ/mol", y: "electrons" },
    height: 260,
    functions: [{ expr: shape }],
    interactive: false,
  };
};
