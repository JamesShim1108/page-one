import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.6", {
  summary: "The causes and effects of ocean warming, including coral bleaching.",
  minutes: 5,
  learningGoals: ["STB-4.G Explain the causes and effects of ocean warming."],
  bigIdea:
    "The ocean has taken in most of the extra heat. Corals lose the algae that feed them, and other species move, change, or fail to breed.",
  context:
    "Keep this topic apart from the next one. Heat causes bleaching. Acid weakens skeletons and shells.",
  sections: [
    section(
      "bleach",
      "Coral bleaching",
      [
        image(
          "red-sea-reef",
          "A photograph from space of dark blue water with many pale turquoise shapes of reef beside a strip of desert coast.",
          "Coral reefs in the Red Sea, off Sudan. NASA, public domain.",
          [
            "Why do reefs grow only near the surface?",
            "The algae that live inside corals need sunlight. Below the photic zone, they could not feed the coral.",
          ],
        ),
        order(
          "How a coral bleaches",
          "Put the steps in order.",
          [
            "Greenhouse gases warm the air and the sea.",
            "The water stays too warm for several weeks.",
            "The stressed coral pushes out the algae that live in it.",
            "The coral turns white and loses most of its food.",
            "If the water cools soon, the coral may recover. If not, it dies.",
          ],
          "The color comes from the algae. The white is the skeleton, seen through clear tissue.",
        ),
        [
          "White is not always dead",
          "Bleaching means that the algae are gone. Some corals take them back when the water cools.",
        ],
      ],
      "Heat, no algae, no food, white coral.",
    ),
    section(
      "others",
      "Other species",
      [
        table(
          "What warm water does",
          ["Effect", "Example"],
          [
            ["Loss of habitat", "kelp forests, which need cool water, shrink"],
            [
              "Faster metabolism",
              "fish need more food and more oxygen, and the water holds less",
            ],
            [
              "Changes in reproduction",
              "the sex of sea turtles depends on the warmth of the sand, so warm beaches produce mostly females",
            ],
            ["Movement", "fish move toward the poles or into deeper water"],
          ],
        ),
        sort(
          "Which kind of effect?",
          "Match each case.",
          ["Habitat", "Metabolism", "Reproduction"],
          [
            [
              "Nearly all of the turtles that hatch on a beach are female.",
              2,
              "The nests were too warm.",
            ],
            [
              "Cod leave a warm bay for cooler water farther north.",
              0,
              "The bay is no longer in their range.",
            ],
            [
              "A fish needs more food each day in warm water.",
              1,
              "Its body works faster.",
            ],
            [
              "Salmon lay fewer eggs after a hot summer.",
              2,
              "Fewer eggs means fewer young.",
            ],
          ],
        ),
      ],
      "Move, work harder, or fail to breed.",
    ),
  ],
  terms: {
    "Coral bleaching":
      "The loss of the algae that live inside corals, which leaves them white and short of food.",
    "Ocean warming":
      "The rise in the temperature of the ocean as it takes in extra heat.",
    Metabolism: "The chemical processes that keep an organism alive.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One cause, two threats",
      body: "Both ocean warming and ocean acidification come from extra carbon dioxide.",
      transferQuestion: "Explain how each one harms coral.",
      feedback:
        "Warming makes corals push out the algae that feed them, so they bleach and may starve. Acidification leaves less carbonate in the water, so corals cannot build their skeletons well. The first works through heat, and the second through chemistry.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9", "nasa-reef"],
});
