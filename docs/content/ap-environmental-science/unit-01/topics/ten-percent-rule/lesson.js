import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.10", {
  summary:
    "Why only about a tenth of the energy moves up each step, and how to do the calculations.",
  minutes: 8,
  learningGoals: [
    "ENG-1.C Determine how the energy decreases as it flows through ecosystems.",
  ],
  bigIdea:
    "Each step up a food chain costs about 90% of the energy. That is why there are many plants, fewer plant eaters, and very few top predators.",
  context: "Topic 1.9 said that energy leaves at each level. Now you will say how much.",
  sections: [
    section(
      "the-rule",
      "About 10% moves up.",
      [
        "On average, about 10% of the energy at one trophic level is passed to the next. It is an estimate. Real values are often between 5% and 20%.",
        table(
          "Energy at each level when producers store 20,000 kcal",
          ["Level", "Energy (kcal)", "How to find it"],
          [
            ["Producers", "20,000", "Given"],
            ["Primary consumers", "2,000", "20,000 × 0.10"],
            ["Secondary consumers", "200", "2,000 × 0.10"],
            ["Tertiary consumers", "20", "200 × 0.10"],
          ],
        ),
        "Going up, multiply by 0.10 for each step. Going down, divide by 0.10, which is the same as multiplying by 10. To support 5 kcal in a tertiary consumer, you need 5 × 10 × 10 × 10 = 5,000 kcal in producers.",
        order(
          "Set up a 10% problem",
          "Put the steps in order.",
          [
            "Identify the level that you are given",
            "Identify the level that you need",
            "Count the steps between them",
            "Multiply by 0.10 for each step up, or by 10 for each step down",
            "Write the answer with units",
          ],
          "Counting the steps is where most mistakes happen. From producers to tertiary consumers is three steps and not four.",
        ),
      ],
      "Up: multiply by 0.10 at each step. Down: multiply by 10 at each step.",
    ),
    section(
      "where-it-goes",
      "Where the other 90% goes.",
      [
        "Most of it is used in cellular respiration to move, grow, and stay warm, and it leaves as heat. Some is in parts that are not eaten, such as bones and roots, or is not digested and leaves as waste.",
        "The laws of thermodynamics explain this. The first law says that energy is not created or destroyed. The second law says that whenever energy changes form, some becomes heat that cannot do useful work. So no transfer can be 100% efficient.",
        sort(
          "What happened to the energy?",
          "Follow the energy in 100 kcal of grass eaten by a cow.",
          ["Passed to the next level", "Lost as heat", "Never absorbed"],
          [
            [
              "The cow walks across a field.",
              1,
              "Respiration powers its muscles, and the energy ends up as heat.",
            ],
            [
              "The cow adds muscle, which a person eats.",
              0,
              "Energy stored in tissue is available to the next level.",
            ],
            [
              "Tough fibers pass through the cow as waste.",
              2,
              "Undigested food goes to decomposers.",
            ],
            [
              "The cow’s body stays at 38°C.",
              1,
              "Keeping warm uses energy that leaves as heat.",
            ],
          ],
        ),
      ],
      "Respiration and heat account for most of the loss, as the second law of thermodynamics predicts.",
    ),
    section(
      "consequences",
      "Why it matters.",
      [
        "Food chains are short. After four or five steps, too little energy is left to support another level. Top predators need large territories and are few in number.",
        "The same logic applies to our food. A field can feed more people if they eat the grain directly than if the grain is fed to cattle and people eat the beef.",
        [
          "Common mistake",
          "Do not start from GPP if a problem gives you NPP. Consumers can get only what producers store.",
        ],
      ],
      "Eating lower on the food chain uses less of the producers’ energy.",
    ),
  ],
  terms: {
    "10% rule":
      "The estimate that about 10% of the energy at one trophic level is passed to the next.",
    "First law of thermodynamics": "Energy is not created or destroyed.",
    "Second law of thermodynamics":
      "Whenever energy changes form, some becomes heat that cannot do useful work.",
    "Energy pyramid":
      "A diagram showing the energy at each trophic level, with producers at the base.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Meat and land use",
      body: "Unit 5 compares ways of producing food. The 10% rule is the main reason that meat takes more land, water, and feed than plant foods with the same energy.",
      transferQuestion:
        "Secondary consumers in a lake have 450 kcal. About how much energy do the producers have?",
      feedback: "Two steps down: 450 × 10 × 10 = 45,000 kcal.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
