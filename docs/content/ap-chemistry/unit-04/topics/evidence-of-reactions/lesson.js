import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary: "How to use observations as evidence that a new substance has formed.",
  minutes: 8,
  learningGoals: ["4.1.A Identify evidence of chemical and physical changes in matter."],
  bigIdea:
    "A chemical change makes a new substance. You cannot see that directly, so you look for clues, and you check that nothing simpler explains them.",
  context:
    "The first three units described substances. This unit is about turning one substance into another and keeping count of the particles.",
  sections: [
    section(
      "two-changes",
      "Same substance, or a new one?",
      [
        "In a physical change, the substances stay the same. Only their form or arrangement changes. Changes of state, such as boiling, are physical changes. So is making a mixture, such as stirring sugar into tea.",
        "In a chemical change, also called a chemical reaction, substances turn into different substances with different properties. Rust is not a kind of iron. It is a new compound.",
        sort(
          "Physical or chemical?",
          "Ask whether a new substance has formed.",
          ["Physical change", "Chemical change"],
          [
            ["Ice melts in a glass.", 0, "It is H₂O before and after."],
            ["A nail rusts in the rain.", 1, "Iron and oxygen form iron oxide."],
            [
              "Salt and pepper are mixed.",
              0,
              "Both substances are still there, and you could separate them.",
            ],
            ["Milk turns sour.", 1, "Bacteria turn the sugar in the milk into an acid."],
            [
              "Dry ice disappears into the air.",
              0,
              "Solid CO₂ becomes CO₂ gas. This is sublimation.",
            ],
          ],
        ),
      ],
      "Physical: same substances. Chemical: new substances.",
    ),
    section(
      "the-clues",
      "Four clues, and how each one can fool you.",
      [
        table(
          "Evidence that a chemical change may have happened",
          ["Clue", "A chemical example", "A physical change that looks alike"],
          [
            ["Heat or light is given off", "A match burns", "A light bulb glows"],
            ["A gas forms", "Vinegar and baking soda bubble", "Water boils"],
            [
              "A precipitate forms",
              "Two clear solutions turn cloudy with a solid",
              "Sugar crystals form as a syrup cools",
            ],
            [
              "The color changes",
              "A cut apple turns brown",
              "Food coloring spreads in water",
            ],
          ],
        ),
        [
          "What is in the bubbles?",
          "Bubbles alone do not prove a reaction. In boiling water the bubbles are water vapor, the same substance. In vinegar and baking soda they are carbon dioxide, which was not there before.",
        ],
        "The more clues you have, the stronger the case. The best evidence is a test which shows that the product has different properties, such as a different melting point.",
      ],
      "A clue suggests a reaction. A new substance proves it.",
    ),
  ],
  terms: {
    "Physical change": "A change in form or arrangement that makes no new substance.",
    "Chemical change": "A change that turns substances into different substances.",
    Precipitate: "A solid that forms when two solutions are mixed.",
  },
  connections: [
    {
      type: "Lab",
      title: "Claim, evidence, and another explanation",
      body: "In a lab report, state the change, give the observation, and rule out a physical cause. “The mixture became hot” is stronger if you add that neither liquid was heated.",
      transferQuestion:
        "Two clear, colorless solutions are mixed, and a yellow solid appears. What does this suggest, and why?",
      feedback:
        "A chemical change. A precipitate with a new color formed, and neither solution contained a yellow solid.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
