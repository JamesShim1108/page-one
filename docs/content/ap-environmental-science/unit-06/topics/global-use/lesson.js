import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.2", {
  summary:
    "How energy consumption varies among countries and changes with industrialization.",
  minutes: 6,
  learningGoals: ["ENG-3.B Describe trends in energy consumption."],
  bigIdea:
    "Richer countries use more energy for each person. As a country industrializes, its demand grows, and most of the first increase comes from fossil fuels.",
  context:
    "The skill here is math: percent change, energy per person, and units. The facts are few.",
  sections: [
    section(
      "who",
      "Who uses it?",
      [
        image(
          "nile-night",
          "A satellite image taken at night. A bright line of light follows the Nile through black desert and opens into a fan of light at the delta.",
          "The Nile valley and delta at night, October 2012. NASA Earth Observatory, public domain.",
          [
            "What do the dark areas tell you? What do they not tell you?",
            "Few people live in the dark areas here, because they are desert. In other parts of the world, a dark area may have many people and little electricity. You need a map of population to tell the difference.",
          ],
        ),
        "Energy use is not even. The United States has about 4 percent of the world’s people and uses about 16 percent of its energy. In many developing countries, people cook with wood and have little electricity.",
        "As a country develops, factories open, cities grow, and people buy cars and refrigerators. Demand rises, and at first most of the new energy comes from fossil fuels.",
      ],
      "More industry, more income, more energy.",
    ),
    section(
      "why",
      "Why this source and not that one?",
      [
        table(
          "Three reasons",
          ["Reason", "Example"],
          [
            [
              "Availability",
              "Iceland has hot rock close to the surface, so it heats homes with it",
            ],
            ["Price", "power companies switch from coal to gas when gas becomes cheaper"],
            [
              "Government rules",
              "a tax on carbon or a payment for solar panels changes the choice",
            ],
          ],
        ),
        [
          "Do not say “because it is cleaner”",
          "A question may ask why a country burns so much coal. The reason is seldom about the environment. Usually, the country has a great deal of coal, and it is cheap.",
        ],
      ],
      "It is there, it is cheap, or the law favors it.",
    ),
    section(
      "math",
      "Do the math",
      [
        "Suppose that a country of 50 million people uses 9 × 10¹⁸ J of energy a year. For each person, that is 9 × 10¹⁸ ÷ 5 × 10⁷ = 1.8 × 10¹¹ J.",
        "If the country used 6 × 10¹⁸ J ten years before, the percent change is (9 − 6) ÷ 6 × 100 = 50%. The powers of ten cancel, because they are the same.",
        sort(
          "What does each change do to energy use?",
          "Think about a whole country.",
          ["Use rises", "Use falls"],
          [
            [
              "Many families buy their first car.",
              0,
              "Cars burn fuel, or use electricity.",
            ],
            [
              "A country replaces old lights with LEDs.",
              1,
              "LEDs give the same light with much less energy.",
            ],
            [
              "Factories open near a new port.",
              0,
              "Industry needs a great deal of energy.",
            ],
            [
              "The price of electricity doubles.",
              1,
              "People and companies use less when it costs more.",
            ],
          ],
        ),
      ],
      "Divide by people to compare, and by the start to find the change.",
    ),
  ],
  terms: {
    "Energy consumption": "The amount of energy that people use.",
    "Developed country":
      "A country with high income and a great deal of industry and services.",
    "Developing country": "A country with lower income that is building up its industry.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Total or per person?",
      body: "Country X uses 100 units of energy and has 1,000 million people. Country Y uses 60 units and has 200 million. (These figures are for practice.)",
      transferQuestion: "Which country uses more energy? Which one’s people use more?",
      feedback:
        "X uses more in total, 100 units and not 60. But for each million people, X uses 100 ÷ 1,000 = 0.1 units, and Y uses 60 ÷ 200 = 0.3. People in Y use three times as much.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6", "nasa-nile"],
});
