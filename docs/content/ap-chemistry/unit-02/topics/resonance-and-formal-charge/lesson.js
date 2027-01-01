import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "How to use resonance and formal charge when more than one Lewis diagram is possible.",
  minutes: 10,
  learningGoals: [
    "2.6.A Represent a molecule with a Lewis diagram that accounts for resonance between equivalent structures or that uses formal charge to select between nonequivalent structures.",
  ],
  bigIdea:
    "If the diagrams are equivalent, the real molecule is a blend of them. If they are not, formal charge shows which one describes it best.",
  context:
    "The method of Topic 2.5 sometimes gives more than one answer. This topic tells you how to handle that.",
  sections: [
    section(
      "resonance",
      "Equivalent diagrams: resonance.",
      [
        image(
          "nitrate",
          "Three Lewis diagrams of the nitrate ion in brackets, joined by double-headed arrows. In each one, the double bond from nitrogen goes to a different oxygen.",
          "Three resonance structures of the nitrate ion, NO₃⁻, drawn by Page One.",
          [
            "What moves from one structure to the next? What stays in place?",
            "Only electrons move: the double bond and some lone pairs. The atoms stay in place.",
          ],
        ),
        "Experiments show that all three N–O bonds in nitrate have the same length, between the lengths of a single and a double bond. No one diagram shows that. The real ion is a resonance hybrid, a blend of all three.",
        "To find the average bond order, divide the number of bonds by the number of positions. Nitrate has 4 bonds in 3 positions, so each N–O bond has an order of 4/3.",
        [
          "It does not switch back and forth",
          "The ion does not flip among three forms. It is one structure all the time, with electrons spread over all three bonds.",
        ],
      ],
      "Bonds in a resonance hybrid are identical, with a fractional bond order.",
    ),
    section(
      "formal-charge",
      "Different diagrams: formal charge.",
      [
        "Formal charge is a way of counting. For each atom: formal charge = valence electrons − lone pair electrons − (bonding electrons ÷ 2). It is the same as valence electrons − dots − lines.",
        table(
          "How to choose the best diagram",
          ["Order", "Rule"],
          [
            ["1", "Formal charges should be as close to 0 as possible."],
            [
              "2",
              "Any negative formal charge should be on the more electronegative atom.",
            ],
            ["3", "The formal charges must add up to the charge of the species."],
          ],
        ),
        order(
          "Find the formal charge on each atom in O=C=O",
          "Put the steps in order.",
          [
            "Oxygen has 6 valence electrons",
            "Each oxygen has 4 dots and 2 lines: 6 − 4 − 2 = 0",
            "Carbon has 4 valence electrons",
            "Carbon has 0 dots and 4 lines: 4 − 0 − 4 = 0",
            "Check the total: 0 + 0 + 0 = 0, the charge of CO₂",
          ],
          "Adding the charges at the end catches most counting errors.",
        ),
        "Compare :O≡C–O: with three lone pairs on the second oxygen. Its formal charges are +1, 0, and −1. The diagram with two double bonds has only zeros, so it is the better one.",
        sort(
          "Formal charge",
          "Find the formal charge of the atom described.",
          ["−1", "0", "+1"],
          [
            ["O with 1 line and 6 dots", 0, "6 − 6 − 1 = −1."],
            ["N with 4 lines and 0 dots", 2, "5 − 0 − 4 = +1. This is N in NH₄⁺."],
            ["N with 3 lines and 2 dots", 1, "5 − 2 − 3 = 0. This is N in NH₃."],
            ["O with 3 lines and 2 dots", 2, "6 − 2 − 3 = +1."],
            ["C with 4 lines and 0 dots", 1, "4 − 0 − 4 = 0."],
          ],
        ),
      ],
      "Valence − dots − lines. Choose the diagram whose values are closest to 0.",
    ),
    section(
      "limits",
      "The model has limits.",
      [
        "A Lewis diagram cannot give an octet to every atom when the number of valence electrons is odd. NO has 11. One electron must be unpaired, and no diagram fits the measured properties perfectly.",
      ],
      "An odd number of electrons is a sign that the Lewis model is only approximate.",
    ),
  ],
  terms: {
    Resonance:
      "The use of two or more equivalent Lewis diagrams to describe one species.",
    "Resonance hybrid": "The actual structure, a blend of the resonance structures.",
    "Formal charge":
      "Valence electrons minus lone pair electrons minus half of the bonding electrons.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Compare bond lengths",
      body: "A higher average bond order means a shorter bond. In nitrite, NO₂⁻, there are 3 bonds in 2 positions, an order of 1.5. In nitrate the order is 1.33. So the N–O bonds in nitrite are shorter.",
      transferQuestion:
        "Carbonate, CO₃²⁻, has three resonance structures, each with one double bond. What is the average C–O bond order?",
      feedback: "4 bonds in 3 positions gives 4/3, about 1.33.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "princeton"],
});
