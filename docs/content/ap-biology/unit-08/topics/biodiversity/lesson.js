import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.6", {
  summary:
    "Some species can disappear and hardly be missed. Others take the whole community with them.",
  minutes: 7,
  learningGoals: [
    "8.6.A Describe the relationship between ecosystem diversity and its resilience to changes in the environment.",
    "8.6.B Explain how the addition or removal of any component of an ecosystem will affect its overall short-term and long-term structure.",
  ],
  bigIdea:
    "A diverse ecosystem has more ways to recover. But not every species matters equally.",
  context:
    "Unit 7 made this argument for alleles in a population. Here it is for species in an ecosystem.",
  sections: [
    section(
      "resilience",
      "Many ways to get by",
      [
        table(
          "A drought in one field (made up for practice)",
          ["Species planted", "Biomass lost"],
          [
            ["1", "78%"],
            ["4", "55%"],
            ["8", "36%"],
            ["16", "21%"],
          ],
        ),
        "Why did the varied plots do better? In a plot with sixteen species, a few probably have deep roots or can wait out dry soil. When the others fail, these take over. A cornfield has no such reserve.",
        [
          "Resilience is recovery",
          "A diverse ecosystem is not one in which nothing goes wrong. It is one that is more likely to come back.",
        ],
      ],
      "More species, more chances that someone can cope.",
    ),
    section(
      "keystone",
      "The stone in the arch",
      [
        "On a rocky shore, a biologist named Robert Paine threw the sea stars back into the sea, year after year, from one stretch of rock. He left a similar stretch alone. Without the sea stars, mussels covered the rock, and there was no room for anyone else. The number of species fell by about half.",
        "Sea stars were never common there. A species whose effect is much greater than its numbers would suggest is called a keystone species. Take the keystone out of an arch, and the rest falls.",
        sort(
          "Keystone or not?",
          "Decide which evidence points to a keystone species.",
          ["Points to a keystone", "Does not"],
          [
            [
              "Few in number, but many species vanish without it",
              0,
              "Its effect is much larger than its numbers.",
            ],
            [
              "The most common grass in a field",
              1,
              "Being common is not the same as being a keystone.",
            ],
            [
              "A beaver whose dam makes a pond for hundreds of species",
              0,
              "One family changes a whole valley.",
            ],
            [
              "One of twelve small beetles that eat the same leaves",
              1,
              "Others would take its place.",
            ],
          ],
        ),
      ],
      "Large effect, small numbers.",
    ),
    section(
      "parts",
      "Adding and taking away",
      [
        "Producers are not usually called keystones, but nothing can do without them. Nor can a reef do without its corals, which build the place where everything else lives. The same is true of things that are not alive: water, light, a certain temperature.",
        order(
          "Predict what happens when a species is lost",
          "Put the steps in order.",
          [
            "Ask what it eats, and what eats it.",
            "Predict what its food will do without it.",
            "Predict what its predators will do without it.",
            "Follow each change one more link.",
          ],
          "Go up the web and down it. Then ask whether another species can take over its role.",
        ),
        "Adding a species can do as much as taking one away. A town adds a fish to a pond to eat mosquitoes. The fish also eats tadpoles. The next lesson has more of these stories.",
      ],
      "Up, down, and one more link.",
    ),
  ],
  terms: {
    Biodiversity:
      "The variety of life in an area, including genes, species, and ecosystems.",
    Resilience: "The ability of an ecosystem to recover after a disturbance.",
    "Keystone species":
      "A species whose effect on its community is much larger than its numbers would suggest.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Why the untouched rock mattered",
      body: "Paine compared the rock without sea stars with a similar one that he left alone.",
      transferQuestion:
        "Why was it not enough to compare the same rock before and after?",
      feedback:
        "Something else might have changed in those years, such as the temperature of the sea. If the untouched rock stayed the same, the change must have come from the loss of the sea stars. This is what a control is for.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
