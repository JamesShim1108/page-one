import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.11", {
  summary:
    "How primary, secondary, and tertiary treatment remove contaminants from sewage.",
  minutes: 6,
  learningGoals: ["STB-3.N Describe best practices in sewage treatment."],
  bigIdea:
    "Primary treatment is physical, secondary is biological, and tertiary is chemical or ecological. Disinfection comes last.",
  context:
    "Students miss questions here more than on any other topic in the course. Almost all of it is matching a step to what it does.",
  sections: [
    section(
      "steps",
      "Step by step",
      [
        image(
          "sewage",
          "Four tanks. 1, primary, physical: a screen holds back trash, and solids lie on the bottom. 2, secondary, biological: bubbles and bacteria. 3, tertiary, chemical or ecological: plants stand in clearer water. 4, disinfection: ultraviolet lamps in clear water.",
          "Steps in sewage treatment. Original drawing by Page One.",
          [
            "Why does air bubble through the second tank?",
            "The bacteria that break down organic matter need oxygen. More air lets them work faster.",
          ],
        ),
        order(
          "Through the plant",
          "Put the steps in order.",
          [
            "Screens remove rags, sticks, and plastic.",
            "Solids settle to the bottom of a tank.",
            "Bacteria break down organic matter in a tank with added air.",
            "Nitrogen and phosphorus are removed.",
            "Chlorine, ozone, or ultraviolet light kills bacteria.",
            "The water flows into a river.",
          ],
          "The first two are primary treatment. The third is secondary, and the fourth is tertiary.",
        ),
      ],
      "Screen and settle, digest, polish, disinfect.",
    ),
    section(
      "match",
      "What each step removes",
      [
        table(
          "Match the step",
          ["Step", "Kind of process", "Removes"],
          [
            ["Primary", "physical", "large objects and solids that sink"],
            ["Secondary", "biological", "organic matter, which becomes CO₂ and sludge"],
            [
              "Tertiary",
              "chemical or ecological",
              "what is left, such as nitrogen and phosphorus",
            ],
            ["Disinfection", "chemical or light", "bacteria and other pathogens"],
          ],
        ),
        sort(
          "Which step?",
          "Sort each clue.",
          ["Primary", "Secondary", "Tertiary", "Disinfection"],
          [
            ["A grate stops a plastic bottle.", 0, "It is a physical barrier."],
            [
              "Air is pumped in for the bacteria.",
              1,
              "They need oxygen to break down waste.",
            ],
            [
              "Water passes through a marsh that takes up phosphorus.",
              2,
              "This is an ecological process.",
            ],
            ["Ultraviolet lamps shine on the water.", 3, "The light kills pathogens."],
          ],
        ),
        [
          "Primary and secondary are not enough",
          "After two steps, the water still holds nitrogen and phosphorus. If it goes into a lake, algae can bloom. Only tertiary treatment removes them, and many towns skip it because it is expensive.",
        ],
      ],
      "Physical, biological, chemical.",
    ),
    section(
      "sludge",
      "What about the sludge?",
      [
        "The solids that settle are called sludge. Plants can dry it and send it to a landfill, burn it, or treat it and spread it on fields as fertilizer. If it holds heavy metals, it is not safe for fields. Some plants let bacteria digest it without oxygen and collect the methane for power.",
      ],
      "Bury it, burn it, or treat it for fields.",
    ),
  ],
  terms: {
    "Primary treatment": "The physical removal of large objects and solids from sewage.",
    "Secondary treatment": "The breakdown of organic matter in sewage by bacteria.",
    "Tertiary treatment":
      "The removal of remaining pollutants, such as nutrients, by chemical or ecological processes.",
    Disinfection: "The killing of pathogens with chlorine, ozone, or ultraviolet light.",
    Sludge: "The solid material that settles out of sewage.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Which step failed?",
      body: "Below a sewage plant, algae cover the river each summer. Tests show few bacteria and very little organic matter in the water.",
      transferQuestion: "Which step is missing or not working? How do you know?",
      feedback:
        "Tertiary treatment. Low organic matter shows that secondary treatment works, and few bacteria show that disinfection works. The algae need nitrogen and phosphorus, which tertiary treatment should remove.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8", "princeton-9"],
});
