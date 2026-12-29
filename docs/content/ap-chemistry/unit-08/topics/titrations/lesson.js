import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.5", {
  summary:
    "A titration curve is a story with four scenes. Learn to read them, and you can find a concentration, a pKa, and even the number of protons.",
  minutes: 10,
  learningGoals: [
    "8.5.A Explain results from the titration of a mono- or polyprotic acid or base solution, in relation to the properties of the solution and its components.",
  ],
  bigIdea:
    "Halfway to the equivalence point, pH = pKa. At the equivalence point, the moles are equal.",
  context:
    "In Topic 8.4, you mixed one amount. In a titration, you add a little at a time and draw a graph.",
  sections: [
    section(
      "curve",
      "Four scenes on one curve",
      [
        graph(
          "Titration of a weak acid (pKa = 4.7) with a strong base",
          "pH against volume of base added. The curve starts at 2.9, rises quickly at first, and then slowly through a flat part around 12.5 mL, where the pH is 4.7. It rises steeply at 25 mL, where the pH is 8.7, and levels off near 12.5.",
          [0, 42],
          [0, 14],
          {
            height: 330,
            ticks: { x: 5, y: 2 },
            axisLabels: { x: "mL of NaOH", y: "pH" },
            interactive: false,
            curves: [
              {
                through: [
                  [0, 2.9],
                  [0.8, 3.3],
                  [2.5, 3.8],
                  [5, 4.1],
                  [7.5, 4.37],
                  [10, 4.57],
                  [12.5, 4.74],
                  [15, 4.92],
                  [17.5, 5.11],
                  [20, 5.35],
                  [22.5, 5.7],
                  [24, 6.13],
                  [24.7, 6.7],
                  [25, 8.72],
                  [25.3, 10.8],
                  [26, 11.3],
                  [28, 11.75],
                  [31, 12.03],
                  [35, 12.22],
                  [42, 12.4],
                ],
              },
            ],
            points: [
              { at: [12.5, 4.74], label: "pH = pKa", position: "s" },
              { at: [25, 8.72], label: "equivalence point", position: "w" },
            ],
          },
        ),
        table(
          "The four scenes",
          ["Where", "What is in the flask"],
          [
            ["Start", "only HA"],
            ["Flat part", "HA and A⁻, a buffer"],
            ["Equivalence point", "only A⁻"],
            ["After it", "A⁻ and extra OH⁻"],
          ],
        ),
        sort(
          "Which scene is it?",
          "The equivalence point is at 25 mL.",
          ["Only HA", "HA and A⁻", "Only A⁻", "A⁻ and OH⁻"],
          [
            ["0 mL added", 0, "Nothing has reacted yet."],
            ["10 mL added", 1, "Some of the acid has reacted."],
            ["25 mL added", 2, "All of the acid has reacted, and no base is extra."],
            ["35 mL added", 3, "10 mL of base is extra."],
          ],
        ),
      ],
      "Acid, buffer, conjugate base, extra base.",
    ),
    section(
      "points",
      "Two points to find",
      [
        "At the equivalence point, moles of base added = moles of acid at the start. Use it to find an unknown concentration.",
        "At half of that volume, half of the acid has turned into A⁻. So [HA] = [A⁻], and pH = pKa. You can read pKa straight from the graph.",
        order(
          "25.0 mL of a weak acid needs 20.0 mL of 0.150 M NaOH. At 10.0 mL, the pH was 4.20. Find the concentration and Ka",
          "Put the steps in order.",
          [
            "Moles of base at the equivalence point: 0.0200 × 0.150 = 0.00300 mol.",
            "The acid had the same number of moles: 0.00300 mol.",
            "Concentration: 0.00300/0.0250 = 0.120 M.",
            "10.0 mL is half of 20.0 mL, so pKa = 4.20.",
            "Ka = 10^(−4.20) = 6.3 × 10⁻⁵.",
          ],
          "The half-equivalence point gives pKa without any other calculation.",
        ),
      ],
      "Equal moles, and half of that.",
    ),
    section(
      "shapes",
      "Compare the shapes",
      [
        table(
          "pH at the equivalence point",
          ["Titration", "pH", "Because…"],
          [
            [
              "strong acid with strong base",
              "7",
              "only water and spectator ions are left",
            ],
            ["weak acid with strong base", "above 7", "A⁻ is a weak base"],
            ["weak base with strong acid", "below 7", "HB⁺ is a weak acid"],
          ],
        ),
        "An acid with two protons, such as H₂SO₃, gives a curve with two steep parts. Count them, and you know the number of acidic protons. Each flat part shows one pKa.",
        [
          "Weak does not mean less base",
          "10 mL of 0.1 M HF and 10 mL of 0.1 M HCl need exactly the same amount of NaOH. The number of moles matters, and not the strength.",
        ],
      ],
      "One steep part for each proton.",
    ),
  ],
  terms: {
    "Titration curve": "A graph of pH against the volume of titrant added.",
    "Equivalence point":
      "The point at which the moles of titrant match the moles of the substance in the flask.",
    "Half-equivalence point":
      "The point at which half of a weak acid or base has reacted, so pH = pKa.",
    "Polyprotic acid":
      "An acid with more than one proton to give, such as H₂SO₃ or H₃PO₄.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Start at the start",
      body: "Two curves have the same equivalence volume. One starts at pH 1 and the other at pH 3.",
      transferQuestion: "What can you say about the two acids?",
      feedback:
        "They have the same number of moles, because they need the same amount of base. The one that starts at pH 1 is strong, or at least stronger, because it makes more H₃O⁺ at the same concentration.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
