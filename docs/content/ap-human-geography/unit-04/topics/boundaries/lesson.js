import { image, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("4.4", {
  summary: "Ask one question about any border: which came first, the line or the people?",
  minutes: 7,
  learningGoals: ["IMP-4.A Define types of political boundaries used by geographers."],
  bigIdea:
    "The name of a boundary tells you its history. Who drew it, when, and with whom in mind?",
  context:
    "There are six names to learn. Four are about time and people, and two are about shape and purpose.",
  sections: [
    section(
      "before-after",
      "The line or the people?",
      [
        image(
          "boundary-types",
          "Four small maps with houses of two groups. Antecedent: a line, with pale houses that came later on each side. Subsequent: a curving line that runs between two groups. Superimposed: a straight line that cuts through both groups. Relict: one group on both sides of a broken wall.",
          "Four kinds of boundary. Each color is a different people. Original drawing by Page One.",
          [
            "In which picture do people from the same group live on both sides of a working border?",
            "The superimposed one. The line cuts through both groups, since the people who drew it did not ask where anyone lived.",
          ],
        ),
        "An antecedent boundary was there before many people settled. Much of the line between the United States and Canada was agreed on when few settlers lived nearby. (Native peoples did, and no one asked them.)",
        "A subsequent boundary grew up along with the people. The border between France and Germany moved again and again over the centuries. If the line was drawn to separate cultures, such as speakers of two languages or followers of two religions, it is also called consequent.",
      ],
      "Ante-: before. Subsequent: along with, or after.",
    ),
    section(
      "imposed",
      "Forced, straight, and forgotten",
      [
        "A superimposed boundary is placed on people by an outside power, with little care for where they live. Much of Africa’s map was made in this way.",
        "A geometric boundary is a straight line or a curve taken from a map, such as the 49th parallel. This word is about shape. The border between Egypt and Sudan is geometric and superimposed too.",
        "A relict boundary no longer works, but you can still see it. Hadrian’s Wall in England is a relict, and so are the pieces of the Berlin Wall.",
        sort(
          "Name that boundary",
          "Choose the best name for each one.",
          ["Antecedent", "Subsequent or consequent", "Superimposed", "Relict"],
          [
            [
              "Diplomats in Europe divide a kingdom in Africa between two colonies.",
              2,
              "Outsiders placed the line on people who already lived there.",
            ],
            [
              "Tourists walk along a wall that once kept two empires apart.",
              3,
              "It no longer divides anyone.",
            ],
            [
              "Two countries agree on a line through a forest that almost no one has settled.",
              0,
              "The line came first.",
            ],
            [
              "The line follows the edge between two language areas.",
              1,
              "It was drawn to fit a cultural division.",
            ],
            [
              "A border shifts after each of five wars between neighbors.",
              1,
              "It developed along with the people on each side.",
            ],
          ],
        ),
        [
          "One border, two names",
          "A boundary can have more than one name, because the names answer different questions. When you are asked to classify one, give your reason, and you will usually earn the point.",
        ],
      ],
      "Superimposed: from outside. Geometric: straight. Relict: over.",
    ),
  ],
  terms: {
    "Antecedent boundary":
      "A boundary that was set before many people settled in the area.",
    "Subsequent boundary":
      "A boundary that developed along with the settlement and culture of the area.",
    "Consequent boundary":
      "A boundary drawn to fit a cultural division, such as language or religion.",
    "Superimposed boundary":
      "A boundary that an outside power placed on people who already lived there.",
    "Geometric boundary":
      "A boundary that follows a straight line or an arc, such as a parallel of latitude.",
    "Relict boundary":
      "A boundary that no longer functions but can still be seen in the landscape.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Pick out the clue",
      body: "“In 1885, officials in two European capitals agreed that everything west of 14° east longitude would belong to one of them.”",
      transferQuestion: "Which two names fit, and which words tell you so?",
      feedback:
        "Superimposed, because “officials in two European capitals” drew it from far away. Geometric, because it follows a line of longitude. (The case is made up, but many real ones look like it.)",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
