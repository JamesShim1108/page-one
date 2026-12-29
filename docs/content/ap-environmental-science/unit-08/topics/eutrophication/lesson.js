import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.5", {
  summary: "The algae do not kill the fish. The bacteria that eat the algae do.",
  minutes: 7,
  learningGoals: [
    "STB-3.F Explain the environmental effects of excessive use of fertilizers and detergents on aquatic ecosystems.",
  ],
  bigIdea:
    "Extra nutrients feed a bloom of algae. When it dies, decomposers use up the oxygen, and animals suffocate.",
  context:
    "This is one of the most common chains in free-response questions, and students often stop too soon. Learn every link.",
  sections: [
    section(
      "chain",
      "The full chain",
      [
        image(
          "lake-bloom",
          "A photograph from space of a long lake. Its water is pale green with milky swirls. The lakes beside it are dark blue.",
          "A bloom of algae in Lake Ontario, August 2013. NASA, public domain.",
          [
            "How can you tell from space that one lake has a bloom?",
            "Its water is pale green and cloudy, and the water of the lakes beside it is dark. Algae near the surface reflect green light.",
          ],
        ),
        order(
          "Eutrophication",
          "Put the steps in order.",
          [
            "Nitrogen and phosphorus wash into a lake.",
            "Algae grow quickly and cover the surface.",
            "The algae die and sink.",
            "Bacteria break down the algae and use up oxygen.",
            "Fish suffocate in water with too little oxygen.",
          ],
          "Points are usually given for the middle steps. Name the decomposers and the oxygen.",
        ),
        [
          "Do not stop at the bloom",
          "“Algae grow and kill the fish” skips the cause. While algae are alive, they make oxygen by day. It is their decay that uses it up.",
        ],
      ],
      "Nutrients, bloom, death, decay, no oxygen.",
    ),
    section(
      "words",
      "Two kinds of lake",
      [
        table(
          "Compare the lakes",
          ["Compare", "Eutrophic", "Oligotrophic"],
          [
            ["Nutrients", "high", "very low"],
            ["Algae", "blooms", "few and steady"],
            ["Water", "green and cloudy", "clear"],
            ["Dissolved oxygen", "low, most of all near the bottom", "high"],
          ],
        ),
        "Water with little oxygen is hypoxic. “Eu-” means well, and “troph” means food, so a eutrophic lake is well fed. “Oligo-” means few.",
        "Lakes slowly fill with nutrients by nature over thousands of years. People can do it in a few decades.",
      ],
      "Eutrophic: too much food. Oligotrophic: little food, clear water.",
    ),
    section(
      "fix",
      "Sources and fixes",
      [
        sort(
          "Source or solution?",
          "Sort each one.",
          ["Adds nutrients", "Keeps nutrients out"],
          [
            [
              "A field is fertilized the day before heavy rain",
              0,
              "The rain washes the fertilizer away.",
            ],
            [
              "Trees are planted along a stream",
              1,
              "Their roots take up nutrients before they reach the water.",
            ],
            [
              "Sewage is released after only basic treatment",
              0,
              "It still holds nitrogen and phosphorus.",
            ],
            [
              "A state bans phosphates in detergents",
              1,
              "Less phosphorus goes down the drain.",
            ],
          ],
        ),
      ],
      "Farm runoff and wastewater are the main causes.",
    ),
  ],
  terms: {
    Eutrophication:
      "The enrichment of water with nutrients, which leads to blooms of algae and a loss of oxygen.",
    "Algal bloom": "A rapid growth of algae in water.",
    Hypoxic: "Having very little dissolved oxygen.",
    Oligotrophic: "Low in nutrients, with clear water and a great deal of oxygen.",
    Eutrophic: "Rich in nutrients, with a great deal of algae.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Write the chain",
      body: "“Explain how fertilizer on a farm could cause fish to die in a lake.”",
      transferQuestion: "Answer in three sentences.",
      feedback:
        "Rain washes nitrogen and phosphorus from the fertilizer into the lake, and they cause algae to grow quickly. When the algae die, bacteria break them down and use up the dissolved oxygen. The fish do not have enough oxygen, so they die.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8", "princeton-9", "nasa-bloom"],
});
