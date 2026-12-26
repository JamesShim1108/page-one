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
    2.1: "Types of Chemical Bonds",
    2.2: "Intramolecular Force and Potential Energy",
    2.3: "Structure of Ionic Solids",
    2.4: "Structure of Metals and Alloys",
    2.5: "Lewis Diagrams",
    2.6: "Resonance and Formal Charge",
    2.7: "VSEPR and Hybridization",
    3.1: "Intermolecular and Interparticle Forces",
    3.2: "Properties of Solids",
    3.3: "Solids, Liquids, and Gases",
    3.4: "Ideal Gas Law",
    3.5: "Kinetic Molecular Theory",
    3.6: "Deviation from Ideal Gas Law",
    3.7: "Solutions and Mixtures",
    3.8: "Representations of Solutions",
    3.9: "Separation of Solutions and Mixtures",
    "3.10": "Solubility",
    3.11: "Spectroscopy and the Electromagnetic Spectrum",
    3.12: "Properties of Photons",
    3.13: "Beer-Lambert Law",
    4.1: "Introduction for Reactions",
    4.2: "Net Ionic Equations",
    4.3: "Representations of Reactions",
    4.4: "Physical and Chemical Changes",
    4.5: "Stoichiometry",
    4.6: "Introduction to Titration",
    4.7: "Types of Chemical Reactions",
    4.8: "Introduction to Acid-Base Reactions",
    4.9: "Oxidation-Reduction (Redox) Reactions",
    5.1: "Reaction Rates",
    5.2: "Introduction to Rate Law",
    5.3: "Concentration Changes Over Time",
    5.4: "Elementary Reactions",
    5.5: "Collision Model",
    5.6: "Reaction Energy Profile",
    5.7: "Introduction to Reaction Mechanisms",
    5.8: "Reaction Mechanism and Rate Law",
    5.9: "Pre-Equilibrium Approximation",
    "5.10": "Multistep Reaction Energy Profile",
    5.11: "Catalysis",
    6.1: "Endothermic and Exothermic Processes",
    6.2: "Energy Diagrams",
    6.3: "Heat Transfer and Thermal Equilibrium",
    6.4: "Heat Capacity and Calorimetry",
    6.5: "Energy of Phase Changes",
    6.6: "Introduction to Enthalpy of Reaction",
    6.7: "Bond Enthalpies",
    6.8: "Enthalpy of Formation",
    6.9: "Hess’s Law",
    7.1: "Introduction to Equilibrium",
    7.2: "Direction of Reversible Reactions",
    7.3: "Reaction Quotient and Equilibrium Constant",
    7.4: "Calculating the Equilibrium Constant",
    7.5: "Magnitude of the Equilibrium Constant",
    7.6: "Properties of the Equilibrium Constant",
    7.7: "Calculating Equilibrium Concentrations",
    7.8: "Representations of Equilibrium",
    7.9: "Introduction to Le Châtelier’s Principle",
    "7.10": "Reaction Quotient and Le Châtelier’s Principle",
    7.11: "Introduction to Solubility Equilibria",
    7.12: "Common-Ion Effect",
    8.1: "Introduction to Acids and Bases",
    8.2: "pH and pOH of Strong Acids and Bases",
    8.3: "Weak Acid and Base Equilibria",
    8.4: "Acid-Base Reactions and Buffers",
    8.5: "Acid-Base Titrations",
    8.6: "Molecular Structure of Acids and Bases",
    8.7: "pH and pKa",
    8.8: "Properties of Buffers",
    8.9: "Henderson-Hasselbalch Equation",
    "8.10": "Buffer Capacity",
    8.11: "pH and Solubility",
    9.1: "Introduction to Entropy",
    9.2: "Absolute Entropy and Entropy Change",
    9.3: "Gibbs Free Energy and Thermodynamic Favorability",
    9.4: "Thermodynamic and Kinetic Control",
    9.5: "Free Energy and Equilibrium",
    9.6: "Free Energy of Dissolution",
    9.7: "Coupled Reactions",
    9.8: "Galvanic (Voltaic) and Electrolytic Cells",
    9.9: "Cell Potential and Free Energy",
    "9.10": "Cell Potential Under Nonstandard Conditions",
    9.11: "Electrolysis and Faraday’s Law",
  },
  frqStyle: {
    exam: "AP Chemistry",
    instructions:
      "A calculator and a periodic table are allowed. Allow about 23 minutes for a 10-point question and 9 minutes for a 4-point question. Show your work with units.",
    placeholder: "Show your work with units, or explain in one or two sentences.",
    scaffold: [
      [
        "Show the units",
        "Write units in each step of a calculation, and round only at the end.",
      ],
      [
        "Name the particles",
        "When you explain, refer to protons, electrons, ions, and distance.",
      ],
      [
        "Answer the question asked",
        "Compare means that you must mention both substances.",
      ],
    ],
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
export const { lesson, bank, mix, frq } = kit;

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

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `chem-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});

/**
 * Potential energy against distance for a bond, as a Morse curve.
 *   depth: bond energy in kJ/mol; length: bond length in pm; width: how narrow the well is
 */
export const well = (depth, length, width) =>
  `${depth}*((1 - exp(-${width}*(x - ${length})))^2 - 1)`;
