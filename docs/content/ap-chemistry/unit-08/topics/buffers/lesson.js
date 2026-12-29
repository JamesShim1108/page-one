import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.8", {
  summary:
    "Add acid to pure water, and the pH crashes. Add it to a buffer, and almost nothing happens.",
  minutes: 6,
  learningGoals: [
    "8.8.A Explain the relationship between the ability of a buffer to stabilize pH and the reactions that occur when an acid or a base is added to a buffered solution.",
  ],
  bigIdea:
    "A buffer holds a weak acid and its conjugate base. One uses up added base, and the other uses up added acid.",
  context: "Your blood stays near pH 7.4 all day. Here is how.",
  sections: [
    section(
      "parts",
      "Two partners in one beaker",
      [
        "A buffer has large amounts of both HA and A⁻. You can make one by mixing a weak acid with a salt of its conjugate base, or by adding some strong base to a weak acid.",
        sort(
          "Is it a buffer?",
          "Look for a weak acid and its conjugate base, both in large amounts.",
          ["A buffer", "Not a buffer"],
          [
            [
              "0.1 M CH₃COOH and 0.1 M CH₃COONa",
              0,
              "A weak acid and its conjugate base.",
            ],
            [
              "0.1 M HCl and 0.1 M NaCl",
              1,
              "HCl is strong, and Cl⁻ is not a base in water.",
            ],
            ["0.1 M NH₃ and 0.1 M NH₄Cl", 0, "A weak base and its conjugate acid."],
            [
              "1.0 L of 0.2 M HF with 0.1 mol of NaOH",
              0,
              "Half of the HF turns into F⁻, so both are present.",
            ],
          ],
        ),
      ],
      "A weak pair, and plenty of both.",
    ),
    section(
      "work",
      "What each partner does",
      [
        "Add a little strong acid. A⁻ takes the protons: A⁻ + H₃O⁺ → HA + H₂O. Add a little strong base. HA gives up protons: HA + OH⁻ → A⁻ + H₂O.",
        "In both cases, a strong acid or base is turned into a weak one. The ratio of A⁻ to HA changes only a little, so the pH does too.",
        graph(
          "Adding HCl to 1 L of water and to 1 L of a buffer",
          "pH against millimoles of HCl added. The buffer has 0.10 mol each of acetic acid and acetate. The line for the buffer goes from 4.74 to about 4.65. The curve for water starts at 7, falls at once to about 3, and ends near 2.",
          [0, 10],
          [0, 8],
          {
            height: 260,
            ticks: { x: 2, y: 2 },
            axisLabels: { x: "mmol of HCl", y: "pH" },
            interactive: false,
            functions: [
              { expr: "4.74 + log((100-x)/(100+x))", label: "buffer", labelAt: 7 },
              {
                expr: "3 - log(x + 0.0001)",
                domain: [0, 10],
                color: 3,
                label: "water",
                labelAt: 6,
              },
            ],
          },
        ),
        order(
          "Explain why a buffer resists a drop in pH",
          "Put the sentences in order.",
          [
            "H₃O⁺ from the strong acid is added.",
            "It reacts with A⁻, the conjugate base.",
            "This makes HA, a weak acid.",
            "Little of the added H₃O⁺ stays in the solution.",
            "So the pH hardly changes.",
          ],
          "Write the equation, and name the partner that reacts.",
        ),
      ],
      "A⁻ takes acid. HA takes base.",
    ),
  ],
  terms: {
    Buffer:
      "A solution with large amounts of a weak acid and its conjugate base, which resists changes in pH.",
    "Conjugate pair": "An acid and the base that is left when it loses one proton.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Resists” is not “prevents”",
      body: "The pH of a buffer does change, by a small amount.",
      transferQuestion:
        "What happens if you go on adding acid until all of the A⁻ has reacted?",
      feedback:
        "The buffer is used up. After that, added H₃O⁺ stays in the solution, and the pH falls quickly, as it does in water.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
