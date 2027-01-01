import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.8", {
  summary:
    "How to identify acids, bases, and conjugate pairs in a proton-transfer reaction.",
  minutes: 9,
  learningGoals: [
    "4.8.A Identify species as Brønsted-Lowry acids, bases, and/or conjugate acid-base pairs, based on proton transfer.",
  ],
  bigIdea:
    "An acid gives away a proton, and a base takes it. What is left of each can go the other way.",
  context: "This is a first look. Unit 8 builds on it with pH, buffers, and weak acids.",
  sections: [
    section(
      "proton-transfer",
      "Who gives, and who takes?",
      [
        "In the Brønsted-Lowry model, an acid is a proton donor and a base is a proton acceptor. A proton is H⁺, a hydrogen atom without its electron.",
        "Look at HF + H₂O ⇌ F⁻ + H₃O⁺. HF gives a proton, so it is the acid. H₂O takes it, so it is the base.",
        order(
          "Find the acid and the base in NH₃ + H₂O ⇌ NH₄⁺ + OH⁻",
          "Put the steps in order.",
          [
            "Compare each reactant with the product that looks like it",
            "NH₃ became NH₄⁺, so it gained H⁺",
            "H₂O became OH⁻, so it lost H⁺",
            "So NH₃ is the base, and H₂O is the acid",
          ],
          "Follow the H⁺. You do not have to memorize which substance is which.",
        ),
        [
          "Water plays both parts",
          "Water was the base with HF, and it is the acid with NH₃. Its role depends on its partner.",
        ],
      ],
      "Acid: loses H⁺. Base: gains H⁺.",
    ),
    section(
      "conjugates",
      "Partners that differ by one H⁺.",
      [
        "After an acid loses its proton, what is left can take one back. It is the conjugate base of the acid. After a base gains a proton, it becomes the conjugate acid.",
        table(
          "Conjugate pairs",
          ["Acid", "Conjugate base", "Difference"],
          [
            ["HCl", "Cl⁻", "One H⁺"],
            ["HC₂H₃O₂", "C₂H₃O₂⁻", "One H⁺"],
            ["NH₄⁺", "NH₃", "One H⁺"],
            ["H₃O⁺", "H₂O", "One H⁺"],
            ["H₂O", "OH⁻", "One H⁺"],
          ],
        ),
        "To find a conjugate base, remove one H⁺ and lower the charge by 1. To find a conjugate acid, add one H⁺ and raise the charge by 1.",
        sort(
          "Is it a conjugate pair?",
          "The two must differ by exactly one H⁺.",
          ["Conjugate pair", "Not a pair"],
          [
            ["HNO₃ and NO₃⁻", 0, "They differ by one H⁺."],
            [
              "H₂SO₄ and SO₄²⁻",
              1,
              "They differ by two H⁺. The conjugate base of H₂SO₄ is HSO₄⁻.",
            ],
            ["HCO₃⁻ and CO₃²⁻", 0, "They differ by one H⁺."],
            [
              "H₃O⁺ and OH⁻",
              1,
              "They differ by two H⁺. The conjugate base of H₃O⁺ is H₂O.",
            ],
          ],
        ),
      ],
      "One H⁺ apart: a conjugate pair.",
    ),
    section(
      "strong-and-weak",
      "How completely does it ionize?",
      [
        "A strong acid, such as HCl or HNO₃, ionizes completely in water. Almost no HCl molecules are left. A weak acid, such as HF or acetic acid, ionizes only a little. Most of its molecules stay whole.",
        "The equation shows this. A single arrow, →, is used for a strong acid. A double arrow, ⇌, is used for a weak one.",
        [
          "Strong is not the same as concentrated",
          "Strength is about the fraction that ionizes. Concentration is about how much acid is in each liter. A dilute solution of a strong acid is still a strong acid.",
        ],
      ],
      "Strong: all ions. Weak: mostly molecules.",
    ),
  ],
  terms: {
    "Brønsted-Lowry acid": "A particle that donates a proton, H⁺.",
    "Brønsted-Lowry base": "A particle that accepts a proton, H⁺.",
    "Conjugate acid-base pair": "Two particles that differ by one H⁺.",
    "Strong acid": "An acid that ionizes completely in water.",
    "Weak acid": "An acid that ionizes only partly in water.",
    "Hydronium ion": "H₃O⁺, a water molecule that has accepted a proton.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Strong acid, weak partner",
      body: "A strong acid gives up its proton so easily that its conjugate base hardly wants it back. That is why Cl⁻ does not act as a base in water. The conjugate base of a weak acid, such as F⁻, does take back protons.",
      transferQuestion:
        "In HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺, identify the two conjugate pairs.",
      feedback:
        "HSO₄⁻ (acid) with SO₄²⁻ (its conjugate base), and H₂O (base) with H₃O⁺ (its conjugate acid).",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
