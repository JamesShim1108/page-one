import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.5", {
  summary:
    "Who eats whom is only the beginning. Species also crowd, help, ignore, and quietly rearrange one another.",
  minutes: 10,
  learningGoals: [
    "8.5.A Describe the structure of a community according to its species composition and diversity.",
    "8.5.B Explain how interactions within and among populations influence community structure.",
  ],
  bigIdea:
    "To see how two species affect each other, give each one a plus, a minus, or a zero.",
  context: "A population is one species. A community is all of them together.",
  sections: [
    section(
      "index",
      "How diverse is it?",
      [
        "Two things make a community diverse: how many species there are, and how evenly the individuals are spread among them. Simpson’s index puts both into one number. For each species, find its share of the total, and square it. Add up the squares, and subtract the sum from 1.",
        table(
          "Two plots with four species each (made up for practice)",
          ["Species", "Plot 1", "Share²", "Plot 2", "Share²"],
          [
            ["Clover", "25", "0.0625", "91", "0.8281"],
            ["Yarrow", "25", "0.0625", "3", "0.0009"],
            ["Aster", "25", "0.0625", "3", "0.0009"],
            ["Fescue", "25", "0.0625", "3", "0.0009"],
            ["Sum", "100", "0.25", "100", "0.83"],
          ],
        ),
        "Plot 1 has an index of 1 − 0.25 = 0.75. Plot 2 has 1 − 0.83 = 0.17. Here is what this means: pick two plants at random, and the index is about the chance that they are of different species.",
      ],
      "Closer to 1 is more diverse.",
    ),
    section(
      "pairs",
      "Plus, minus, zero",
      [
        table(
          "How two species can affect each other",
          ["Relationship", "Effects", "Example"],
          [
            ["Competition", "− / −", "lions and hyenas, over the same prey"],
            ["Predation", "+ / −", "an owl and a mouse"],
            ["Parasitism", "+ / −", "a tick and a dog"],
            ["Mutualism", "+ / +", "a bee and a flower"],
            ["Commensalism", "+ / 0", "a bird that nests in a tree"],
          ],
        ),
        sort(
          "Name the relationship",
          "Sort each pair.",
          ["Mutualism", "Commensalism", "Parasitism", "Competition"],
          [
            [
              "Clownfish are safe among an anemone’s stings, and they chase off fish that would eat it.",
              0,
              "Both gain.",
            ],
            ["A tapeworm lives in a cow.", 2, "The worm gains, and the cow loses."],
            [
              "Two kinds of plants need the same light.",
              3,
              "Each has less because of the other.",
            ],
            [
              "Barnacles ride on a whale, which hardly notices.",
              1,
              "The barnacles gain, and the whale is not much affected.",
            ],
          ],
        ),
        "Relationships show up in experiments. When barnacle B was removed from the lower rocks, the cover of barnacle A rose from 4% ±2 to 68% ±8. The ranges do not overlap. So A could live there all along, and competition had kept it out.",
      ],
      "Write the signs first, and the name will follow.",
    ),
    section(
      "cascade",
      "Chains and shares",
      [
        "Two species that need exactly the same thing cannot live together for long. Often, they divide it up. Five kinds of warblers can hunt in one spruce tree because each uses a different part of it. This is niche partitioning.",
        "Effects can also run down a food chain. Otters eat sea urchins, and urchins eat kelp. Take away the otters, and the kelp disappears. This is a trophic cascade.",
        order(
          "Without the otters",
          "Put the events in order.",
          [
            "Sea otters are hunted until few are left.",
            "Sea urchins multiply.",
            "Urchins eat most of the kelp.",
            "Fish that hide in the kelp lose their shelter.",
          ],
          "Otters never eat kelp, and the kelp depends on them.",
        ),
        "Predators and prey can rise and fall together. When there are many hares, lynx raise more young. More lynx then eat more hares. The lynx always follow a little behind, since it takes time to turn food into kittens.",
      ],
      "Follow the effect one link at a time.",
    ),
  ],
  terms: {
    Community: "All of the populations of different species that live in one area.",
    "Simpson’s diversity index":
      "A measure of diversity: 1 minus the sum of the squared shares of all of the species.",
    Mutualism: "A relationship in which both species gain.",
    Commensalism:
      "A relationship in which one species gains and the other is not much affected.",
    Parasitism: "A relationship in which one species gains and its host is harmed.",
    Niche:
      "The role of a species in its community, including the resources that it uses.",
    "Niche partitioning":
      "The dividing up of resources among species that would otherwise compete.",
    "Trophic cascade": "A chain of effects that runs through several feeding levels.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say what the number means",
      body: "You find that a pond has an index of 0.35 and that another has 0.80.",
      transferQuestion: "What sentence should follow the calculation?",
      feedback:
        "“The second pond is more diverse: its individuals are spread more evenly among its species, or it has more species, or both.” The index alone does not tell you which. To know, go back to the table.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
